/** Turns a mentee's sign-in on or off. Kept apart from the web wiring so it can be tested. */
export interface Deps {
  callerId(): Promise<string | null>;
  /** The record only if this caller mentors it. */
  ownMentee(id: string, mentorId: string): Promise<{ id: string; email: string | null; user_id: string | null } | null>;
  loginForEmail(email: string): Promise<string | null>;
  createLogin(email: string): Promise<string | null>;
  link(menteeId: string, userId: string): Promise<string>;
  deleteLogin(userId: string): Promise<boolean>;
}
export type Result = { ok: true } | { ok: false; error: "signin" | "not_found" | "no_email" | "is_mentor" | "taken" | "failed" };

export async function changeAccess(d: Deps, input: { mentee_id?: unknown; on?: unknown }): Promise<Result> {
  const caller = await d.callerId();
  if (!caller) return { ok: false, error: "signin" };
  if (typeof input.mentee_id !== "string" || typeof input.on !== "boolean") return { ok: false, error: "not_found" };
  const m = await d.ownMentee(input.mentee_id, caller);
  if (!m) return { ok: false, error: "not_found" };

  if (!input.on) return !m.user_id || (await d.deleteLogin(m.user_id)) ? { ok: true } : { ok: false, error: "failed" };
  if (m.user_id) return { ok: true };
  const email = m.email?.trim().toLowerCase();
  if (!email) return { ok: false, error: "no_email" };

  const existing = await d.loginForEmail(email);
  const login = existing ?? (await d.createLogin(email));
  if (!login) return { ok: false, error: "failed" };
  const linked = await d.link(m.id, login);
  if (linked === "ok") return { ok: true };
  if (!existing) await d.deleteLogin(login);
  return { ok: false, error: linked === "is_mentor" || linked === "taken" ? linked : "failed" };
}
