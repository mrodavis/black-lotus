import { NextResponse, type NextRequest } from "next/server";
import { db, mentoringMode } from "@/lib/mentoring/server";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  if (code && mentoringMode() === "live") {
    const { error } = await (await db()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/mentoring", req.url));
  }
  return NextResponse.redirect(new URL("/mentoring/login?link=expired", req.url));
}
