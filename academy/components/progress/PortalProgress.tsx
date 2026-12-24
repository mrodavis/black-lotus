"use client";

import Link from "next/link";
import { T } from "@/lib/i18n";
import { useAllProgress } from "@/lib/progress/useCourseProgress";
import {
  courseRegistry,
  lessonCount,
  registryGroups,
  type RegistryCourse,
} from "@/lib/progress/registry";
import ProgressBar from "./ProgressBar";

function CourseRow({
  course,
  done,
}: {
  course: RegistryCourse;
  done: string[];
}) {
  const total = lessonCount(course);
  const doneSet = new Set(done);
  const completed = course.modules
    .flatMap((m) => m.lessons)
    .filter((l) => doneSet.has(l.id)).length;

  // The first module that still has an unfinished lesson.
  const nextUp = course.modules
    .flatMap((m) => m.lessons)
    .find((l) => !doneSet.has(l.id));

  return (
    <li className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <Link
          href={course.href}
          className="text-lg font-bold text-gray-900 hover:text-primary-700"
        >
          {course.title}
        </Link>
        <span className="text-sm text-gray-500">
          <T en={`${course.modules.length} modules`} es={`${course.modules.length} módulos`} />
        </span>
      </div>
      <ProgressBar done={completed} total={total} label={<T en="Lessons complete" es="Lecciones completadas" />} />
      {completed > 0 && nextUp && (
        <p className="mt-3 text-sm text-gray-600">
          <T en="Next up:" es="Siguiente:" />{" "}
          <Link
            href={nextUp.href}
            className="font-medium text-primary-700 underline hover:text-primary-900"
          >
            {nextUp.title}
          </Link>
        </p>
      )}
      {completed === 0 && (
        <p className="mt-3 text-sm text-gray-500">
          <T en="Not started." es="Sin empezar." />{" "}
          <Link
            href={course.href}
            className="font-medium text-primary-700 underline hover:text-primary-900"
          >
            <T en="Open the course" es="Abrir el curso" />
          </Link>
        </p>
      )}
    </li>
  );
}

const GROUP_ES: Record<string, string> = {
  "Trade Tracks": "Oficios",
  Foundations: "Fundamentos",
  "Microsoft Office": "Microsoft Office",
  "Office Administrative Professional": "Profesional Administrativo de Oficina",
};

export default function PortalProgress() {
  // Render the full page immediately with zero counts and fill the numbers in
  // once localStorage has been read. Returning a loading state instead would
  // mean the whole page pops in after hydration, and would leave the privacy
  // note — which people should see — absent from the server-rendered HTML.
  const { ready, map: data, inAccount } = useAllProgress();

  const grandTotal = courseRegistry.reduce((n, c) => n + lessonCount(c), 0);
  const grandDone = courseRegistry.reduce((n, c) => {
    const doneSet = new Set(data[c.id] ?? []);
    return n + c.modules.flatMap((m) => m.lessons).filter((l) => doneSet.has(l.id)).length;
  }, 0);

  const started = courseRegistry.filter((c) => (data[c.id] ?? []).length > 0);

  return (
    <div className="mt-8">
      {/* Overall */}
      <div className="rounded-2xl border border-primary-200 bg-primary-50 p-6">
        <ProgressBar
          done={grandDone}
          total={grandTotal}
          label={<T en="Across the whole Academy" es="En toda la Academia" />}
        />
        <p className="mt-3 text-sm text-gray-700">
          {!ready ? (
            <T en="Checking this browser for saved progress…" es="Buscando progreso guardado en este navegador…" />
          ) : grandDone === 0 ? (
            <T en="Nothing marked complete yet. Open any lesson and use “Mark complete” at the bottom." es="Todavía no hay nada completado. Abre cualquier lección y usa “Marcar como completada” al final." />
          ) : (
            <T en={`${started.length} course${started.length === 1 ? "" : "s"} started.`} es={`${started.length} curso${started.length === 1 ? "" : "s"} empezado${started.length === 1 ? "" : "s"}.`} />
          )}
        </p>
      </div>

      {/* Privacy note — this matters and belongs above the fold, not in a footer. */}
      <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
        <p className="text-sm text-gray-700">
          {inAccount ? <T
            en={<><strong>This is saved to your mentoring account.</strong> Your mentor can see which lessons you finish, and it follows you to any phone or computer you sign in on.</>}
            es={<><strong>Esto se guarda en tu cuenta de mentoría.</strong> Tu mentor puede ver qué lecciones terminas, y te sigue a cualquier teléfono o computadora donde entres.</>}
          /> : <T
            en={<><strong>This is saved in this browser only.</strong> It is never sent anywhere and no one else can see it. Using a different computer or clearing your browser data will show an empty page here.</>}
            es={<><strong>Esto se guarda solo en este navegador.</strong> Nunca se envía a ningún lado y nadie más puede verlo. Si usas otra computadora o borras los datos del navegador, esta página aparecerá vacía.</>}
          />}
        </p>
      </div>

      {registryGroups.map((group) => {
        const courses = courseRegistry.filter((c) => c.group === group);
        if (courses.length === 0) return null;
        return (
          <section key={group} className="mt-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              <T en={group} es={GROUP_ES[group]} />
            </h2>
            <ul className="space-y-3">
              {courses.map((c) => (
                <CourseRow key={c.id} course={c} done={data[c.id] ?? []} />
              ))}
            </ul>
          </section>
        );
      })}

      {/* The Typing Lab keeps its own record of speeds and accuracy. */}
      <section className="mt-8">
        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          <T en="Typing Lab" es="Mecanografía" />
        </h2>
        <Link
          href="/typing-lab/progress"
          className="block rounded-xl border border-gray-200 bg-white p-5 hover:border-primary-400"
        >
          <span className="block font-bold text-gray-900">
            <T en="Typing Lab progress" es="Progreso de mecanografía" />
          </span>
          <span className="mt-1 block text-sm text-gray-600">
            <T en="Lessons passed, test speeds and accuracy over time" es="Lecciones aprobadas, velocidad y precisión a lo largo del tiempo" />
          </span>
        </Link>
      </section>
    </div>
  );
}
