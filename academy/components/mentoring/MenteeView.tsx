"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { setAccess } from "@/app/mentoring/actions";
import { addDays, clock, dayOf, longDate, shortDate, summarize } from "@/lib/mentoring/logic";
import { AREAS, type Checkpoint, type Goal, type Mentee, type MenteeStatus, type Session, type SessionStatus } from "@/lib/mentoring/types";
import { useMentoring } from "./Provider";
import ProgressBar from "@/components/progress/ProgressBar";
import { Field, ProgramTape, SaveOnBlur, inputClass, newId, percent } from "./ui";

const GOAL_SCORES = [[-2, "No progress yet"], [-1, "Some progress"], [0, "Target met"], [1, "Better than target"], [2, "Far better"]] as const;
const CHECKPOINTS: [Checkpoint, string][] = [["baseline", "Baseline"], ["day90", "Day 90"], ["final", "Final"]];
const quiet = "min-h-[44px] px-2 text-sm font-semibold text-ink-soft underline underline-offset-4 hover:text-ink";

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="surface p-5 sm:p-6">
      <div className="mb-3 flex min-h-[44px] items-center justify-between gap-3"><h2 className="text-2xl font-bold">{title}</h2>{action}</div>
      {children}
    </section>
  );
}

export default function MenteeView({ id }: { id: string }) {
  const { data, today, run } = useMentoring();
  const m = data.mentees.find((x) => x.id === id);
  if (!m)
    return (
      <div className="container-x py-16"><h1 className="text-3xl font-bold">Mentee not found</h1><Link href="/mentoring" className="mt-4 inline-block font-semibold underline underline-offset-4">Back to your mentees</Link></div>
    );
  const s = summarize(m, data, today);
  const set = (patch: Partial<Mentee>) => run({ kind: "update", table: "mentees", id, patch });

  const steps: [string, boolean, string, ((v: boolean) => void)?][] = [
    ["Agreement signed", !!m.agreement_signed_on, m.agreement_signed_on ? longDate(m.agreement_signed_on) : "", (v) => set({ agreement_signed_on: v ? today : null })],
    ["80% attendance", s.attendance !== null && s.attendance >= 0.8, s.counted ? `${percent(s.attendance)}, ${s.attended} of ${s.counted}` : "No sessions yet"],
    ["One major goal met with proof", s.majorMet >= 1, s.majorMet ? `${s.majorMet} met` : "None yet"],
    ["Final review and reflection", m.final_review_done, "", (v) => set({ final_review_done: v })],
    ["Next 90-day plan written", m.next_plan_written, "", (v) => set({ next_plan_written: v })],
  ];

  return (
    <div className="container-x py-6 sm:py-10">
      <Link href="/mentoring" className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">Your mentees</Link>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-4xl font-bold sm:text-5xl">{m.full_name}</h1><p className="mt-1 text-lg text-ink-soft">{m.focus || "No focus set yet"}</p></div>
        <Field label="Status" className="w-40">
          <select className={inputClass} value={m.status} onChange={(e) => set({ status: e.target.value as MenteeStatus })}>
            <option value="intake">Intake</option><option value="active">Active</option><option value="paused">Paused</option><option value="completed">Completed</option>
          </select>
        </Field>
      </div>
      <div className="mt-6"><ProgramTape s={s} labels /></div>

      {s.ready && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-obsidian p-5 text-white">
          <p className="text-lg font-semibold">{m.full_name} has met every completion requirement.</p>
          <button className="btn-gold" onClick={() => set({ status: "completed" })}>Mark completed</button>
        </div>
      )}
      {s.attention.length > 0 && (
        <div className="mt-6 rounded-2xl border border-brass-300 bg-brass-50 p-5"><h2 className="font-bold">Needs attention</h2><ul className="mt-1">{s.attention.map((r) => <li key={r}>{r}</li>)}</ul></div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        <div className="grid min-w-0 gap-6">
          <Goals m={m} />
          <Sessions m={m} />
          <Checkins m={m} />
          <Courses m={m} />
        </div>
        <div className="grid min-w-0 gap-6">
          <Panel title="Completion">
            <ul>
              {steps.map(([label, done, detail, toggle]) => (
                <li key={label} className="border-t border-ink-line first:border-0">
                  <label className="flex min-h-[52px] items-center gap-3 py-2">
                    {toggle ? <input type="checkbox" className="h-5 w-5 shrink-0 accent-brass-600" checked={done} onChange={(e) => toggle(e.target.checked)} />
                      : <span aria-hidden className={`grid h-5 w-5 shrink-0 place-items-center text-sm font-bold ${done ? "text-green-700" : "text-ink-muted"}`}>{done ? "✓" : "–"}</span>}
                    <span><span className="block font-semibold">{label}</span>{detail && <span className="text-sm text-ink-soft">{detail}</span>}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Panel>
          <Growth m={m} avg={s.avgChange} />
          <Notes m={m} />
          <Access m={m} />
          <Details m={m} set={set} />
        </div>
      </div>
    </div>
  );
}

function Goals({ m }: { m: Mentee }) {
  const { data, run } = useMentoring();
  const [adding, setAdding] = useState(false);
  const goals = data.goals.filter((g) => g.mentee_id === m.id);
  const set = (id: string, patch: Partial<Goal>) => run({ kind: "update", table: "goals", id, patch });
  return (
    <Panel title="Goals" action={!adding && <button className={quiet} onClick={() => setAdding(true)}>Add a goal</button>}>
      {!goals.length && !adding && <p className="text-ink-soft">Set one to three goals, each with a deadline and proof of completion.</p>}
      {goals.map((g) => (
        <div key={g.id} className="border-t border-ink-line py-5 first:border-0 first:pt-0">
          <div className="flex items-start justify-between gap-3">
            <div><h3 className="text-lg font-bold">{g.title}</h3><p className="text-ink-soft">{g.is_major ? "Major goal. " : ""}{g.deadline ? `Due ${longDate(g.deadline)}` : "No deadline"}</p></div>
            <button className={quiet} aria-label={`Remove goal: ${g.title}`} onClick={() => confirm(`Remove the goal "${g.title}"?`) && run({ kind: "remove", table: "goals", id: g.id })}>Remove</button>
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label="Progress">
              <select className={inputClass} value={g.score ?? ""} onChange={(e) => set(g.id, { score: e.target.value === "" ? null : Number(e.target.value) })}>
                <option value="">Not scored</option>{GOAL_SCORES.map(([v, l]) => <option key={v} value={v}>{v > 0 ? `+${v}` : v}: {l}</option>)}
              </select>
            </Field>
            <Field label="Proof"><SaveOnBlur value={g.proof} maxLength={500} placeholder="Card, certificate, offer letter" onSave={(proof) => set(g.id, { proof })} /></Field>
          </div>
        </div>
      ))}
      {adding && (
        <form className="grid gap-4 border-t border-ink-line pt-5 sm:grid-cols-2" onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const title = String(f.get("title")).trim();
          if (!title) return;
          run({ kind: "add", table: "goals", row: { id: newId(), mentee_id: m.id, title, is_major: f.get("is_major") === "on", deadline: String(f.get("deadline")) || null, score: null, proof: "" } });
          setAdding(false);
        }}>
          <Field label="Goal" className="sm:col-span-2"><input name="title" required maxLength={200} autoFocus className={inputClass} /></Field>
          <Field label="Deadline"><input name="deadline" type="date" className={inputClass} /></Field>
          <label className="flex min-h-[44px] items-center gap-3 self-end font-semibold"><input name="is_major" type="checkbox" className="h-5 w-5 accent-brass-600" defaultChecked={!goals.some((g) => g.is_major)} />Major goal</label>
          <div className="flex gap-3 sm:col-span-2"><button className="btn-primary">Add goal</button><button type="button" className="btn-secondary" onClick={() => setAdding(false)}>Cancel</button></div>
        </form>
      )}
    </Panel>
  );
}

function Sessions({ m }: { m: Mentee }) {
  const { data, today, run } = useMentoring();
  const [adding, setAdding] = useState(false);
  const sessions = data.sessions.filter((x) => x.mentee_id === m.id).sort((a, b) => b.session_date.localeCompare(a.session_date));
  const set = (id: string, patch: Partial<Session>) => run({ kind: "update", table: "sessions", id, patch });
  const lastHeld = sessions.find((x) => x.status === "attended")?.session_date;
  const suggested = lastHeld && addDays(lastHeld, m.cadence_days) > today ? addDays(lastHeld, m.cadence_days) : today;
  return (
    <Panel title="Sessions" action={!adding && <button className={quiet} onClick={() => setAdding(true)}>Add a session</button>}>
      {adding && (
        <form className="mb-5 grid gap-4 border-b border-ink-line pb-5 sm:grid-cols-2" onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          run({ kind: "add", table: "sessions", row: { id: newId(), mentee_id: m.id, session_date: String(f.get("session_date")), session_time: String(f.get("session_time")) || null, status: "scheduled", topic: String(f.get("topic")).trim(), action: "", action_due: null, action_done: false } });
          setAdding(false);
        }}>
          <Field label="Date"><input name="session_date" type="date" required defaultValue={suggested} className={inputClass} /></Field>
          <Field label="Time (optional)"><input name="session_time" type="time" className={inputClass} /></Field>
          <Field label="Session goal" className="sm:col-span-2"><input name="topic" maxLength={200} autoFocus className={inputClass} /></Field>
          <div className="flex gap-3 sm:col-span-2"><button className="btn-primary">Add session</button><button type="button" className="btn-secondary" onClick={() => setAdding(false)}>Cancel</button></div>
        </form>
      )}
      {!sessions.length && !adding && <p className="text-ink-soft">Book the first session to set the baseline and goals.</p>}
      {sessions.map((x) => (
        <details key={x.id} className="group border-t border-ink-line first-of-type:border-0" open={x.status === "scheduled" && x.session_date < today}>
          <summary className="flex min-h-[52px] cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 py-3">
            <span className="w-16 font-bold tabular-nums">{shortDate(x.session_date)}</span>
            <span className="min-w-0 flex-1">{x.session_time && `${clock(x.session_time)}. `}{x.topic || "No session goal"}</span>
            <span className={`text-sm font-semibold ${x.status === "missed" ? "text-red-700" : x.status === "attended" ? "text-green-700" : "text-ink-soft"}`}>{x.status[0].toUpperCase() + x.status.slice(1)}</span>
          </summary>
          <div className="grid gap-4 pb-5 sm:grid-cols-2">
            <Field label="What happened">
              <select className={inputClass} value={x.status} onChange={(e) => set(x.id, { status: e.target.value as SessionStatus })}>
                <option value="scheduled">Scheduled</option><option value="attended">Attended</option><option value="missed">Missed</option><option value="rescheduled">Rescheduled</option>
              </select>
            </Field>
            <Field label="Date"><SaveOnBlur type="date" required value={x.session_date} onSave={(session_date) => set(x.id, { session_date })} /></Field>
            <Field label="Time"><SaveOnBlur type="time" value={x.session_time?.slice(0, 5) ?? ""} onSave={(v) => set(x.id, { session_time: v || null })} /></Field>
            <Field label="Session goal"><SaveOnBlur value={x.topic} maxLength={200} onSave={(topic) => set(x.id, { topic })} /></Field>
            <Field label="Agreed action"><SaveOnBlur value={x.action} maxLength={300} onSave={(action) => set(x.id, { action })} /></Field>
            <Field label="Action due"><input type="date" className={inputClass} value={x.action_due ?? ""} onChange={(e) => set(x.id, { action_due: e.target.value || null })} /></Field>
            <label className="flex min-h-[44px] items-center gap-3 font-semibold"><input type="checkbox" className="h-5 w-5 accent-brass-600" checked={x.action_done} disabled={!x.action} onChange={(e) => set(x.id, { action_done: e.target.checked })} />Action done</label>
            <button className={`${quiet} justify-self-start sm:justify-self-end`} onClick={() => confirm(`Remove the ${shortDate(x.session_date)} session?`) && run({ kind: "remove", table: "sessions", id: x.id })}>Remove session</button>
          </div>
        </details>
      ))}
    </Panel>
  );
}

