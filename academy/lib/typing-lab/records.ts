/**
 * Fictional customer work orders for the data-entry drill, and the rules used
 * to check what the student typed. Harborline Builders is a fictional
 * contractor. Names are common first and last names put together at random;
 * phone numbers use the fictional 555-01xx range; estimate and permit
 * numbers are made up.
 */
import { pick, rng } from "./rng";

export interface JobRecord {
  firstName: string;
  lastName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  jobType: string;
  estimateNo: string;
  permitNo: string;
  visitDate: string;
  arrival: string;
}

export type FieldName = keyof JobRecord;

export interface FieldDef {
  name: FieldName;
  label: string;
  kind: "text" | "select";
  options?: string[];
  placeholder?: string;
  /** Columns out of 6 at desktop width. */
  span: 2 | 3 | 4 | 6;
  /** How the check compares the entry with the source. */
  rule: "exact" | "date" | "phone" | "address" | "digits" | "id" | "time";
}

/** Job types, and whether the town requires a permit for them in this drill. */
const JOBS: { type: string; permit: boolean }[] = [
  { type: "Junk removal", permit: false },
  { type: "Drywall repair", permit: false },
  { type: "Interior demolition", permit: true },
  { type: "Deck build", permit: true },
  { type: "Basement framing", permit: true },
  { type: "Gutter repair", permit: false },
];
export const JOB_TYPES = JOBS.map((j) => j.type);

export const STATES = ["CT", "NJ", "NY", "PA"];

export const FIELDS: FieldDef[] = [
  { name: "firstName", label: "First name", kind: "text", span: 3, rule: "exact" },
  { name: "lastName", label: "Last name", kind: "text", span: 3, rule: "exact" },
  { name: "phone", label: "Phone", kind: "text", span: 3, placeholder: "(555) 555-5555", rule: "phone" },
  { name: "jobType", label: "Job type", kind: "select", options: JOB_TYPES, span: 3, rule: "exact" },
  { name: "street", label: "Job site address", kind: "text", span: 6, rule: "address" },
  { name: "city", label: "City", kind: "text", span: 2, rule: "exact" },
  { name: "state", label: "State", kind: "select", options: STATES, span: 2, rule: "exact" },
  { name: "zip", label: "ZIP code", kind: "text", span: 2, rule: "digits" },
  { name: "estimateNo", label: "Estimate #", kind: "text", span: 3, rule: "id" },
  { name: "permitNo", label: "Permit #", kind: "text", span: 3, rule: "id" },
  { name: "visitDate", label: "Start date", kind: "text", span: 3, placeholder: "MM/DD/YYYY", rule: "date" },
  { name: "arrival", label: "Crew arrival", kind: "text", span: 3, placeholder: "8:00 AM", rule: "time" },
];

