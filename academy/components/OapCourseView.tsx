import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import ModuleCard from "@/components/ModuleCard";
import Monogram from "@/components/Monogram";
import CourseProgress from "@/components/progress/CourseProgress";
import { T } from "@/lib/i18n";
import { oapCourse, type OapCourseKey } from "@/lib/content/office-assistant/pages";

const OAP = { en: "Office Administrative Professional", es: "Profesional administrativo de oficina" };

/** One Office Administrative Professional course page, built from the module data. */
export default function OapCourseView({ course, extra }: { course: OapCourseKey; extra?: React.ReactNode }) {
  const page = oapCourse(course);
  const modules = page.modules;
  const lessonCount = modules.reduce((n, m) => n + m.lessons.length, 0);
  const minutes = modules.reduce((n, m) => n + (m.estimatedMinutes ?? 0), 0);
  const hours = minutes > 0 ? Math.max(1, Math.round(minutes / 60)) : null;

  const stats = [
    { value: String(modules.length), label: <T en="Modules" es="Módulos" /> },
    { value: String(lessonCount), label: <T en="Lessons" es="Lecciones" /> },
    ...(hours ? [{ value: `${hours}+`, label: <T en="Hours" es="Horas" /> }] : []),
  ];

  return (
    <div className="container-x py-12 max-w-7xl">
      <nav className="mb-8 text-sm text-ink-muted">
        <Link href="/#foundations" className="hover:text-ink"><T en="Foundations" es="Fundamentos" /></Link>
        <span className="mx-2">/</span>
        <Link href="/learning-paths/office-assistant" className="hover:text-ink"><T en={OAP.en} es={OAP.es} /></Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink"><T en={page.name.en} es={page.name.es} /></span>
      </nav>

      <header className="mb-10 flex items-start gap-5">
        <Monogram text={page.monogram} tone={page.tone} size="lg" />
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            <T en={page.name.en} es={page.name.es} />
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">
            <T en={page.intro.en} es={page.intro.es} />
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            {stats.map((s, i) => (
              <li key={i}>
                <span className="font-semibold text-ink">{s.value}</span> {s.label}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mb-8">
        <CourseProgress courseId={`oap/${course}`} total={lessonCount} />
      </div>

      {extra}

      <SectionHeader
        title={<T en="Course modules" es="Módulos del curso" />}
        description={<T en="Work through the modules in order. Most lessons end with a Challenge Lab you can do in the browser." es="Sigue los módulos en orden. La mayoría de las lecciones terminan con un Challenge Lab que puedes hacer en el navegador." />}
      />

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <ModuleCard
            key={m.moduleSlug}
            num={m.moduleNumber}
            slug={m.moduleSlug}
            emoji={m.emoji}
            title={m.title}
            description={m.description}
            lessonCount={m.lessons.length}
            estimatedMinutes={m.estimatedMinutes}
            href={`/learning-paths/office-assistant/${course}/${m.moduleSlug}`}
          />
        ))}
      </div>

      <div className="rounded-[22px] border border-ink-line bg-white p-8">
        <h2 className="mb-4 text-2xl font-bold text-ink"><T en="What you'll need" es="Lo que necesitas" /></h2>
        <ul className="space-y-2 text-ink-soft">
          {page.needs.map((n, i) => (
            <li key={i}>• <T en={n.en} es={n.es} /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
