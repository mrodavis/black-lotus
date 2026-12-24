"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { sendSample, setReminders } from "@/app/mentoring/actions";
import { sampleEmails, type Email } from "@/lib/mentoring/emails";
import { dayOf, shortDate } from "@/lib/mentoring/logic";
import { useMentoring } from "./Provider";

const SAMPLE_ERRORS: Record<string, string> = {
  not_set_up: "Email isn't connected yet, so the sample couldn't go out.",
  wait: "You just sent one. Wait a minute and try again.",
  signin: "Your sign-in ended. Reload the page and sign in again.",
};

function Preview({ title, email }: { title: string; email: Email }) {
  return (
    <div className="min-w-0">
      <h3 className="font-bold">{title}</h3>
      <p className="mb-2 text-sm text-ink-soft">Subject: {email.subject}</p>
      <iframe title={title} sandbox="" srcDoc={email.html} className="h-[560px] w-full rounded-lg border border-ink-line bg-[#ECEBE7]" />
    </div>
  );
}

export function Reminders() {
  const { mentor, today, demo } = useMentoring();
  const router = useRouter();
  const [on, setOn] = useState(mentor.reminders_on);
  useEffect(() => { if (!demo) setOn(mentor.reminders_on); }, [mentor.reminders_on, demo]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<"" | "switch" | "sample">("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const samples = open ? sampleEmails(mentor.full_name, today) : null;

  const flip = async () => {
    const next = !on;
    if (next && !confirm("Turn on reminders? Mentees with a session tomorrow will start getting emails.")) return;
    setMessage(null);
    if (demo) return setOn(next);
    setBusy("switch");
    const r = await setReminders(next).catch(() => ({ ok: false }));
    setBusy("");
    if (!r.ok) return setMessage({ ok: false, text: "That didn't save. Try again." });
    setOn(next);
    router.refresh();
  };
  const sample = async () => {
    setMessage(null);
    if (demo) return setMessage({ ok: true, text: "This is a preview, so nothing was sent." });
    setBusy("sample");
    const r: { ok: boolean; error?: string } = await sendSample().catch(() => ({ ok: false }));
    setBusy("");
    setMessage(r.ok ? { ok: true, text: "Sent. Check your inbox for two emails marked [Sample]." } : { ok: false, text: SAMPLE_ERRORS[r.error ?? ""] ?? "The sample didn't go out. Try again in a minute." });
  };

  return (
    <section className="surface mt-10 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Email reminders</h2>
        <p className={`font-semibold ${on ? "text-green-700" : "text-ink-soft"}`}>{on ? "On" : "Off. Nothing is being sent."}</p>
      </div>
      {mentor.email_problem_at && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 font-medium text-red-800">An email didn&apos;t go out on {shortDate(dayOf(mentor.email_problem_at))}. Send yourself a sample to see if email is working.</p>}
      <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-soft">
        <li>Mentees get an email the day before a session. It goes only to people whose access is on, and they can turn it off.</li>
        <li>You get one email on Monday mornings with the week&apos;s sessions and anyone who needs attention.</li>
      </ul>
      <div className="mt-4 flex flex-wrap gap-3">
        <button className={on ? "btn-secondary" : "btn-primary"} disabled={!!busy} onClick={flip}>{busy === "switch" ? "Saving" : on ? "Turn off reminders" : "Turn on reminders"}</button>
        <button className="btn-secondary" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide the emails" : "See the emails"}</button>
        <button className="btn-secondary" disabled={!!busy} onClick={sample}>{busy === "sample" ? "Sending" : "Send me a sample"}</button>
      </div>
      {message && <p role={message.ok ? "status" : "alert"} className={`mt-3 font-medium ${message.ok ? "text-green-700" : "text-red-700"}`}>{message.text}</p>}
      {samples && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Preview title="To a mentee, the day before" email={samples.session} />
          <Preview title="To you, Monday morning" email={samples.weekly} />
        </div>
      )}
    </section>
  );
}