const FIRST = ["Keisha", "Marcus", "Ana", "Darnell", "Priya", "Luis", "Grace", "Omar", "Fatima", "Kevin", "Rosa", "Andre", "Mei", "Jamal", "Sofia", "Tyrone", "Elena", "Samuel", "Aaliyah", "Victor", "Nadia", "Carlos", "Imani", "Dmitri", "Yesenia", "Wei", "Brianna", "Kwame", "Lucia", "Rahul"];
const LAST = ["Okafor-Bennett", "Thompson", "Rivera", "Nguyen", "Washington", "Patel", "Hernandez", "Kim", "Johnson", "Alvarez", "Chen", "Williams", "Mendez", "O'Brien", "Diallo", "Santiago", "Jackson", "Kowalski", "Ramirez", "Brown", "Haddad", "Lopez", "St. Louis", "Mbeki", "Castillo", "Greene", "Romero", "Park", "Dubois", "Singh"];
const STREETS = ["Merrick Rd", "Front St", "Grand Ave", "Sunrise Hwy", "Hempstead Tpke", "Main St", "Atlantic Ave", "Nassau Rd", "Linden Blvd", "Fulton St", "Jericho Tpke", "Oak St", "Prospect Ave", "Clinton St", "Park Ave"];
const PLACES: [string, string, string][] = [
  ["Hempstead", "NY", "11550"],
  ["Freeport", "NY", "11520"],
  ["Valley Stream", "NY", "11580"],
  ["Levittown", "NY", "11756"],
  ["Uniondale", "NY", "11553"],
  ["Brentwood", "NY", "11717"],
  ["Jamaica", "NY", "11432"],
  ["Brooklyn", "NY", "11212"],
  ["Bronx", "NY", "10467"],
  ["Yonkers", "NY", "10701"],
];
const TIMES = ["7:00 AM", "7:30 AM", "8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "11:00 AM", "12:30 PM", "1:00 PM", "2:00 PM"];

function pad(n: number, w = 2) {
  return String(n).padStart(w, "0");
}

/** A round of fictional work orders. The same seed always gives the same records. */
export function makeRecords(seed: number, count = 5): JobRecord[] {
  const r = rng(seed * 31 + 7);
  const out: JobRecord[] = [];
  const usedNames = new Set<string>();
  while (out.length < count) {
    const firstName = pick(r, FIRST);
    const lastName = pick(r, LAST);
    if (usedNames.has(firstName + lastName)) continue;
    usedNames.add(firstName + lastName);
    const month = 1 + Math.floor(r() * 12);
    const day = 1 + Math.floor(r() * 28);
    const [city, state, zip] = pick(r, PLACES);
    const job = pick(r, JOBS);
    const apt = r() < 0.25 ? `, Unit ${1 + Math.floor(r() * 6)}${pick(r, ["A", "B", "C", "R"])}` : "";
    out.push({
      firstName,
      lastName,
      phone: `(${pick(r, ["516", "631", "718", "347", "914"])}) 555-${pad(100 + Math.floor(r() * 100), 4)}`,
      street: `${10 + Math.floor(r() * 2980)} ${pick(r, STREETS)}${apt}`,
      city,
      state,
      zip,
      jobType: job.type,
      estimateNo: `HB-${Math.floor(10000 + r() * 89999)}`,
      permitNo: job.permit ? `BP26-${Math.floor(100000 + r() * 899999)}` : "",
      visitDate: `${pad(month)}/${pad(day)}/2027`,
      arrival: pick(r, TIMES),
    });
  }
  return out;
}

const squash = (s: string) => s.replace(/\s+/g, " ").trim();

function normDate(s: string): string | null {
  const m = squash(s).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  return `${pad(Number(m[1]))}/${pad(Number(m[2]))}/${m[3]}`;
}

function normTime(s: string): string | null {
  const m = squash(s)
    .toUpperCase()
    .replace(/\./g, "")
    .match(/^0?(\d{1,2}):(\d{2}) ?(AM|PM)$/);
  if (!m) return null;
  return `${Number(m[1])}:${m[2]} ${m[3]}`;
}

function normAddress(s: string): string {
  return squash(s.replace(/[.,]/g, " ")).toLowerCase();
}

export interface FieldCheck {
  ok: boolean;
  /** Short, gentle note when it is wrong (or a format tip when it is right). */
  note?: string;
}

/** Compares one entry with the source value. */
export function checkField(def: FieldDef, expected: string, typed: string): FieldCheck {
  const t = squash(typed);
  if (!expected) return t ? { ok: false, note: "The source leaves this blank." } : { ok: true };
  if (!t) return { ok: false, note: "This field is empty." };
  switch (def.rule) {
    case "exact":
      if (t === expected) return { ok: true };
      if (t.toLowerCase() === expected.toLowerCase()) return { ok: false, note: "Check the capital letters." };
      return { ok: false };
    case "date": {
      const n = normDate(t);
      if (!n) return { ok: false, note: "Use the MM/DD/YYYY format." };
      return n === expected ? (t === expected ? { ok: true } : { ok: true, note: `Matches. This office writes it ${expected}.` }) : { ok: false, note: "Check each digit of the date." };
    }
    case "phone": {
      const d = t.replace(/\D/g, "");
      return d === expected.replace(/\D/g, "") ? { ok: true } : { ok: false, note: d.length !== 10 ? "A phone number has 10 digits." : "Check each digit." };
    }
    case "address":
      return normAddress(t) === normAddress(expected) ? { ok: true } : { ok: false };
    case "digits":
      return t === expected ? { ok: true } : { ok: false, note: "Check each digit." };
    case "id":
      if (t === expected) return { ok: true };
      if (t.toUpperCase() === expected.toUpperCase()) return { ok: true, note: "Matches. Job numbers are usually entered in capital letters." };
      return { ok: false, note: "Compare it with the source one character at a time." };
    case "time": {
      const n = normTime(t);
      if (!n) return { ok: false, note: "Use a time like 10:30 AM." };
      return n === normTime(expected) ? { ok: true } : { ok: false };
    }
  }
}
