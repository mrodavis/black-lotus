/**
 * Where lesson progress lives.
 *
 * Everyone: the learner's own browser, never transmitted.
 * A signed-in mentee: their account, with a copy kept here so pages load at
 * once. The two are separate lists, so on a shared computer one person's
 * lessons are never credited to another. A mentee moves browser lessons into
 * their account only by choosing to.
 */
export type ProgressMap = Record<string, string[]>;
interface Account { id: string; map: ProgressMap }

const BROWSER_KEY = "bla:course-progress:v1";
const ACCOUNT_KEY = "bla:account-progress:v1";
const API = "/mentoring/progress";
export const CHANGE_EVENT = "bla:course-progress";

/** Guard against a malformed or hand-edited store. */
function clean(value: unknown): ProgressMap {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: ProgressMap = {};
  for (const [course, lessons] of Object.entries(value))
    if (Array.isArray(lessons)) out[course] = lessons.filter((l): l is string => typeof l === "string");
  return out;
}
function load(key: string): unknown {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "null");
  } catch {
    return null; // Private browsing or blocked site data: no progress.
  }
}
function save(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Progress is a convenience, not a requirement.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export const readBrowser = () => clean(load(BROWSER_KEY));
export const writeBrowser = (map: ProgressMap) => save(BROWSER_KEY, map);
export function readAccount(): Account | null {
  const a = load(ACCOUNT_KEY) as Account | null;
  return a && typeof a === "object" && typeof a.id === "string" ? { id: a.id, map: clean(a.map) } : null;
}
export const writeAccount = (a: Account | null) => save(ACCOUNT_KEY, a);
/** What the page should show. */
export const readProgress = () => readAccount()?.map ?? readBrowser();

export function withLesson(map: ProgressMap, course: string, lesson: string, done: boolean): ProgressMap {
  const rest = (map[course] ?? []).filter((l) => l !== lesson);
  return { ...map, [course]: done ? [...rest, lesson] : rest };
}

export type SaveResult = "ok" | "failed" | "signedout";
let edits = 0;

export async function sendLessons(id: string, lessons: [course: string, lesson: string][], done: boolean): Promise<SaveResult> {
  edits++;
  try {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, lessons, done }) });
    return r.ok ? "ok" : r.status === 401 ? "signedout" : "failed";
  } catch {
    return "failed";
  } finally {
    edits++;
  }
}

let queue: Promise<unknown> = Promise.resolve();
/** Mark one lesson. In an account it shows at once and is put back if it doesn't save. */
export function markLesson(course: string, lesson: string, done: boolean): Promise<SaveResult> {
  const account = readAccount();
  if (!account) {
    writeBrowser(withLesson(readBrowser(), course, lesson, done));
    return Promise.resolve("ok");
  }
  writeAccount({ id: account.id, map: withLesson(account.map, course, lesson, done) });
  // One at a time, so a quick mark and unmark land in order.
  const result = queue.then(async () => {
    const r = await sendLessons(account.id, [[course, lesson]], done);
    const now = readAccount();
    if (r === "signedout") writeAccount(null);
    else if (r === "failed" && now?.id === account.id) writeAccount({ id: now.id, map: withLesson(now.map, course, lesson, !done) });
    return r;
  });
  queue = result;
  return result;
}

let checked = false;
/** Once per page load, pick up lessons marked on the mentee's other devices. */
export async function refreshAccount(again = false) {
  if ((checked && !again) || !readAccount()) return;
  checked = true;
  const before = edits;
  try {
    const r = await fetch(API, { cache: "no-store" });
    if (r.status === 401) return writeAccount(null);
    if (!r.ok) return;
    const { id, map } = await r.json();
    if (edits === before) writeAccount({ id, map: clean(map) });
  } catch {
    // Offline: keep showing the copy we have.
  }
}
