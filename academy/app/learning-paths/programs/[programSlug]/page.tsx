import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { programs, programList } from "@/lib/content/programs";
import CourseProgress from "@/components/progress/CourseProgress";
import { monogram } from "@/components/Monogram";
import { EnglishOnlyNote, T } from "@/lib/i18n";
import { mailto } from "@/lib/site";

export function generateStaticParams() {
  return programList.map((p) => ({ programSlug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ programSlug: string }> }): Promise<Metadata> {
  const { programSlug } = await params;
  const p = programs[programSlug];
  return p ? { title: p.title, description: p.description } : {};
}

function hours(min: number) {
  const h = Math.round(min / 60);
  return h < 1 ? `${min} min` : `${h} h`;
}

export default async function ProgramPage({ params }: { params: Promise<{ programSlug: string }> }) {
  const { programSlug } = await params;
  const program = programs[programSlug];
  if (!program) return notFound();

  const written = program.modules.filter((m) => m.lessons.length > 0);
  const totalLessons = written.reduce((n, m) => n + m.lessons.length, 0);
  const totalMinutes = written.reduce((n, m) => n + m.estimatedMinutes, 0);
  const comingSoon = written.length === 0;
  const code = program.code ?? monogram(program.title);

  return (
    <div>
      {/* Header band */}
      <section className="bg-obsidian text-white">
        <div className="container-x pb-12 pt-8">
          <nav aria-label="Breadcrumb" className="text-sm text-stone-400">
            <Link href="/" className="hover:text-white">
              <T en="Academy" es="Academia" />
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-stone-200">
              <T en={program.shortTitle} es={program.esShortTitle} />
            </span>
          </nav>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brass-200 to-brass-500 text-[15px] font-extrabold tracking-wide text-obsidian">
              {code}
            </span>
            <div className="min-w-0 max-w-3xl">
              <h1 className="font-cinzel text-3xl font-bold leading-tight tracking-[0.02em] sm:text-5xl">
                <T en={program.title} es={program.esTitle} />
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-stone-300">
                <T en={program.description} es={program.esDescription} />
              </p>
              {!comingSoon ? (
                <p className="mt-5 text-[15px] text-stone-400">
                  <T
                    en={`${written.length} ${written.length === 1 ? "module" : "modules"}, ${totalLessons} lessons, about ${hours(totalMinutes)}. Free, at your own pace.`}
                    es={`${written.length} ${written.length === 1 ? "módulo" : "módulos"}, ${totalLessons} lecciones, unas ${hours(totalMinutes)}. Gratis, a tu ritmo.`}
                  />
                </p>
              ) : (
                <p className="mt-5 inline-flex rounded-full border border-brass-300/40 bg-brass-300/10 px-3.5 py-1.5 text-sm font-semibold text-brass-200">
                  <T en="Being written. Lessons open module by module." es="En preparación. Las lecciones se abren módulo por módulo." />
                </p>
              )}
            </div>
          </div>

          {!comingSoon && (
            <div className="mt-10 max-w-xl">
              <CourseProgress courseId={`programs/${program.slug}`} total={totalLessons} dark />
            </div>
          )}
        </div>
      </section>

      <div className="container-x pt-12">
        <EnglishOnlyNote className="mb-8" />

        {/* Overview + outcomes */}
        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold text-ink">
              <T en="About this course" es="Sobre este curso" />
            </h2>
            <p className="mt-3 max-w-[68ch] text-[17px] leading-8 text-ink-soft">{program.overview}</p>

            <h3 className="mt-8 text-lg font-bold text-ink">
              <T en="When you finish, you can" es="Al terminar, podrás" />
            </h3>
            <ul className="mt-3 grid gap-2.5">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-ink-soft">
                  <span aria-hidden="true" className="mt-[9px] h-1.5 w-3 shrink-0 bg-brass-400" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="grid content-start gap-5">
            <div className="surface p-6">
              <h3 className="font-bold text-ink">
                <T en="Jobs this points toward" es="Trabajos a los que apunta" />
              </h3>
              <ul className="mt-3 grid gap-2 text-[15px] text-ink-soft">
                {program.careerRoles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            {program.relatedCertifications && (
              <div className="surface p-6">
                <h3 className="font-bold text-ink">
                  <T en="Related credentials" es="Credenciales relacionadas" />
                </h3>
                <ul className="mt-3 grid gap-4 text-sm">
                  {program.relatedCertifications.map((c) => (
                    <li key={c.name}>
                      <p className="font-semibold text-ink">{c.name}</p>
                      <p className="text-ink-soft">{c.body}</p>
                      {c.note && <p className="mt-1 text-xs leading-5 text-ink-muted">{c.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* What this coursework is: deliberately prominent */}
        <div className="mt-10 rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-6">
          <h2 className="font-bold text-ink">
            <T en="What this coursework is, and is not" es="Qué es este curso, y qué no es" />
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{program.credentialNote}</p>
        </div>

        {/* Modules */}
        <section className="mt-14" aria-labelledby="modules-heading">
          <h2 id="modules-heading" className="text-2xl font-bold text-ink">
            <T en="Modules" es="Módulos" />
          </h2>
          <p className="mt-1 text-ink-muted">
            <T en="Work through them in order. Each one builds on the last." es="Avanza en orden. Cada módulo se apoya en el anterior." />
          </p>

          <ol className="mt-6 overflow-hidden rounded-2xl border border-ink-line bg-white">
            {program.modules.map((m) => {
              const open = m.lessons.length > 0;
              const row = (
                <div className={`flex gap-4 p-5 sm:gap-6 sm:p-6 ${open ? "" : "opacity-60"}`}>
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg text-sm font-extrabold ${
                      open ? "bg-obsidian text-brass-300" : "bg-ink-canvas text-ink-muted"
                    }`}
                    aria-hidden="true"
                  >
                    {m.moduleNumber}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-bold text-ink">
                        <T en={m.title} es={m.esTitle} />
                      </h3>
                      <span className="text-sm text-ink-muted">
                        {open ? (
                          <T
                            en={`${m.lessons.length} ${m.lessons.length === 1 ? "lesson" : "lessons"} · ${hours(m.estimatedMinutes)}`}
                            es={`${m.lessons.length} ${m.lessons.length === 1 ? "lección" : "lecciones"} · ${hours(m.estimatedMinutes)}`}
                          />
                        ) : (
                          <T en="Coming soon" es="Próximamente" />
                        )}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[70ch] text-[15px] leading-relaxed text-ink-soft">
                      <T en={m.description} es={m.esDescription} />
                    </p>
                  </div>
                </div>
              );
              return (
                <li key={m.moduleSlug} className="border-b border-ink-line last:border-b-0">
                  {open ? (
                    <Link
                      href={`/learning-paths/programs/${program.slug}/${m.moduleSlug}`}
                      className="block transition-colors hover:bg-brass-50"
                    >
                      {row}
                    </Link>
                  ) : (
                    row
                  )}
                </li>
              );
            })}
          </ol>

          {comingSoon && (
            <a href={mailto(`${program.title} updates`)} className="btn-primary mt-8 inline-block">
              <T en="Tell me when it opens" es="Avísame cuando abra" />
            </a>
          )}
        </section>
      </div>
    </div>
  );
}
