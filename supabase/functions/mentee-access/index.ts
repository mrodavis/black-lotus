import { createClient } from "npm:@supabase/supabase-js@2";
import { changeAccess } from "./access.ts";

const url = Deno.env.get("SUPABASE_URL")!;
const options = { auth: { persistSession: false, autoRefreshToken: false } };

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  const authorization = req.headers.get("Authorization") ?? "";
  // The caller's own client: database rules decide what it can see.
  const caller = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { ...options, global: { headers: { Authorization: authorization } } });
  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, options);
  const input = await req.json().catch(() => ({}));

  const result = await changeAccess({
    callerId: async () => (await caller.auth.getUser(authorization.replace(/^Bearer /i, ""))).data.user?.id ?? null,
    ownMentee: async (id, mentorId) =>
      (await caller.from("mentees").select("id,email,user_id").eq("id", id).eq("mentor_id", mentorId).maybeSingle()).data,
    loginForEmail: async (p_email) => {
      const { data, error } = await admin.rpc("login_id_for_email", { p_email });
      if (error) throw error;
      return data;
    },
    createLogin: async (email) => (await admin.auth.admin.createUser({ email, email_confirm: true })).data.user?.id ?? null,
    link: async (p_mentee, p_user) => (await admin.rpc("link_mentee_login", { p_mentee, p_user })).data ?? "failed",
    deleteLogin: async (id) => !(await admin.auth.admin.deleteUser(id)).error,
  }, input ?? {}).catch(() => ({ ok: false as const, error: "failed" as const }));

  return Response.json(result);
});
