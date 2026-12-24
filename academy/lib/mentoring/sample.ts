import { addDays } from "./logic";
import { AREAS, type Checkpoint, type Snapshot } from "./types";

/** Invented people, dated around today, so the dashboard can be tried before the database exists. */
export function sampleSnapshot(today: string): Snapshot {
  const d = (n: number) => addDays(today, n);
  const s: Snapshot = { mentees: [], goals: [], sessions: [], scores: [], notes: [], checkins: [], courses: [] };
  let n = 0;
  const id = () => `sample-${++n}`;
  const person = (
    name: string, focus: string, start: number, status: "intake" | "active" | "paused" | "completed",
    extra: Partial<{ signed: boolean; review: boolean; plan: boolean; cadence: number }> = {},
  ) => {
    const pid = id();
    s.mentees.push({
      id: pid, full_name: name, email: null, focus, status, start_date: d(start), cadence_days: extra.cadence ?? 14,
      agreement_signed_on: extra.signed === false ? null : d(start), final_review_done: !!extra.review, next_plan_written: !!extra.plan, user_id: null, reminders_on: true,
    });
    return {
      goal: (title: string, is_major: boolean, due: number, score: number | null, proof = "") =>
        s.goals.push({ id: id(), mentee_id: pid, title, is_major, deadline: d(due), score, proof }),
      session: (on: number, st: "scheduled" | "attended" | "missed", topic: string, action = "", due: number | null = null, done = false) =>
        s.sessions.push({ id: id(), mentee_id: pid, session_date: d(on), session_time: st === "scheduled" ? "18:00" : null, status: st, topic, action, action_due: due === null ? null : d(due), action_done: done }),
      scores: (c: Checkpoint, v: number[]) => v.forEach((value, i) => s.scores.push({ mentee_id: pid, area: AREAS[i], checkpoint: c, value })),
      checkin: (on: number, went_well: string, stuck_on: string, seen = false) =>
        s.checkins.push({ id: id(), mentee_id: pid, went_well, stuck_on, created_at: `${d(on)}T15:00:00Z`, seen_at: seen ? `${d(on)}T20:00:00Z` : null }),
      note: (body: string) => s.notes.push({ id: id(), mentee_id: pid, body, created_at: `${d(-3)}T15:00:00Z` }),
    };
  };

  const a = person("Devon Ellis", "First trade credential", -44, "active");
  a.goal("Earn OSHA 30 card", true, 60, -1); a.goal("Save a starter emergency fund", false, 120, -2);
  a.session(-44, "attended", "Set baseline and goals", "Compare two OSHA 30 courses", -30, true);
  a.session(-30, "attended", "Choose a course", "Register for the course", -9);
  a.session(-16, "missed", "Course check-in"); a.scores("baseline", [4, 5, 3, 5, 4]);
  a.checkin(-20, "Compared two courses and picked one.", "Not sure which payment option to choose.", true);
  a.checkin(-1, "Finished the first Academy lesson.", "Work moved my shift, so I missed our session.");
  a.note("Works late shifts on Tuesdays. Mornings are better for calls.");

  const b = person("Marisol Vega", "Move into project management", -87, "active", { cadence: 30 });
  b.goal("Finish project management certificate", true, 70, 0, "Certificate uploaded to LinkedIn"); b.goal("Lead one project at work", false, 90, -1);
  b.session(-87, "attended", "Skills inventory", "List five past projects", -60, true);
  b.session(-57, "attended", "Pick a certificate", "Block two study nights a week", -40, true);
  b.session(-27, "attended", "Mid-course check", "Ask manager for a small project", 4);
  b.session(3, "scheduled", "Day-90 review"); b.scores("baseline", [5, 6, 5, 4, 5]);

  const c = person("Terrence Hale", "Start a mobile detailing business", -176, "active", { review: true, plan: true });
  c.goal("Register the business", true, -60, 1, "Filing receipt"); c.goal("Land five paying customers", true, -10, 0, "Invoice list");
  for (let i = 0; i < 11; i++) c.session(-176 + i * 15, i === 4 ? "missed" : "attended", i === 0 ? "Set baseline and goals" : "Business check-in");
  c.session(5, "scheduled", "Final session"); c.scores("baseline", [3, 5, 3, 4, 3]); c.scores("day90", [5, 6, 4, 6, 5]); c.scores("final", [7, 7, 5, 8, 6]);

  const e = person("Kiara Watts", "Explore HVAC or electrical", -6, "intake", { signed: false });
  e.session(-6, "attended", "First conversation", "Try one Academy lesson from each trade", 6); e.session(8, "scheduled", "Set baseline and goals");

  const f = person("Luis Andrade", "CDL permit", -58, "active");
  f.goal("Pass the CDL permit test", true, 20, -1); f.goal("Build a weekly budget", false, 10, 0, "Budget sheet");
  f.session(-58, "attended", "Set baseline and goals", "Get the CDL manual", -44, true); f.session(-44, "attended", "Study plan", "Finish air brakes chapter", -30, true);
  f.session(-29, "attended", "Practice test", "Score 80% on a practice test", -15, true); f.session(-14, "attended", "Practice test review", "Book the permit test", 7);
  f.session(1, "scheduled", "Test prep"); f.scores("baseline", [4, 4, 5, 6, 4]);
  return s;
}
