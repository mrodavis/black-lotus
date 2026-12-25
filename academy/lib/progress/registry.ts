import { officeApps } from "@/lib/content/ms-office";
import { techFoundationsModules } from "@/lib/content/office-assistant/tech-foundations";
import { officeAppsModules } from "@/lib/content/office-assistant/office-apps";
import { modernOfficeModules } from "@/lib/content/office-assistant/modern-office";
import { introDatabaseModules } from "@/lib/content/office-assistant/intro-database";
import { programList } from "@/lib/content/programs";
import { googleWorkspaceModules } from "@/lib/content/google-workspace/modules";
import { allCourses } from "@/lib/content/catalog";
import { ADVANCED, BASICS, PAPER_TRADING_LAB_URL } from "@/lib/paper-trading";

/**
 * Every lesson-based course in the portal, in one place.
 *
 * Built from the existing course data rather than duplicating it, so a course
 * that gains a module appears here automatically. This is what lets a single
 * page show progress across the whole portal.
 *
 * ENG0300 and ENGL0150 are deliberately absent: they use their own content
 * models and their own progress stores, and folding them in would mean either
 * flattening their structure or special-casing them here. They are surfaced
 * separately on the progress page.
 */

export interface RegistryLesson {
  /** `${moduleSlug}::${lessonSlug}` — matches what the lesson page stores. */
  id: string;
  slug: string;
  title: string;
  href: string;
}

export interface RegistryModule {
  slug: string;
  number: number;
  title: string;
  href: string;
  lessons: RegistryLesson[];
}

export interface RegistryCourse {
  /** Matches the `courseId` the lesson page writes progress under. */
  id: string;
  title: string;
  /** The course landing page. */
  href: string;
  /** Which section of the portal this belongs to. */
  group: "Trade Tracks" | "Foundations" | "Technical Programs" | "Microsoft Office" | "Office Administrative Professional";
  modules: RegistryModule[];
}

type RawModule = {
  moduleNumber: number;
  moduleSlug: string;
  title: string;
  lessons: { slug: string; title: string }[];
};

function build(
  id: string,
  title: string,
  href: string,
  group: RegistryCourse["group"],
  modules: RawModule[],
  lessonHref: (moduleSlug: string, lessonSlug: string) => string
): RegistryCourse {
  return {
    id,
    title,
    href,
    group,
    modules: modules.map((m) => ({
      slug: m.moduleSlug,
      number: m.moduleNumber,
      title: m.title,
      href: `${href}/${m.moduleSlug}`,
      lessons: m.lessons.map((l) => ({
        id: `${m.moduleSlug}::${l.slug}`,
        slug: l.slug,
        title: l.title,
        href: lessonHref(m.moduleSlug, l.slug),
      })),
    })),
  };
}

const msOffice = (["word", "excel", "powerpoint", "access"] as const).map((app) =>
  build(
    `ms-office/${app}`,
    { word: "Microsoft Word", excel: "Microsoft Excel", powerpoint: "Microsoft PowerPoint", access: "Microsoft Access" }[app],
    `/learning-paths/ms-office/${app}`,
    "Microsoft Office",
    officeApps[app] as unknown as RawModule[],
    (m, l) => `/learning-paths/ms-office/${app}/${m}/${l}`
  )
);

const oap = [
  build("oap/tech-foundations", "Technology for the Workplace", "/learning-paths/office-assistant/tech-foundations", "Office Administrative Professional", techFoundationsModules as unknown as RawModule[], (m, l) => `/learning-paths/office-assistant/tech-foundations/${m}/${l}`),
  build("oap/office-apps", "Office Productivity Applications", "/learning-paths/office-assistant/office-apps", "Office Administrative Professional", officeAppsModules as unknown as RawModule[], (m, l) => `/learning-paths/office-assistant/office-apps/${m}/${l}`),
  build("oap/modern-office", "Cloud Technology with AI", "/learning-paths/office-assistant/modern-office", "Office Administrative Professional", modernOfficeModules as unknown as RawModule[], (m, l) => `/learning-paths/office-assistant/modern-office/${m}/${l}`),
  build("oap/intro-database", "Database Management", "/learning-paths/office-assistant/intro-database", "Office Administrative Professional", introDatabaseModules as unknown as RawModule[], (m, l) => `/learning-paths/office-assistant/intro-database/${m}/${l}`),
];

const googleWorkspace = build(
  "google-workspace",
  "Google Workspace",
  "/learning-paths/google-workspace",
  "Foundations",
  googleWorkspaceModules as unknown as RawModule[],
  (m, l) => `/learning-paths/google-workspace/${m}/${l}`
);

const programCourses = [
  ...programList.map((p) =>
    build(
      `programs/${p.slug}`,
      p.shortTitle,
      `/learning-paths/programs/${p.slug}`,
      p.group,
      p.modules as unknown as RawModule[],
      (m, l) => `/learning-paths/programs/${p.slug}/${m}/${l}`
    )
  ),
];

/** Lessons here are finished inside the lab, which records them itself. */
const paperTrading: RegistryCourse = {
  id: "paper-trading",
  title: "Paper Trading Lab",
  href: "/paper-trading",
  group: "Foundations",
  modules: ([["basics", "The basics", BASICS], ["advanced", "Shorting and options", ADVANCED]] as const).map(([slug, title, lessons], i) => ({
    slug,
    number: i + 1,
    title,
    href: "/paper-trading",
    lessons: lessons.map((l) => ({ id: `${slug}::${l.id}`, slug: l.id, title: l.t.en, href: `${PAPER_TRADING_LAB_URL}#learn-${l.id}` })),
  })),
};

/**
 * Only courses that are open in the catalog count toward progress. Microsoft
 * Office and OAP stay out until their trades rewrite is finished, and trade
 * tracks with no written lessons have nothing to track yet.
 */
const openHrefs = new Set(allCourses.filter((c) => c.status === "open").map((c) => c.href));
const isOpen = (c: RegistryCourse) =>
  openHrefs.has(c.href) || [...openHrefs].some((h) => c.href.startsWith(h + "/"));

export const courseRegistry: RegistryCourse[] = [...programCourses, googleWorkspace, ...msOffice, ...oap, paperTrading].filter(
  (c) => isOpen(c) && c.modules.some((m) => m.lessons.length > 0)
);

export function getCourse(id: string) {
  return courseRegistry.find((c) => c.id === id);
}

export function lessonCount(course: RegistryCourse) {
  return course.modules.reduce((n, m) => n + m.lessons.length, 0);
}

export const registryGroups = [
  "Trade Tracks",
  "Foundations",
  "Microsoft Office",
  "Office Administrative Professional",
] as const;
