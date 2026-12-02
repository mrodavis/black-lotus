import Link from "next/link";
import { Lesson } from "@/types/lesson";
import { ReactNode } from "react";
import ModuleLessonProgress from "@/components/progress/ModuleLessonProgress";
import { EnglishOnlyNote, T } from "@/lib/i18n";

interface ModuleIndexTemplateProps {
  /** Progress id for this course; omit to hide the progress strip. */
  courseId?: string;
  courseSlug: string;
  courseTitle: string;
  esCourseTitle?: string;
  moduleNumber: number;
  /** URL segment for this module. Older courses use "module-N". */
  moduleSlug?: string;
  title: string;
  esTitle?: string;
  /** Kept for older callers; no longer shown. */
  emoji?: string;
  description: string;
  esDescription?: string;
  lessons: Lesson[];
  level: string;
  estimatedMinutes: number;
  basePath?: string;
  breadcrumbRootLabel?: string;
  breadcrumbRootHref?: string;

  prevModuleHref?: string;
  prevModuleLabel?: string;
  nextModuleHref?: string;
  nextModuleLabel?: string;
  introContent?: ReactNode;
}

export default function ModuleIndexTemplate({
  courseId,
  courseSlug,
  courseTitle,
  esCourseTitle,
  moduleNumber,
  moduleSlug,
  title,
  esTitle,
  description,
  esDescription,
  lessons,
  estimatedMinutes,
  basePath = "ms-office",
  prevModuleHref,
  prevModuleLabel,
  nextModuleHref,
  nextModuleLabel,
  introContent,
}: ModuleIndexTemplateProps) {
  const segment = moduleSlug ?? `module-${moduleNumber}`;
  const courseHref = `/learning-paths/${basePath}/${courseSlug}`;

  return (
    <div className="container-x max-w-[1000px] py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-muted">
        <Link href="/" className="hover:text-ink">
          <T en="Academy" es="Academia" />
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href={courseHref} className="hover:text-ink">
          <T en={courseTitle} es={esCourseTitle} />
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="font-medium text-ink">
          <T en={`Module ${moduleNumber}`} es={`Módulo ${moduleNumber}`} />
        </span>
      </nav>

      {/* Header */}
      <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-obsidian text-lg font-extrabold text-brass-300" aria-hidden="true">
          {moduleNumber}
        </span>
        <div className="min-w-0">
          <h1 className="text-3xl font-bold leading-tight text-ink sm:text-[2.6rem]">
            <T en={title} es={esTitle} />
          </h1>
          <p className="mt-3 max-w-[65ch] text-lg leading-relaxed text-ink-soft">
            <T en={description} es={esDescription} />
          </p>
          <p className="mt-3 text-[15px] text-ink-muted">
            <T
              en={`${lessons.length} ${lessons.length === 1 ? "lesson" : "lessons"}, about ${estimatedMinutes} minutes`}
              es={`${lessons.length} ${lessons.length === 1 ? "lección" : "lecciones"}, unos ${estimatedMinutes} minutos`}
            />
          </p>
        </div>
      </header>

      <EnglishOnlyNote className="mt-8" />

      {introContent && <div className="mt-10">{introContent}</div>}

      {/* Lessons */}
      <section className="mt-12" aria-labelledby="lessons-heading">
        <h2 id="lessons-heading" className="text-2xl font-bold text-ink">
          <T en="Lessons" es="Lecciones" />
        </h2>
        <p className="mt-1 text-ink-muted">
          <T en="Take them in order. Each ends with a short challenge." es="Tómalas en orden. Cada una termina con un reto corto." />
        </p>

        {courseId && (
          <div className="mt-5">
            <ModuleLessonProgress
              courseId={courseId}
              lessonIds={lessons.map((l) => `${segment}::${l.slug}`)}
              titles={lessons.map((l) => l.title)}
            />
          </div>
        )}

        <ol className="mt-5 overflow-hidden rounded-2xl border border-ink-line bg-white">
          {lessons.map((lesson, index) => (
            <li key={lesson.slug} className="border-b border-ink-line last:border-b-0">
              <Link
                href={`${courseHref}/${segment}/${lesson.slug}`}
                className="flex gap-4 p-5 transition-colors hover:bg-brass-50 sm:gap-6 sm:p-6"
              >
                <span className="w-6 shrink-0 pt-0.5 text-lg font-extrabold tabular-nums text-brass-700">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-bold text-ink">{lesson.title}</h3>
                    {lesson.duration && <span className="text-sm text-ink-muted">{lesson.duration}</span>}
                  </div>
                  <p className="mt-1 max-w-[70ch] text-[15px] leading-relaxed text-ink-soft">{lesson.description}</p>
                  {lesson.practiceFiles && lesson.practiceFiles.length > 0 && (
                    <p className="mt-2 text-xs font-semibold text-green-700">
                      <T en="Practice file included" es="Incluye archivo de práctica" />
                    </p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Navigation */}
      <div className="mt-12 flex items-center justify-between gap-4 border-t border-ink-line pt-8">
        {prevModuleHref ? (
          <Link href={prevModuleHref} className="font-medium text-ink-muted transition-colors hover:text-ink">
            ← {prevModuleLabel}
          </Link>
        ) : (
          <Link href={courseHref} className="font-medium text-ink-muted transition-colors hover:text-ink">
            ← <T en={courseTitle} es={esCourseTitle} />
          </Link>
        )}
        {nextModuleHref ? (
          <Link href={nextModuleHref} className="text-right font-semibold text-brass-700 transition-colors hover:text-brass-900">
            {nextModuleLabel} →
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
