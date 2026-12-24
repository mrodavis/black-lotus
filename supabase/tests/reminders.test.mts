// Run: npx tsx supabase/tests/reminders.test.mts
import assert from "node:assert";
import { sampleEmails, sessionEmail } from "../../academy/lib/mentoring/emails.ts";
import { clock } from "../../academy/lib/mentoring/logic.ts";
import { run, type Deps } from "../functions/reminders/run.ts";

const person = (id: string, o: object = {}) => ({ id, full_name: `${id} Last`, email: `${id}@x.org`, focus: "", status: "active", start_date: "2026-12-01", cadence_days: 14, agreement_signed_on: "2026-12-01", final_review_done: false, next_plan_written: false, user_id: `u-${id}`, reminders_on: true, ...o });
const sess = (id: string, mentee_id: string, session_date: string, o: object = {}) => ({ id, mentee_id, session_date, session_time: "18:00:00", status: "scheduled", topic: "", action: "", action_due: null, action_done: false, ...o });
const make = (mentees: object[], sessions: object[], o: { fail?: string[]; on?: boolean; broken?: boolean } = {}) => {
  const sent: [string, string, string][] = [], log = new Set<string>(), problems: boolean[] = [];
  const fail = new Set(o.fail ?? []);
  const d: Deps = {
    mentors: async () => (o.on === false ? [] : [{ user_id: "M", full_name: "Orville", email: "mentor@x.org" }]),
    records: async () => { if (o.broken) throw new Error("db"); return { mentees, sessions, goals: [], scores: [], notes: [{ id: "n", mentee_id: "a", body: "SECRET NOTE", created_at: "2026-12-01T00:00:00Z" }], courses: [],
      checkins: [{ id: "c", mentee_id: "a", went_well: "SECRET CHECKIN", stuck_on: "", created_at: "2026-12-01T00:00:00Z", seen_at: null }] } as never; },
    claim: async (k) => !log.has(k) && !!log.add(k), release: async (k) => void log.delete(k),
    send: async (to, e) => { if (fail.has(to)) throw new Error("smtp"); sent.push([to, e.subject, e.text + e.html]); }, problem: async (_m, f) => void problems.push(f),
  };
  return { d, sent, problems, fail };
};
const FRI = "2027-01-08", SAT = "2027-01-09", MON = "2027-01-11", TUE = "2027-01-12", MON2 = "2027-01-18";

// Only tomorrow's scheduled sessions, only people who can and want to get them.
let t = make([person("a"), person("off", { reminders_on: false }), person("noaccess", { user_id: null }), person("noemail", { email: null }), person("paused", { status: "paused" }), person("done", { status: "completed" })],
  [...["a", "off", "noaccess", "noemail", "paused", "done"].map((m) => sess(`s-${m}`, m, SAT)), sess("today", "a", FRI), sess("later", "a", MON2), sess("missed", "a", SAT, { status: "missed" }), sess("moved", "a", SAT, { status: "rescheduled" })]);
await run(t.d, FRI);
assert.deepEqual(t.sent.map((x) => x[0]), ["a@x.org"]);
assert.match(t.sent[0][1], /tomorrow at 6:00 PM/); assert.deepEqual(t.problems, [false]);
await run(t.d, FRI); assert.equal(t.sent.length, 1); // second run: nothing twice

// Master switch off: nothing at all.
t = make([person("a")], [sess("s", "a", SAT)], { on: false }); assert.deepEqual(await run(t.d, FRI), { sent: 0, failed: 0 });

// Moved to a new date: a new reminder for the new date.
const s = sess("s", "a", SAT); t = make([person("a")], [s]); await run(t.d, FRI); s.session_date = TUE; await run(t.d, MON);
assert.deepEqual(t.sent.map((x) => x[0]), ["a@x.org", "a@x.org", "mentor@x.org"]);

// One bad address doesn't stop the next person, and is retried.
t = make([person("a"), person("b")], [sess("1", "a", SAT, { session_time: "09:00:00" }), sess("2", "b", SAT)], { fail: ["a@x.org"] });
assert.deepEqual(await run(t.d, FRI), { sent: 1, failed: 1 }); assert.deepEqual(t.problems, [true]);
t.fail.clear(); await run(t.d, FRI); assert.deepEqual(t.sent.map((x) => x[0]), ["b@x.org", "a@x.org"]); assert.deepEqual(t.problems, [true, false]);
t = make([person("a")], [], { broken: true }); assert.deepEqual(await run(t.d, FRI), { sent: 0, failed: 1 }); assert.deepEqual(t.problems, [true]);

// Monday summary: this week only, current people only, nothing private.
t = make([person("a"), person("done", { status: "completed" })], [sess("1", "a", MON), sess("2", "a", "2027-01-17"), sess("3", "a", MON2), sess("4", "done", TUE)]);
await run(t.d, MON); const w = t.sent.find((x) => x[0] === "mentor@x.org")!;
assert.match(w[1], /2 sessions, 1 person needs attention/); assert.doesNotMatch(w[2], /SECRET|done Last/); assert.match(w[2], /New check-in to read/);
t = make([person("done", { status: "completed" })], []); await run(t.d, MON); assert.equal(t.sent.length, 0);

// What people type can't become part of the email's code.
const e = sessionEmail({ firstName: "<b>x", mentorName: "O'D", date: SAT, time: null, topic: "<script>alert(1)</script>", openAction: "" });
assert.doesNotMatch(e.html, /<script|<b>x/); assert.doesNotMatch(e.subject, / at /); assert.doesNotMatch(e.text, /Still open|Pendiente/);
assert.deepEqual(["00:05", "12:00:00", "18:30"].map(clock), ["12:05 AM", "12:00 PM", "6:30 PM"]);
assert.doesNotMatch(JSON.stringify(sampleEmails("Orville Davis", FRI)), /[–—]/);
console.log("reminders ok");
