import { NextResponse, type NextRequest } from "next/server";
import { db, mentoringMode } from "@/lib/mentoring/server";

/**
 * Two kinds of email link arrive here.
 * token_hash: works in any browser. It goes to a page with a button, because
 *   some mail apps open links by themselves and would use up a one-time link.
 * code: works only in the browser that asked for it.
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const hash = q.get("token_hash");
  if (hash) return NextResponse.redirect(new URL(`/mentoring/login?token=${encodeURIComponent(hash)}`, req.url));
  const code = q.get("code");
  if (code && mentoringMode() === "live") {
    const { error } = await (await db()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/mentoring", req.url));
  }
  return NextResponse.redirect(new URL("/mentoring/login?link=expired", req.url));
}
