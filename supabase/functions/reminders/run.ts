import { sessionEmail, weeklyEmail, type Email } from "../../../academy/lib/mentoring/emails.ts";
import { addDays, summarize } from "../../../academy/lib/mentoring/logic.ts";
import type { Snapshot } from "../../../academy/lib/mentoring/types.ts";

export interface Mentor { user_id: string; full_name: string; email: string }
export interface Deps {
  /** Only mentors who turned reminders on. */
  mentors(): Promise<Mentor[]>;
  records(mentorId: string): Promise<Snapshot>;
  /** False when this email was already sent, or is being sent. */
  claim(key: string): Promise<boolean>;
  release(key: string): Promise<void>;
  send(to: string, email: Email): Promise<void>;
  problem(mentorId: string, failed: boolean): Promise<void>;
}

const byWhen = (a: { session_date: string; session_time: string | null }, b: typeof a) =>
  `${a.session_date} ${a.session_time ?? "99"}`.localeCompare(`${b.session_date} ${b.session_time ?? "99"}`);

/** One run. `today` is the New York date. */
export async function run(d: Deps, today: string) {
  const count = { sent: 0, failed: 0 };
  const tomorrow = addDays(today, 1);
  const monday = new Date(`${today}T00:00:00Z`).getUTCDay() === 1;

  for (const mentor of await d.mentors()) {
    let tried = 0, failed = 0;
    const deliver = async (key: string, to: string, email: Email) => {
      if (!(await d.claim(key))) return;
      tried++;
      try {
        await d.send(to, email);
        count.sent++;
      } catch {
        failed++;
        count.failed++;
        await d.release(key); // the next run tries again
      }
    };

    try {
      const all = await d.records(mentor.user_id);
      const current = all.mentees.filter((m) => m.status === "active" || m.status === "intake");
      const booked = all.sessions.filter((s) => s.status === "scheduled").sort(byWhen);

      for (const s of booked.filter((x) => x.session_date === tomorrow)) {
        const m = current.find((x) => x.id === s.mentee_id);
        // Only people who can open their page, where the off switch is.
        if (!m?.email || !m.user_id || !m.reminders_on) continue;
        const open = all.sessions.filter((x) => x.mentee_id === m.id && x.action && !x.action_done && x.session_date < tomorrow)
          .sort((a, b) => b.session_date.localeCompare(a.session_date))[0];
        await deliver(`session:${s.id}:${s.session_date}`, m.email, sessionEmail({
          firstName: m.full_name.split(" ")[0], mentorName: mentor.full_name, date: s.session_date, time: s.session_time, topic: s.topic, openAction: open?.action ?? "",
        }));
      }

      if (monday && current.length) {
        const name = (id: string) => current.find((m) => m.id === id)?.full_name;
        await deliver(`week:${mentor.user_id}:${today}`, mentor.email, weeklyEmail({
          sessions: booked.filter((s) => s.session_date >= today && s.session_date < addDays(today, 7) && name(s.mentee_id))
            .map((s) => ({ name: name(s.mentee_id)!, date: s.session_date, time: s.session_time, topic: s.topic })),
          attention: current.map((m) => ({ name: m.full_name, reasons: summarize(m, all, today).attention })).filter((x) => x.reasons.length),
        }));
      }
    } catch {
      tried++; failed++; count.failed++; // one mentor's trouble doesn't stop the rest
    }
    if (tried) await d.problem(mentor.user_id, failed > 0);
  }
  return count;
}
