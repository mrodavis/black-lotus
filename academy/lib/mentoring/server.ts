import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { courseStats, type CourseRow } from "./courses";
import type { MentorSettings, Snapshot } from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/**
 * live:  database connected.
 * demo:  no database, and not the public site: invented people, nothing saved.
 * off:   no database on the public site: the page says it isn't open.
 */
export function mentoringMode(): "live" | "demo" | "off" {
  if (url && key) return "live";
  return process.env.VERCEL_ENV === "production" ? "off" : "demo";
}

export async function db() {
  const jar = await cookies();
  return createServerClient(url!, key!, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => jar.set(name, value, options));
        } catch {
          /* Server components can't set cookies; middleware refreshes the session. */
        }
      },
    },
  });
}

/** The signed-in mentor, or why there isn't one. Checked with the auth server, not the cookie alone. */
export async function currentMentor() {
  const client = await db();
  const { data } = await client.auth.getUser();
  if (!data.user) return { client, user: null, mentor: null };
  const { data: mentor, error } = await client.from("mentors").select("full_name,reminders_on,email_problem_at").eq("user_id", data.user.id).maybeSingle();
  if (error) throw new Error("Could not check mentor access");
  return { client, user: data.user, mentor: mentor as MentorSettings | null };
}

export async function loadSnapshot(client: Awaited<ReturnType<typeof db>>): Promise<Snapshot> {
  const [mentees, goals, sessions, scores, notes, checkins, courses] = await Promise.all([
    client.from("mentees").select("id,full_name,email,focus,status,start_date,cadence_days,agreement_signed_on,final_review_done,next_plan_written,user_id,reminders_on").order("full_name"),
    client.from("goals").select("id,mentee_id,title,is_major,deadline,score,proof").order("created_at"),
    client.from("sessions").select("id,mentee_id,session_date,session_time,status,topic,action,action_due,action_done").order("session_date"),
    client.from("scores").select("mentee_id,area,checkpoint,value"),
    client.from("private_notes").select("id,mentee_id,body,created_at").order("created_at"),
    client.from("checkins").select("id,mentee_id,went_well,stuck_on,created_at,seen_at").order("created_at"),
    client.from("course_progress").select("mentee_id,course_id,lesson_ids,last_at"),
  ]);
  for (const r of [mentees, goals, sessions, scores, notes, checkins, courses]) if (r.error) throw new Error("Could not load mentoring records");
  return { mentees: mentees.data, goals: goals.data, sessions: sessions.data, scores: scores.data, notes: notes.data, checkins: checkins.data, courses: courseStats(courses.data as CourseRow[]) } as Snapshot;
}