function Growth({ m, avg }: { m: Mentee; avg: number | null }) {
  const { data, run } = useMentoring();
  const at = (a: string, c: Checkpoint) => data.scores.find((x) => x.mentee_id === m.id && x.area === a && x.checkpoint === c)?.value;
  return (
    <Panel title="Growth">
      <p className="mb-3 text-ink-soft">{avg === null ? "Self-ratings from 1 to 10." : `Average change: ${avg > 0 ? "+" : ""}${avg.toFixed(1)} points since baseline.`}</p>
      <table className="w-full text-left">
        <thead><tr className="text-sm text-ink-muted"><th className="font-semibold">Area</th>{CHECKPOINTS.map(([c, l]) => <th key={c} className="px-1 pb-1 font-semibold">{l}</th>)}</tr></thead>
        <tbody>
          {AREAS.map((a) => (
            <tr key={a}>
              <th scope="row" className="pr-1 text-[15px] font-semibold">{a}</th>
              {CHECKPOINTS.map(([c, l]) => (
                <td key={c} className="px-1 py-1">
                  <select aria-label={`${a}, ${l}`} className={`${inputClass} w-full !px-1.5`} value={at(a, c) ?? ""} onChange={(e) => run({ kind: "score", mentee_id: m.id, area: a, checkpoint: c, value: e.target.value ? Number(e.target.value) : null })}>
                    <option value=""></option>{Array.from({ length: 10 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
                  </select>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function Notes({ m }: { m: Mentee }) {
  const { data, run } = useMentoring();
  const [body, setBody] = useState("");
  const notes = data.notes.filter((n) => n.mentee_id === m.id).slice().reverse();
  return (
    <Panel title="Private notes">
      <p className="mb-3 text-ink-soft">Only you can see these. Leave out medical, legal, and account details.</p>
      <form onSubmit={(e) => { e.preventDefault(); if (!body.trim()) return; run({ kind: "add", table: "notes", row: { id: newId(), mentee_id: m.id, body: body.trim(), created_at: new Date().toISOString() } }); setBody(""); }}>
        <textarea aria-label="New note" rows={3} maxLength={4000} value={body} onChange={(e) => setBody(e.target.value)} className={`${inputClass} w-full`} />
        <button className="btn-secondary mt-2" disabled={!body.trim()}>Save note</button>
      </form>
      {notes.map((n) => (
        <div key={n.id} className="mt-4 border-t border-ink-line pt-3">
          <p className="whitespace-pre-wrap break-words">{n.body}</p>
          <div className="flex items-center justify-between text-sm text-ink-muted"><span>{shortDate(dayOf(n.created_at))}</span>
            <button className={quiet} onClick={() => confirm("Remove this note?") && run({ kind: "remove", table: "notes", id: n.id })}>Remove</button></div>
        </div>
      ))}
    </Panel>
  );
}

function Checkins({ m }: { m: Mentee }) {
  const { data, run } = useMentoring();
  const list = data.checkins.filter((c) => c.mentee_id === m.id).slice().reverse();
  if (!list.length) return null;
  return (
    <Panel title="Check-ins">
      {list.map((c) => (
        <div key={c.id} className="border-t border-ink-line py-4 first-of-type:border-0 first-of-type:pt-0">
          <div className="flex min-h-[44px] items-center justify-between gap-3">
            <span className="font-bold">{shortDate(dayOf(c.created_at))}</span>
            {c.seen_at ? <span className="text-sm text-ink-muted">Read</span> : <button className={quiet} onClick={() => run({ kind: "update", table: "checkins", id: c.id, patch: { seen_at: new Date().toISOString() } })}>Mark as read</button>}
          </div>
          {c.went_well && <p className="whitespace-pre-wrap break-words"><strong>Went well:</strong> {c.went_well}</p>}
          {c.stuck_on && <p className="mt-1 whitespace-pre-wrap break-words"><strong>Stuck on:</strong> {c.stuck_on}</p>}
        </div>
      ))}
    </Panel>
  );
}

function Courses({ m }: { m: Mentee }) {
  const { data } = useMentoring();
  const list = data.courses.filter((c) => c.mentee_id === m.id);
  const first = m.full_name.split(" ")[0];
  return (
    <Panel title="Academy courses">
      {!list.length && <p className="text-ink-soft">{m.user_id ? `Lessons show up here when ${first} marks them complete while signed in.` : `Turn on ${first}'s page to see the lessons they finish.`}</p>}
      {list.map((c) => (
        <div key={c.course_id} className="border-t border-ink-line py-4 first-of-type:border-0 first-of-type:pt-0">
          <ProgressBar done={c.lesson_ids.length} total={c.total} label={<Link href={c.href} className="text-lg underline-offset-4 hover:underline">{c.title}</Link>} />
          <p className="mt-2 text-ink-soft">Last lesson {shortDate(dayOf(c.last_at))}.{c.next && ` Next up: ${c.next.title}`}</p>
        </div>
      ))}
      {list.length > 0 && <p className="mt-2 text-sm text-ink-muted">{first} marks these complete. They aren&apos;t test results.</p>}
    </Panel>
  );
}

const ACCESS_ERRORS: Record<string, string> = {
  no_email: "Add their email under Details first.",
  is_mentor: "That email belongs to a mentor, so it can't be used for a mentee.",
  taken: "That email already opens another mentee's page.",
  signin: "Your sign-in ended. Reload the page and sign in again.",
};

function Access({ m }: { m: Mentee }) {
  const { demo, run } = useMentoring();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const on = !!m.user_id;
  const first = m.full_name.split(" ")[0];
  const invite = `Hi ${first}, your Black Lotus mentoring page is ready. Go to https://academy.theblacklotusfoundation.org/mentoring and enter ${m.email}. You'll get an email with a sign-in link.`;
  const change = async (next: boolean) => {
    if (!next && !confirm(`Turn off ${m.full_name}'s access? Their records stay here.`)) return;
    setError("");
    if (demo) return m.email || !next ? run({ kind: "update", table: "mentees", id: m.id, patch: { user_id: next ? "sample" : null } }) : setError(ACCESS_ERRORS.no_email);
    setBusy(true);
    const r = await setAccess(m.id, next).catch(() => ({ ok: false, error: "failed" }));
    setBusy(false);
    if (r.ok) router.refresh();
    else setError(ACCESS_ERRORS[r.error ?? ""] ?? "That didn't work. Try again in a minute.");
  };
  return (
    <Panel title={`${first}'s page`}>
      <p className="text-ink-soft">
        {on ? `${m.email} can sign in. ` : `Let ${first} sign in to a page of their own. `}
        They see their goals, proof, sessions, actions, scores, check-ins, and Academy lessons. They never see your private notes.
      </p>
      {on && <p className="mt-2 text-ink-soft">{m.reminders_on ? `${first} gets an email the day before each session, when your reminders are on.` : `${first} turned off session reminders.`}</p>}
      {on && (
        <div className="mt-3 rounded-lg bg-brass-50 p-3">
          <p className="[overflow-wrap:anywhere]">{invite}</p>
          <button className={`${quiet} !px-0`} onClick={() => navigator.clipboard.writeText(invite).then(() => setCopied(true), () => setError("Select the message above and copy it."))}>{copied ? "Copied" : "Copy message"}</button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 font-medium text-red-700">{error}</p>}
      <button className="btn-secondary mt-3" disabled={busy} onClick={() => change(!on)}>{busy ? "Working" : on ? "Turn off access" : "Turn on access"}</button>
    </Panel>
  );
}

function Details({ m, set }: { m: Mentee; set: (p: Partial<Mentee>) => void }) {
  const { run } = useMentoring();
  const router = useRouter();
  return (
    <Panel title="Details">
      <div className="grid gap-4">
        <Field label="Full name"><SaveOnBlur value={m.full_name} required maxLength={120} onSave={(full_name) => set({ full_name })} /></Field>
        <Field label="Email"><SaveOnBlur type="email" disabled={!!m.user_id} value={m.email ?? ""} maxLength={254} onSave={(v) => set({ email: v || null })} /></Field>
        <Field label="Main focus"><SaveOnBlur value={m.focus} maxLength={200} onSave={(focus) => set({ focus })} /></Field>
        <Field label="Start date"><input type="date" className={inputClass} value={m.start_date} onChange={(e) => e.target.value && set({ start_date: e.target.value })} /></Field>
        <Field label="Meet every"><select className={inputClass} value={m.cadence_days} onChange={(e) => set({ cadence_days: Number(e.target.value) })}><option value={7}>Week</option><option value={14}>2 weeks</option><option value={30}>Month</option></select></Field>
        <button className="min-h-[44px] justify-self-start text-sm font-semibold text-red-700 underline underline-offset-4" onClick={() => {
          if (!confirm(`Delete ${m.full_name}, their sign-in, and all of their goals, sessions, scores, check-ins, lessons, and notes? This can't be undone.`)) return;
          router.push("/mentoring");
          run({ kind: "remove", table: "mentees", id: m.id });
        }}>Delete this mentee</button>
      </div>
    </Panel>
  );
}
