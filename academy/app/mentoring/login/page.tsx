import type { Metadata } from "next";
import LoginForm from "@/components/mentoring/LoginForm";

export const metadata: Metadata = { title: "Mentoring sign-in", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Page({ searchParams }: { searchParams: Promise<{ link?: string; token?: string }> }) {
  const q = await searchParams;
  return <LoginForm expired={q.link === "expired"} token={typeof q.token === "string" ? q.token : undefined} />;
}
