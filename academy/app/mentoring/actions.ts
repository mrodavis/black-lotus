"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { currentMentor, db, mentoringMode } from "@/lib/mentoring/server";
import type { Op } from "@/lib/mentoring/types";

const TABLES = { mentees: "mentees", goals: "goals", sessions: "sessions", notes: "private_notes" } as const;
const FIELDS: Record<keyof typeof TABLES, string[]> = {
  mentees: ["full_name", "email", "focus", "status", "start_date", "cadence_days", "agreement_signed_on", "final_review_done", "next_plan_written"],
  goals: ["title", "is_major", "deadline", "score", "proof"],
  sessions: ["session_date", "status", "topic", "action", "action_due", "action_done"],
  notes: ["body"],
};

/** Keep only fields this table lets the app write. The database checks the values. */
const pick = (table: keyof typeof TABLES, from: object) =>
  Object.fromEntries(Object.entries(from).filter(([k]) => FIELDS[table].includes(k)));

export async function saveOp(op: Op): Promise<{ ok: boolean }> {
  if (mentoringMode() !== "live") return { ok: false };
  const { client, user, mentor } = await currentMentor();
  if (!user || !mentor) return { ok: false };

  if (op.kind === "score") {
    const at = { mentee_id: op.mentee_id, area: op.area, checkpoint: op.checkpoint };
    const { error } =
      op.value === null ? await client.from("scores").delete().match(at) : await client.from("scores").upsert({ ...at, value: op.value });
    return { ok: !error };
  }
  if (!Object.hasOwn(TABLES, op.table)) return { ok: false };
  const table = TABLES[op.table];

  if (op.kind === "add") {
    const owner = op.table === "mentees" ? { mentor_id: user.id } : { mentee_id: (op.row as { mentee_id: string }).mentee_id };
    const { error } = await client.from(table).insert({ id: op.row.id, ...owner, ...pick(op.table, op.row) });
    return { ok: !error };
  }
  if (op.kind === "update") {
    const { data, error } = await client.from(table).update(pick(op.table, op.patch)).eq("id", op.id).select("id");
    return { ok: !error && data.length === 1 };
  }
  if (op.kind === "remove") {
    const { data, error } = await client.from(table).delete().eq("id", op.id).select("id");
    return { ok: !error && data.length === 1 };
  }
  return { ok: false };
}

export async function requestLink(_: unknown, form: FormData): Promise<{ sent: boolean; error?: string }> {
  if (mentoringMode() !== "live") return { sent: false, error: "Sign-in isn't available yet." };
  const email = String(form.get("email") ?? "").trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return { sent: false, error: "Enter a full email address, like name@example.com." };
  const h = await headers();
  const host = h.get("host") ?? "";
  const origin = `${host.startsWith("localhost") ? "http" : "https"}://${host}`;
  const client = await db();
  const { error } = await client.auth.signInWithOtp({
    email,
    // Invite only: an unknown address never creates an account.
    options: { shouldCreateUser: false, emailRedirectTo: `${origin}/mentoring/auth/callback` },
  });
  if (error?.status === 429) return { sent: false, error: "Too many links requested. Wait a minute and try again." };
  // Same answer whether or not the address is on the list.
  return { sent: true };
}

export async function signOut() {
  if (mentoringMode() === "live") await (await db()).auth.signOut();
  redirect("/mentoring/login");
}
