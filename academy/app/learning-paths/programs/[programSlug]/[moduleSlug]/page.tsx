import { notFound } from "next/navigation";
import ModuleIndexTemplate from "@/components/ModuleIndexTemplate";
import { programs, programList } from "@/lib/content/programs";
import { T } from "@/lib/i18n";

export function generateStaticParams() {
  return programList.flatMap((p) =>
    p.modules
      .filter((m) => m.lessons.length > 0)
      .map((m) => ({ programSlug: p.slug, moduleSlug: m.moduleSlug }))
  );
}

export default async function ProgramModulePage({
  params,
}: {
  params: Promise<{ programSlug: string; moduleSlug: string }>;
}) {
  const { programSlug, moduleSlug } = await params;
  const program = programs[programSlug];
  if (!program) return notFound();

  const index = program.modules.findIndex((m) => m.moduleSlug === moduleSlug);
  if (index === -1 || program.modules[index].lessons.length === 0) return notFound();

  const module = program.modules[index];
  const prev = index > 0 ? program.modules[index - 1] : undefined;
  // A module still being written has no page, so don't link to it.
  const after = program.modules[index + 1];
  const next = after && after.lessons.length > 0 ? after : undefined;
  const base = `/learning-paths/programs/${program.slug}`;

  return (
    <ModuleIndexTemplate
      courseId={`programs/${program.slug}`}
      courseSlug={program.slug}
      courseTitle={program.shortTitle}
      esCourseTitle={program.esShortTitle}
      basePath="programs"
      moduleNumber={module.moduleNumber}
      moduleSlug={module.moduleSlug}
      title={module.title}
      esTitle={module.esTitle}
      description={module.description}
      esDescription={module.esDescription}
      lessons={module.lessons}
      level={module.level}
      estimatedMinutes={module.estimatedMinutes}
      prevModuleHref={prev ? `${base}/${prev.moduleSlug}` : undefined}
      prevModuleLabel={prev ? `${prev.moduleNumber}. ${prev.title}` : undefined}
      nextModuleHref={next ? `${base}/${next.moduleSlug}` : undefined}
      nextModuleLabel={next ? `${next.moduleNumber}. ${next.title}` : undefined}
      introContent={
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface p-6">
            <h2 className="text-lg font-bold text-ink">
              <T en="What you'll learn" es="Lo que aprenderás" />
            </h2>
            <ul className="mt-3 grid gap-2 text-ink-soft">
              {module.whatYoullLearn.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[9px] h-1.5 w-3 shrink-0 bg-brass-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h2 className="text-lg font-bold text-ink">
              <T en="On the job" es="En el trabajo" />
            </h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{module.scenario}</p>
          </div>
        </div>
      }
    />
  );
}
