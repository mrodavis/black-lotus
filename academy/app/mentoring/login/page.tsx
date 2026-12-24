import type { Metadata } from "next";
import LoginForm from "@/components/mentoring/LoginForm";
export const metadata: Metadata = { title: "Mentor sign-in", robots: { index: false, follow: false } };
export default async function Page({ searchParams }: { searchParams: Promise<{ link?: string }> }) {
  return <LoginForm expired={(await searchParams).link === "expired"} />;
}
