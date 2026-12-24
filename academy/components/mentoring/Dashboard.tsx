"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { clock, longDate, shortDate, summarize } from "@/lib/mentoring/logic";
import type { MenteeStatus } from "@/lib/mentoring/types";
import { useMentoring } from "./Provider";
import { Reminders } from "./Reminders";
import { Field, ProgramTape, inputClass, newId, percent } from "./ui";

const FILTERS: { key: "current" | MenteeStatus; label: string }[] = [
  { key: "current", label: "Current" }, { key: "paused", label: "Paused" }, { key: "completed", label: "Completed" },
];

export default function Dashboard() {
  const { data, today } = useMentoring();
  const [filter, setFilter] = useState<"current" | MenteeStatus>("current");
  const [adding, setAdding] = useState(false);
  const people = data.mentees.map((m) => ({ m, s: summarize(m, data, today) }));
  const needs = people.filter((p) => p.s.attention.length).sort((a, b) => b.s.attention.length - a.s.attention.length);
  const ready = people.filter((p) => p.s.ready);
  const isIn = (st: MenteeStatus, f: string) => (f === "current" ? st === "active" || st === "intake" : st === f);
  const shown = people.filter((p) => isIn(p.m.status, filter)).sort((a, b) => a.m.full_name.localeCompare(b.m.full_name));
  const upcoming = data.sessions
    .filter((x) => x.status === "scheduled" && x.session_date >= today)
    .sort((a, b) => `${a.session_date} ${a.session_time ?? "99"}`.localeCompare(`${b.session_date} ${b.session_time ?? "99"}`)).slice(0, 6);
  const name = (id: string) => data.mentees.find((m) => m.id === id)?.full_name ?? "";

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl">Your mentees</h1>
          <p className="mt-2 text-lg text-ink-soft">{longDate(today)}</p>
        </div>
        <button className="btn-primary" onClick={() => setAdding(true)}>Add a mentee</button>
      </div>
      {adding && <AddMentee onClose={() => setAdding(false)} />}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        <section className="surface overflow-hidden">
          <h2 className="px-5 pb-3 pt-5 text-xl font-bold">Needs attention</h2>
          {needs.length === 0 && <p className="px-5 pb-5 text-ink-soft">Nothing is waiting on you.</p>}
          <ul>
            {needs.map(({ m, s }) => (
              <li key={m.id} className="border-t border-ink-line">
                <Link href={`/mentoring/${m.id}`} className="grid gap-1 px-5 py-4 hover:bg-brass-50 sm:grid-cols-[170px_1fr] sm:gap-4">
                  <span className="font-bold">{m.full_name}</span>
                  <span className="text-ink-soft">{s.attention.map((r) => <span key={r} className="block">{r}</span>)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-6">
          {ready.length > 0 && (
            <section className="rounded-2xl bg-obsidian p-5 text-white">
              <h2 className="text-xl font-bold">Ready to complete</h2>
              <ul className="mt-2">
                {ready.map(({ m }) => (
                  <li key={m.id}><Link href={`/mentoring/${m.id}`} className="flex min-h-[44px] items-center font-semibold text-brass-300 underline underline-offset-4">{m.full_name}</Link></li>
                ))}
              </ul>
            </section>
          )}
          <section className="surface p-5">
            <h2 className="text-xl font-bold">Next sessions</h2>
            {upcoming.length === 0 && <p className="mt-2 text-ink-soft">No sessions are booked.</p>}
            <ul className="mt-2">
              {upcoming.map((x) => (
                <li key={x.id}>
                  <Link href={`/mentoring/${x.mentee_id}`} className="grid min-h-[44px] grid-cols-[64px_1fr] gap-3 rounded-lg py-2 hover:bg-brass-50">
                    <span className="font-semibold tabular-nums">{x.session_date === today ? "Today" : shortDate(x.session_date)}</span>
                    <span><span className="block font-semibold">{name(x.mentee_id)}</span><span className="text-ink-soft">{[x.session_time && clock(x.session_time), x.topic].filter(Boolean).join(", ")}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Everyone</h2>
          <div className="flex gap-1" role="group" aria-label="Filter mentees">
            {FILTERS.map((f) => (
              <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}
                className={`min-h-[44px] rounded-lg px-4 font-semibold ${filter === f.key ? "bg-obsidian text-white" : "text-ink-soft hover:bg-white"}`}>
                {f.label} <span className="tabular-nums">{people.filter((p) => isIn(p.m.status, f.key)).length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="surface overflow-hidden">
          {shown.length === 0 && <p className="p-5 text-ink-soft">{data.mentees.length ? "Nobody is in this group." : "Add your first mentee to get started."}</p>}
          <ul>
            {shown.map(({ m, s }) => (
              <li key={m.id} className="border-b border-ink-line last:border-0">
                <Link href={`/mentoring/${m.id}`} className="grid gap-4 px-5 py-5 hover:bg-brass-50 md:grid-cols-[1.2fr_1.2fr_1.9fr] md:items-center md:gap-8">
                  <span><span className="block text-lg font-bold">{m.full_name}</span><span className="text-ink-soft">{m.status === "intake" ? "Intake. " : ""}{m.focus}</span></span>
                  <ProgramTape s={s} />
                  <span className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                    {[["Attendance", percent(s.attendance)], ["Goals met", s.goalsTotal ? `${s.goalsMet} of ${s.goalsTotal}` : "None set"], ["Lessons", s.lessonsDone ? `${s.lessonsDone} done` : "None yet"], ["Next", s.nextSession ? shortDate(s.nextSession) : "Not booked"]].map(([k, v]) => (
                      <span key={k}><span className="block text-ink-muted">{k}</span><span className="font-semibold tabular-nums">{v}</span></span>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Reminders />
    </div>
  );
}

function AddMentee({ onClose }: { onClose: () => void }) {
  const { today, run } = useMentoring();
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  return (
    <form ref={form} className="surface mt-6 grid gap-4 p-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const t = (k: string) => String(f.get(k) ?? "").trim();
        if (!t("full_name")) return;
        const id = newId();
        run({ kind: "add", table: "mentees", row: {
          id, full_name: t("full_name"), email: t("email") || null, focus: t("focus"), status: "intake", start_date: t("start_date"),
          cadence_days: Number(t("cadence_days")), agreement_signed_on: null, final_review_done: false, next_plan_written: false, user_id: null, reminders_on: true } });
        onClose();
        router.push(`/mentoring/${id}`);
      }}>
      <h2 className="text-xl font-bold sm:col-span-2">Add a mentee</h2>
      <Field label="Full name"><input name="full_name" required maxLength={120} autoFocus autoComplete="off" className={inputClass} /></Field>
      <Field label="Email (optional)"><input name="email" type="email" maxLength={254} autoComplete="off" className={inputClass} /></Field>
      <Field label="Main focus"><input name="focus" maxLength={200} placeholder="First trade credential" className={inputClass} /></Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Start date"><input name="start_date" type="date" required defaultValue={today} className={inputClass} /></Field>
        <Field label="Meet every"><select name="cadence_days" defaultValue="14" className={inputClass}><option value="7">Week</option><option value="14">2 weeks</option><option value="30">Month</option></select></Field>
      </div>
      <div className="flex gap-3 sm:col-span-2"><button className="btn-primary">Add mentee</button><button type="button" className="btn-secondary" onClick={onClose}>Cancel</button></div>
    </form>
  );
}
