import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@7";
import { sampleEmails, type Email } from "../../../academy/lib/mentoring/emails.ts";
import { todayInNewYork } from "../../../academy/lib/mentoring/logic.ts";
import type { Snapshot } from "../../../academy/lib/mentoring/types.ts";
import { run } from "./run.ts";

// Deployed with JWT checking off, because the schedule has no user. Every request is checked below:
// the schedule by its secret, a mentor by their sign-in.
const FROM = "theblacklotusinstitute@gmail.com";
const password = Deno.env.get("GMAIL_APP_PASSWORD")?.replace(/\s/g, "");
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false, autoRefreshToken: false } });

const mailer = nodemailer.createTransport({
  host: "smtp.gmail.com", port: 465, secure: true, auth: { user: FROM, pass: password ?? "" },
  connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 30000,
});
async function send(to: string, email: Email) {
  if (!password) throw new Error("GMAIL_APP_PASSWORD is not set");
  try {
    await mailer.sendMail({ from: { name: "Black Lotus Foundation", address: FROM }, to: { name: "", address: to }, ...email });
  } catch (e) {
    console.error("Email failed:", (e as { code?: string }).code ?? "unknown"); // never the address or the message
    throw e;
  }
}

async function rows(query: PromiseLike<{ data: unknown; error: unknown }>) {
  const { data, error } = await query;
  if (error) throw new Error("Could not read mentoring records");
  return data as never[];
}
async function claim(key: string) {
  const { error } = await db.from("email_log").insert({ key });
  if (error && error.code !== "23505") throw new Error("Could not write the email log");
  return !error;
}
const release = async (key: string) => { await db.from("email_log").delete().eq("key", key); };

async function records(mentorId: string): Promise<Snapshot> {
  const mentees = await rows(db.from("mentees").select("*").eq("mentor_id", mentorId));
  const ids = mentees.map((m: { id: string }) => m.id);
  const of = (table: string) => rows(db.from(table).select("*").in("mentee_id", ids));
  const [goals, sessions, scores, checkins] = await Promise.all([of("goals"), of("sessions"), of("scores"), of("checkins")]);
  return { mentees, goals, sessions, scores, checkins, notes: [], courses: [] };
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  try {
    const secret = req.headers.get("x-reminders-secret");
    if (secret) {
      const { data: ok } = await db.rpc("is_reminders_secret", { p_secret: secret });
      if (ok !== true) return new Response(null, { status: 401 });
      const result = await run({
        mentors: async () => {
          const on = await rows(db.from("mentors").select("user_id,full_name").eq("reminders_on", true)) as { user_id: string; full_name: string }[];
          const found = await Promise.all(on.map(async (m) => ({ ...m, email: (await db.auth.admin.getUserById(m.user_id)).data.user?.email ?? "" })));
          return found.filter((m) => m.email);
        },
        records, claim, release, send,
        problem: async (id, failed) => { await db.from("mentors").update({ email_problem_at: failed ? new Date().toISOString() : null }).eq("user_id", id); },
      }, todayInNewYork());
      await db.from("email_log").delete().lt("sent_at", new Date(Date.now() - 90 * 86_400_000).toISOString());
      return Response.json(result);
    }

    // A mentor asking for the samples. They go to that mentor's own address and nowhere else.
    const { data: { user } } = await db.auth.getUser((req.headers.get("Authorization") ?? "").replace(/^Bearer /i, ""));
    if (!user?.email) return Response.json({ ok: false, error: "signin" }, { status: 401 });
    const { data: mentor } = await db.from("mentors").select("full_name").eq("user_id", user.id).maybeSingle();
    if (!mentor) return Response.json({ ok: false, error: "signin" }, { status: 403 });
    if (!password) return Response.json({ ok: false, error: "not_set_up" });
    if (!(await claim(`sample:${user.id}:${Math.floor(Date.now() / 60_000)}`))) return Response.json({ ok: false, error: "wait" });
    const { session, weekly } = sampleEmails(mentor.full_name, todayInNewYork());
    for (const email of [session, weekly]) await send(user.email, { ...email, subject: `[Sample] ${email.subject}` });
    await db.from("mentors").update({ email_problem_at: null }).eq("user_id", user.id);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "failed" }, { status: 200 });
  }
});
