// Run: npx tsx supabase/tests/access.test.mts
import assert from "node:assert";
import { changeAccess, type Deps } from "../functions/mentee-access/access.ts";
const make = (o: { caller?: string | null; email?: string | null; user_id?: string | null; existing?: string; link?: string } = {}) => {
  const log: string[] = [];
  const d: Deps = {
    callerId: async () => (o.caller === undefined ? "mentorA" : o.caller),
    ownMentee: async (id, by) => (id === "m1" && by === "mentorA" ? { id, email: o.email === undefined ? " Dev@X.org " : o.email, user_id: o.user_id ?? null } : null),
    loginForEmail: async () => o.existing ?? null,
    createLogin: async (e) => (log.push(`create ${e}`), "new"),
    link: async (_m, u) => (log.push(`link ${u}`), o.link ?? "ok"),
    deleteLogin: async (u) => (log.push(`delete ${u}`), true),
  };
  return { d, log };
};
const go = async (o: Parameters<typeof make>[0], input: object) => { const { d, log } = make(o); return [await changeAccess(d, input), log] as const; };
const on = { mentee_id: "m1", on: true }, off = { mentee_id: "m1", on: false };
assert.deepEqual(await go({}, on), [{ ok: true }, ["create dev@x.org", "link new"]]);
assert.deepEqual(await go({ caller: null }, on), [{ ok: false, error: "signin" }, []]);
assert.deepEqual(await go({ caller: "mentorB" }, on), [{ ok: false, error: "not_found" }, []]);
assert.deepEqual(await go({ caller: "mentorB", user_id: "u" }, off), [{ ok: false, error: "not_found" }, []]);
assert.deepEqual(await go({ email: null }, on), [{ ok: false, error: "no_email" }, []]);
assert.deepEqual(await go({ existing: "boss", link: "is_mentor" }, on), [{ ok: false, error: "is_mentor" }, ["link boss"]]); // never deletes an existing login
assert.deepEqual(await go({ link: "taken" }, on), [{ ok: false, error: "taken" }, ["create dev@x.org", "link new", "delete new"]]);
assert.deepEqual(await go({ user_id: "u" }, on), [{ ok: true }, []]);
assert.deepEqual(await go({ user_id: "u" }, off), [{ ok: true }, ["delete u"]]);
assert.deepEqual(await go({}, {}), [{ ok: false, error: "not_found" }, []]);
console.log("access ok");
