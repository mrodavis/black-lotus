import { NextResponse, type NextRequest } from "next/server";
import { db, mentoringMode } from "@/lib/mentoring/server";

export const dynamic = "force-dynamic";

const reply = (status: number, body: object = {}) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });

/** The signed-in mentee's own record. Database rules repeat this check on every row. */
async function me() {
  if (mentoringMode() !== "live") return null;
  const client = await db();
  const { data } = await client.auth.getUser();
  if (!data.user) return null;
  const { data: own, error } = await client.from("mentees").select("id").eq("user_id", data.user.id).maybeSingle();
  if (error) throw new Error("Could not check the mentee's record");
  return own ? { client, id: own.id as string } : null;
}

export async function GET() {
  const m = await me();
  if (!m) return reply(401);
  const { data, error } = await m.client.from("course_progress").select("course_id,lesson_ids").eq("mentee_id", m.id);
  if (error) return reply(500);
  return reply(200, { id: m.id, map: Object.fromEntries(data.map((r) => [r.course_id, r.lesson_ids])) });
}

/** Shape only: some lessons open before their course is listed. Mentoring pages count listed courses alone. */
const isLesson = (x: unknown): x is [string, string] =>
  Array.isArray(x) && x.length === 2 && x.every((v) => typeof v === "string" && /^[\w/:.-]{1,100}$/.test(v));

export async function POST(request: NextRequest) {
  // JSON only: another site can't send this type without the browser asking us first.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415);
  const body = await request.json().catch(() => null);
  if (!Array.isArray(body?.lessons) || !body.lessons.length || body.lessons.length > 2000 || typeof body.done !== "boolean") return reply(400);
  if (!body.lessons.every(isLesson)) return reply(400);
  const m = await me();
  // A different person has signed in on this browser since the page loaded.
  if (!m || body.id !== m.id) return reply(401);

  if (body.done) {
    const rows = body.lessons.map(([course_id, lesson_id]: [string, string]) => ({ mentee_id: m.id, course_id, lesson_id }));
    const { error } = await m.client.from("lesson_progress").upsert(rows, { onConflict: "mentee_id,course_id,lesson_id", ignoreDuplicates: true });
    return reply(error ? 500 : 200);
  }
  if (body.lessons.length !== 1) return reply(400);
  const [course_id, lesson_id] = body.lessons[0];
  const { error } = await m.client.from("lesson_progress").delete().match({ mentee_id: m.id, course_id, lesson_id });
  return reply(error ? 500 : 200);
}
