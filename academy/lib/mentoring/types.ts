export const AREAS = ["Career", "Skills", "Money", "Confidence", "Network"] as const;
export type Area = (typeof AREAS)[number];
export type Checkpoint = "baseline" | "day90" | "final";
export type MenteeStatus = "intake" | "active" | "paused" | "completed";
export type SessionStatus = "scheduled" | "attended" | "missed" | "rescheduled";

/** Dates are plain YYYY-MM-DD strings; field names match the database columns. */
export interface Mentee {
  id: string;
  full_name: string;
  email: string | null;
  focus: string;
  status: MenteeStatus;
  start_date: string;
  cadence_days: number;
  agreement_signed_on: string | null;
  final_review_done: boolean;
  next_plan_written: boolean;
  /** Set when this person can sign in to their own page. */
  user_id: string | null;
  /** The mentee's own choice about reminder emails. */
  reminders_on: boolean;
}
export interface MentorSettings {
  full_name: string;
  reminders_on: boolean;
  email_problem_at: string | null;
}
export interface Goal {
  id: string;
  mentee_id: string;
  title: string;
  is_major: boolean;
  deadline: string | null;
  score: number | null;
  proof: string;
}
export interface Session {
  id: string;
  mentee_id: string;
  session_date: string;
  /** New York time, HH:MM or HH:MM:SS. */
  session_time: string | null;
  status: SessionStatus;
  topic: string;
  action: string;
  action_due: string | null;
  action_done: boolean;
}
export interface Score {
  mentee_id: string;
  area: Area;
  checkpoint: Checkpoint;
  value: number;
}
export interface Note {
  id: string;
  mentee_id: string;
  body: string;
  created_at: string;
}
export interface Checkin {
  id: string;
  mentee_id: string;
  went_well: string;
  stuck_on: string;
  created_at: string;
  seen_at: string | null;
}
/** One Academy course a mentee has started. Built on the server from their saved lessons. */
export interface CourseStat {
  mentee_id: string;
  course_id: string;
  title: string;
  href: string;
  total: number;
  lesson_ids: string[];
  last_at: string;
  next: { title: string; href: string } | null;
}
export interface Snapshot {
  mentees: Mentee[];
  goals: Goal[];
  sessions: Session[];
  scores: Score[];
  notes: Note[];
  checkins: Checkin[];
  courses: CourseStat[];
}

/** Every change the dashboard can make. The screen and the server read the same list. */
export type Op =
  | { kind: "add"; table: "mentees"; row: Mentee }
  | { kind: "add"; table: "goals"; row: Goal }
  | { kind: "add"; table: "sessions"; row: Session }
  | { kind: "add"; table: "notes"; row: Note }
  | { kind: "update"; table: "mentees"; id: string; patch: Partial<Omit<Mentee, "id">> }
  | { kind: "update"; table: "goals"; id: string; patch: Partial<Omit<Goal, "id" | "mentee_id">> }
  | { kind: "update"; table: "sessions"; id: string; patch: Partial<Omit<Session, "id" | "mentee_id">> }
  | { kind: "update"; table: "checkins"; id: string; patch: { seen_at: string } }
  | { kind: "remove"; table: "mentees" | "goals" | "sessions" | "notes"; id: string }
  | { kind: "score"; mentee_id: string; area: Area; checkpoint: Checkpoint; value: number | null };
