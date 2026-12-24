import { AREAS, type Mentee, type Op, type Snapshot } from "./types.ts"; // full name so the reminders function can import it too

export const ATTENDANCE_TARGET = 0.8;

const DAY = 86_400_000;
const ms = (d: string) => Date.parse(`${d}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

export const addDays = (d: string, n: number) => iso(ms(d) + n * DAY);
export const daysBetween = (a: string, b: string) => Math.round((ms(b) - ms(a)) / DAY);
/** Same day N months on, or the last day of a shorter month. */
export function addMonths(d: string, n: number) {
  const t = new Date(ms(d));
  const day = t.getUTCDate();
  t.setUTCDate(1);
  t.setUTCMonth(t.getUTCMonth() + n);
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last));
  return iso(t.getTime());
}
export const todayInNewYork = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
/** The New York calendar day of a saved timestamp. */
export const dayOf = (stamp: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date(stamp));
export const shortDate = (d: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(ms(d));
/** "18:00" or "18:00:00" as "6:00 PM". */
export function clock(t: string) {
  const [h, m] = t.split(":");
  return `${Number(h) % 12 || 12}:${m} ${Number(h) < 12 ? "AM" : "PM"}`;
}
export const longDate = (d: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(ms(d));

export interface Summary {
  reviewDate: string;
  closeDate: string;
  day: number;
  length: number;
  attended: number;
  counted: number;
  attendance: number | null;
  majorMet: number;
  goalsMet: number;
  goalsTotal: number;
  avgChange: number | null;
  nextSession: string | null;
  lessonsDone: number;
  ready: boolean;
  attention: string[];
}

export function summarize(m: Mentee, s: Snapshot, today: string): Summary {
  const sessions = s.sessions.filter((x) => x.mentee_id === m.id);
  const goals = s.goals.filter((x) => x.mentee_id === m.id);
  const scores = s.scores.filter((x) => x.mentee_id === m.id);
  const reviewDate = addDays(m.start_date, 90);
  const closeDate = addMonths(m.start_date, 6);
  const length = daysBetween(m.start_date, closeDate);
  const day = Math.max(0, daysBetween(m.start_date, today));

  const attended = sessions.filter((x) => x.status === "attended").length;
  const counted = attended + sessions.filter((x) => x.status === "missed").length;
  const attendance = counted ? attended / counted : null;
  const met = goals.filter((g) => g.score !== null && g.score >= 0);
  const majorMet = met.filter((g) => g.is_major && g.proof.trim()).length;

  const at = (area: string, c: string) => scores.find((x) => x.area === area && x.checkpoint === c)?.value;
  const changes = AREAS.flatMap((a) => {
    const base = at(a, "baseline");
    const latest = at(a, "final") ?? at(a, "day90");
    return base === undefined || latest === undefined ? [] : [latest - base];
  });
  const avgChange = changes.length ? changes.reduce((a, b) => a + b, 0) / changes.length : null;

  const upcoming = sessions.filter((x) => x.status === "scheduled" && x.session_date >= today).map((x) => x.session_date).sort();
  const nextSession = upcoming[0] ?? null;
  const lessonsDone = s.courses.filter((x) => x.mentee_id === m.id).reduce((n, x) => n + x.lesson_ids.length, 0);
  const ready =
    m.status !== "completed" &&
    attendance !== null &&
    attendance >= ATTENDANCE_TARGET &&
    majorMet >= 1 &&
    m.final_review_done &&
    m.next_plan_written;

  const attention: string[] = [];
  const unread = s.checkins.filter((x) => x.mentee_id === m.id && !x.seen_at).length;
  if (unread) attention.push(unread === 1 ? "New check-in to read" : `${unread} new check-ins to read`);
  if (m.status === "active" || m.status === "intake") {
    const past = sessions.filter((x) => x.status !== "scheduled" && x.status !== "rescheduled").sort((a, b) => b.session_date.localeCompare(a.session_date));
    if (past[0]?.status === "missed") attention.push(`Missed the last session, ${shortDate(past[0].session_date)}`);
    for (const x of sessions)
      if (x.status === "scheduled" && x.session_date < today) attention.push(`Record what happened on ${shortDate(x.session_date)}`);
    const late = sessions.filter((x) => x.action && !x.action_done && x.action_due && x.action_due < today);
    if (late.length === 1) attention.push(`Action overdue since ${shortDate(late[0].action_due!)}: ${late[0].action}`);
    if (late.length > 1) attention.push(`${late.length} actions overdue`);
    const day90Done = AREAS.every((a) => at(a, "day90") !== undefined);
    if (!day90Done && today >= addDays(reviewDate, -7) && today < closeDate)
      attention.push(today > reviewDate ? `Day-90 review is late (was due ${shortDate(reviewDate)})` : `Day-90 review due ${shortDate(reviewDate)}`);
    if (today >= closeDate && !ready) attention.push(`Past the close date, ${shortDate(closeDate)}`);
    if (!nextSession && !ready) attention.push("No next session booked");
    if (!m.agreement_signed_on) attention.push("Agreement not signed");
  }
  return {
    reviewDate, closeDate, day, length, attended, counted, attendance, majorMet,
    goalsMet: met.length, goalsTotal: goals.length, avgChange, nextSession, lessonsDone, ready, attention,
  };
}

export function applyOp(s: Snapshot, op: Op): Snapshot {
  if (op.kind === "score") {
    const rest = s.scores.filter((x) => !(x.mentee_id === op.mentee_id && x.area === op.area && x.checkpoint === op.checkpoint));
    return {
      ...s,
      scores: op.value === null ? rest : [...rest, { mentee_id: op.mentee_id, area: op.area, checkpoint: op.checkpoint, value: op.value }],
    };
  }
  const rows = s[op.table] as { id: string; mentee_id?: string }[];
  if (op.kind === "add") return { ...s, [op.table]: [...rows, op.row] };
  if (op.kind === "update") return { ...s, [op.table]: rows.map((r) => (r.id === op.id ? { ...r, ...op.patch } : r)) };
  const next = { ...s, [op.table]: rows.filter((r) => r.id !== op.id) };
  if (op.table !== "mentees") return next;
  const keep = <T extends { mentee_id: string }>(x: T[]) => x.filter((r) => r.mentee_id !== op.id);
  return { ...next, goals: keep(s.goals), sessions: keep(s.sessions), scores: keep(s.scores), notes: keep(s.notes), checkins: keep(s.checkins), courses: keep(s.courses) };
}
