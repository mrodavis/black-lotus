import "server-only";
import { courseRegistry, lessonCount } from "@/lib/progress/registry";
import { addDays } from "./logic";
import { sampleSnapshot } from "./sample";
import type { CourseStat, Snapshot } from "./types";

export interface CourseRow { mentee_id: string; course_id: string; lesson_ids: string[]; last_at: string }

/** Matches saved lessons to the course list here on the server, so course content stays out of the mentoring pages. */
export function courseStats(rows: CourseRow[]): CourseStat[] {
  return rows.flatMap((r) => {
    const course = courseRegistry.find((c) => c.id === r.course_id);
    if (!course) return [];
    const lessons = course.modules.flatMap((m) => m.lessons);
    const done = lessons.filter((l) => r.lesson_ids.includes(l.id));
    if (!done.length) return [];
    const next = lessons.find((l) => !r.lesson_ids.includes(l.id));
    return [{
      mentee_id: r.mentee_id, course_id: course.id, title: course.title, href: course.href, total: lessonCount(course),
      lesson_ids: done.map((l) => l.id), last_at: r.last_at, next: next ? { title: next.title, href: next.href } : null,
    }];
  }).sort((a, b) => b.last_at.localeCompare(a.last_at));
}

/** The invented people, with a little course progress. */
export function demoSnapshot(today: string): Snapshot {
  const s = sampleSnapshot(today);
  const row = (person: number, course: number, count: number, on: number): CourseRow => ({
    mentee_id: s.mentees[person].id, course_id: courseRegistry[course].id, last_at: `${addDays(today, on)}T15:00:00Z`,
    lesson_ids: courseRegistry[course].modules.flatMap((m) => m.lessons).slice(0, count).map((l) => l.id),
  });
  return { ...s, courses: courseStats([row(0, 0, 5, -1), row(0, 1, 2, -12), row(0, courseRegistry.findIndex((c) => c.id === "paper-trading"), 3, -2), row(4, 0, 9999, -20), row(3, 1, 1, -4)]) };
}
