import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MentoringProvider } from "@/components/mentoring/Provider";
import { todayInNewYork } from "@/lib/mentoring/logic";
import { demoSnapshot } from "@/lib/mentoring/courses";
import { currentMentor, loadSnapshot, mentoringMode } from "@/lib/mentoring/server";
import { signOut } from "../actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mentoring", robots: { index: false, follow: false } };

const Message = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="container-x max-w-xl py-20">
    <h1 className="text-3xl font-bold">{title}</h1>
    <div className="mt-3 text-lg text-ink-soft">{children}</div>
  </div>
);

export default async function MentoringLayout({ children }: { children: React.ReactNode }) {
  const mode = mentoringMode();
  const today = todayInNewYork();
  if (mode === "off") return <Message title="Mentoring isn't open yet">Check back soon.</Message>;
  if (mode === "demo")
    return (
      <MentoringProvider initial={demoSnapshot(today)} today={today} demo mentor={{ full_name: "Orville Davis", reminders_on: false, email_problem_at: null }}>
        {children}
      </MentoringProvider>
    );

  const { client, user, mentor } = await currentMentor();
  if (!user) redirect("/mentoring/login");
  if (!mentor) {
    const { data: own } = await client.from("mentees").select("id").eq("user_id", user.id).maybeSingle();
    if (own) redirect("/mentoring/me");
    return (
      <Message title="This account isn't linked to mentoring">
        <p>You signed in as {user.email}. Ask your mentor to turn on your access, or use a different email.</p>
        <form action={signOut} className="mt-6"><button className="btn-secondary">Sign out</button></form>
      </Message>
    );
  }
  return (
    <MentoringProvider initial={await loadSnapshot(client)} today={today} demo={false} mentor={mentor}>
      {children}
    </MentoringProvider>
  );
}
