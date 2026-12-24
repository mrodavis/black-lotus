"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { sendCheckin, setActionDone, setMyReminders, signOut } from "@/app/mentoring/actions";
import { T, useLang } from "@/lib/i18n";
import { clock, dayOf, summarize } from "@/lib/mentoring/logic";
import { AREAS, type Area, type Snapshot } from "@/lib/mentoring/types";
import { MyCourses } from "./MyCourses";
import { inputClass } from "./ui";
import { writeAccount } from "@/lib/progress/store";

const AREA_ES: Record<Area, string> = { Career: "Carrera", Skills: "Habilidades", Money: "Dinero", Confidence: "Confianza", Network: "Contactos" };
const GOAL_WORDS: Record<string, [string, string]> = {
  null: ["Not started yet", "Aún sin empezar"], "-2": ["Getting started", "Empezando"], "-1": ["In progress", "En progreso"],
  "0": ["Met", "Cumplida"], "1": ["Met, and then some", "Cumplida y más"], "2": ["Far past the target", "Muy por encima de la meta"],
};

export default function MyPage({ data: initial, today, demo }: { data: Snapshot; today: string; demo: boolean }) {
  const router = useRouter();
  const { lang } = useLang();
  const [data, setData] = useState(initial);
  useEffect(() => { if (!demo) setData(initial); }, [initial, demo]);
  const [failed, setFailed] = useState(false);

  const m = data.mentees[0];
  const s = summarize(m, data, today);
  const day = (d: string, long = false) =>
    new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { ...(long && { weekday: "long" }), month: long ? "long" : "short", day: "numeric", timeZone: "UTC" }).format(Date.parse(`${d}T00:00:00Z`));
  const next = data.sessions.filter((x) => x.status === "scheduled" && x.session_date >= today).sort((a, b) => a.session_date.localeCompare(b.session_date))[0];
  // Open actions, plus any just ticked so a mis-tap can be undone.
  const [ticked, setTicked] = useState<string[]>([]);
  const actions = data.sessions.filter((x) => x.action && (!x.action_done || ticked.includes(x.id))).sort((a, b) => (a.action_due ?? "9999").localeCompare(b.action_due ?? "9999"));
  const at = (a: Area, c: string) => data.scores.find((x) => x.area === a && x.checkpoint === c)?.value;
  const rated = AREAS.filter((a) => at(a, "baseline") !== undefined);
  const checkins = data.checkins.slice().sort((a, b) => b.created_at.localeCompare(a.created_at));

  const tick = async (id: string, done: boolean) => {
    const put = (v: boolean) => setData((d) => ({ ...d, sessions: d.sessions.map((x) => (x.id === id ? { ...x, action_done: v } : x)) }));
    setFailed(false);
    setTicked((t) => (t.includes(id) ? t : [...t, id]));
    put(done);
    if (demo) return;
    const r = await setActionDone(id, done).catch(() => ({ ok: false }));
    if (!r.ok) { put(!done); setFailed(true); }
  };

  const [remindFailed, setRemindFailed] = useState(false);
  const remind = async (on: boolean) => {
    const put = (v: boolean) => setData((d) => ({ ...d, mentees: [{ ...d.mentees[0], reminders_on: v }] }));
    setRemindFailed(false);
    put(on);
    if (demo) return;
    const r = await setMyReminders(on).catch(() => ({ ok: false }));
    if (!r.ok) { put(!on); setRemindFailed(true); }
  };

  return (
    <>
      <div className="border-b border-ink-line bg-white">
        <div className="container-x flex min-h-[48px] flex-wrap items-center justify-between gap-x-4 py-2 text-sm">
          {demo ? <p><strong>Preview.</strong> This is what a mentee sees. <Link href="/mentoring" className="font-semibold underline underline-offset-4">Back to the mentor&apos;s side</Link></p> : <p className="font-semibold"><T en="My mentoring" es="Mi mentoría" /></p>}
          {!demo && <form action={signOut} onSubmit={() => writeAccount(null)}><button className="min-h-[36px] font-semibold underline underline-offset-4"><T en="Sign out" es="Salir" /></button></form>}
        </div>
      </div>
      <div className="container-x max-w-3xl py-8 sm:py-12">
        <h1 className="text-4xl font-bold sm:text-5xl"><T en={`Hi, ${m.full_name.split(" ")[0]}`} es={`Hola, ${m.full_name.split(" ")[0]}`} /></h1>
        {m.focus && <p className="mt-2 text-lg text-ink-soft">{m.focus}</p>}

        {m.status === "completed" ? (
          <p className="mt-6 rounded-2xl bg-obsidian p-5 text-lg font-semibold text-white"><T en="You finished the program. Everything you built is still here." es="Terminaste el programa. Todo lo que lograste sigue aquí." /></p>
        ) : (
          <>
            <div className="mt-6">
              <p className="mb-1.5 text-sm font-medium text-ink-soft"><T en={`Day ${Math.min(s.day, s.length)} of ${s.length}`} es={`Día ${Math.min(s.day, s.length)} de ${s.length}`} /></p>
              <div className="tape w-full" aria-hidden><div className="tape-fill" style={{ width: `${Math.min(100, (s.day / s.length) * 100)}%` }} /></div>
            </div>
            <section className="mt-6 rounded-2xl bg-obsidian p-5 text-white sm:p-6">
              <h2 className="text-brass-300"><T en="Next session" es="Próxima sesión" /></h2>
              {next ? (
                <><p className="mt-1 text-2xl font-bold first-letter:uppercase">{day(next.session_date, true)}{next.session_time && <T en={` at ${clock(next.session_time)}`} es={`, ${clock(next.session_time)}`} />}</p>{next.topic && <p className="mt-1 text-stone-300">{next.topic}</p>}</>
              ) : <p className="mt-1 text-lg"><T en="Not booked yet. Ask your mentor for a time." es="Aún sin fecha. Pídele una hora a tu mentor." /></p>}
              <label className="mt-3 flex min-h-[44px] items-center gap-3 border-t border-white/15 pt-3 text-stone-200">
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-brass-300" checked={m.reminders_on} onChange={(e) => remind(e.target.checked)} />
                <T en="Email me the day before a session" es="Avísame por correo el día antes de cada sesión" />
              </label>
              {remindFailed && <p role="alert" className="mt-1 font-medium text-red-300"><T en="That didn't save. Try again." es="No se guardó. Inténtalo otra vez." /></p>}
            </section>
          </>
        )}

        <section className="surface mt-6 p-5 sm:p-6">
          <h2 className="text-2xl font-bold"><T en="To do" es="Por hacer" /></h2>
          {failed && <p role="alert" className="mt-2 font-medium text-red-700"><T en="That didn't save. Try again." es="No se guardó. Inténtalo otra vez." /></p>}
          {!actions.length && <p className="mt-2 text-ink-soft"><T en="You're caught up. New actions show up here after a session." es="Estás al día. Las nuevas tareas aparecen aquí después de cada sesión." /></p>}
          <ul className="mt-2">
            {actions.map((x) => (
              <li key={x.id} className="border-t border-ink-line first:border-0">
                <label className="flex min-h-[56px] items-center gap-3 py-2">
                  <input type="checkbox" className="h-6 w-6 shrink-0 accent-brass-600" checked={x.action_done} onChange={(e) => tick(x.id, e.target.checked)} />
                  <span className={x.action_done ? "text-ink-muted line-through" : ""}>
                    <span className="block font-semibold">{x.action}</span>
                    {x.action_due && <span className={`text-sm ${!x.action_done && x.action_due < today ? "font-semibold text-red-700" : "text-ink-soft"}`}>
                      {!x.action_done && x.action_due < today ? <T en={`Was due ${day(x.action_due)}`} es={`Venció el ${day(x.action_due)}`} /> : <T en={`Due ${day(x.action_due)}`} es={`Para el ${day(x.action_due)}`} />}
                    </span>}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section className="surface mt-6 p-5 sm:p-6">
          <h2 className="text-2xl font-bold"><T en="My goals" es="Mis metas" /></h2>
          {!data.goals.length && <p className="mt-2 text-ink-soft"><T en="You and your mentor will set these together." es="Las definirás junto con tu mentor." /></p>}
          <ul className="mt-2">
            {data.goals.map((g) => {
              const [en, es] = GOAL_WORDS[String(g.score)];
              return (
                <li key={g.id} className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-ink-line py-3 first:border-0">
                  <span><span className="block text-lg font-semibold">{g.title}</span>{g.deadline && <span className="text-sm text-ink-soft"><T en={`By ${day(g.deadline)}`} es={`Antes del ${day(g.deadline)}`} /></span>}</span>
                  <span className={`font-semibold ${g.score !== null && g.score >= 0 ? "text-green-700" : "text-ink-soft"}`}><T en={en} es={es} /></span>
                </li>
              );
            })}
          </ul>
        </section>

        {m.status !== "completed" && <CheckinForm demo={demo} menteeId={m.id} onSent={(went_well, stuck_on) => demo
          ? setData((d) => ({ ...d, checkins: [...d.checkins, { id: crypto.randomUUID(), mentee_id: m.id, went_well, stuck_on, created_at: new Date().toISOString(), seen_at: null }] }))
          : router.refresh()} />}
        {checkins.length > 0 && (
          <details className="surface mt-3 px-5 sm:px-6">
            <summary className="flex min-h-[52px] cursor-pointer items-center font-semibold"><T en={`Past check-ins (${checkins.length})`} es={`Mensajes anteriores (${checkins.length})`} /></summary>
            {checkins.map((c) => (
              <div key={c.id} className="border-t border-ink-line py-3">
                <p className="text-sm text-ink-muted">{day(dayOf(c.created_at))}{c.seen_at && <T en=", read by your mentor" es=", leído por tu mentor" />}</p>
                {c.went_well && <p className="whitespace-pre-wrap break-words">{c.went_well}</p>}
                {c.stuck_on && <p className="whitespace-pre-wrap break-words text-ink-soft">{c.stuck_on}</p>}
              </div>
            ))}
          </details>
        )}

        {rated.length > 0 && (
          <section className="surface mt-6 p-5 sm:p-6">
            <h2 className="text-2xl font-bold"><T en="My growth" es="Mi crecimiento" /></h2>
            <p className="mt-1 text-ink-soft"><T en="How you rated yourself, from 1 to 10. The dark mark is where you started." es="Cómo te calificaste, del 1 al 10. La marca oscura es donde empezaste." /></p>
            <ul className="mt-4 grid gap-4">
              {rated.map((a) => {
                const base = at(a, "baseline")!;
                const now = at(a, "final") ?? at(a, "day90");
                const value = now ?? base;
                return (
                  <li key={a}>
                    <div className="mb-1 flex justify-between gap-3"><span className="font-semibold"><T en={a} es={AREA_ES[a]} /></span>
                      <span className="tabular-nums text-ink-soft">{now === undefined ? <T en={`Started at ${base}`} es={`Empezaste en ${base}`} /> : <T en={`${base} to ${now}`} es={`De ${base} a ${now}`} />}</span></div>
                    <div className="relative" aria-hidden>
                      <div className="tape w-full"><div className="tape-fill" style={{ width: `${value * 10}%` }} /></div>
                      <span className="absolute -bottom-1 -top-1 w-[3px] -translate-x-full rounded bg-obsidian" style={{ left: `${base * 10}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <MyCourses menteeId={m.id} courses={data.courses} demo={demo} />
      </div>
    </>
  );
}

function CheckinForm({ demo, menteeId, onSent }: { demo: boolean; menteeId: string; onSent: (wentWell: string, stuckOn: string) => void }) {
  const [well, setWell] = useState("");
  const [stuck, setStuck] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const type = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLTextAreaElement>) => { set(e.target.value); if (state !== "busy") setState("idle"); };
  return (
    <form className="surface mt-6 p-5 sm:p-6" onSubmit={async (e) => {
      e.preventDefault();
      if ((!well.trim() && !stuck.trim()) || state === "busy") return;
      setState("busy");
      const r = demo ? { ok: true } : await sendCheckin(menteeId, well, stuck).catch(() => ({ ok: false }));
      if (!r.ok) return setState("failed"); // keep what they wrote
      onSent(well.trim(), stuck.trim());
      setWell(""); setStuck(""); setState("sent");
    }}>
      <h2 className="text-2xl font-bold"><T en="Check in" es="Cuéntale a tu mentor" /></h2>
      <p className="mt-1 text-ink-soft"><T en="Your mentor reads this between sessions. Fill in one box or both." es="Tu mentor lo lee entre sesiones. Llena un cuadro o los dos." /></p>
      <label className="mt-4 block font-semibold" htmlFor="well"><T en="What went well?" es="¿Qué salió bien?" /></label>
      <textarea id="well" rows={2} maxLength={1000} value={well} onChange={type(setWell)} className={`${inputClass} mt-1 w-full`} />
      <label className="mt-3 block font-semibold" htmlFor="stuck"><T en="Where are you stuck?" es="¿En qué necesitas ayuda?" /></label>
      <textarea id="stuck" rows={2} maxLength={1000} value={stuck} onChange={type(setStuck)} className={`${inputClass} mt-1 w-full`} />
      {state === "failed" && <p role="alert" className="mt-2 font-medium text-red-700"><T en="That didn't send. What you wrote is still here, so try again." es="No se envió. Lo que escribiste sigue aquí; inténtalo otra vez." /></p>}
      {state === "sent" && <p role="status" className="mt-2 font-medium text-green-700"><T en="Sent to your mentor." es="Enviado a tu mentor." /></p>}
      <button className="btn-primary mt-3" disabled={state === "busy" || (!well.trim() && !stuck.trim())}>{state === "busy" ? <T en="Sending" es="Enviando" /> : <T en="Send check-in" es="Enviar" />}</button>
      <p className="mt-4 text-sm text-ink-muted"><T en="This isn't watched around the clock. In an emergency call 911. To talk with someone right away, call or text 988." es="Esto no se revisa a toda hora. En una emergencia llama al 911. Para hablar con alguien de inmediato, llama o envía un texto al 988." /></p>
    </form>
  );
}
