import type { Metadata } from "next";
import { redirect } from "next/navigation";
import MyPage from "@/components/mentoring/MyPage";
import { todayInNewYork } from "@/lib/mentoring/logic";
import { sampleSnapshot } from "@/lib/mentoring/sample";
import { currentMentor, loadSnapshot, mentoringMode } from "@/lib/mentoring/server";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My mentoring", robots: { index: false, follow: false } };

export default async function Page() {
  const mode = mentoringMode();
  const today = todayInNewYork();
  if (mode === "off") redirect("/mentoring");
  if (mode === "demo") {
    const all = sampleSnapshot(today);
    const m = all.mentees[0];
    const own = <T extends { mentee_id: string }>(x: T[]) => x.filter((r) => r.mentee_id === m.id);
    return <MyPage demo today={today} data={{ mentees: [m], goals: own(all.goals), sessions: own(all.sessions), scores: own(all.scores), checkins: own(all.checkins), notes: [] }} />;
  }
  const { client, user, mentor } = await currentMentor();
  if (!user) redirect("/mentoring/login");
  if (mentor) redirect("/mentoring");
  // Database rules return this person's own record and nothing else; private notes come back empty.
  const data = await loadSnapshot(client);
  if (data.mentees.length !== 1) redirect("/mentoring");
  return <MyPage demo={false} today={today} data={data} />;
}
