"use client";

import Link from "next/link";
import { useCourseProgress } from "@/lib/progress/useCourseProgress";
import { T } from "@/lib/i18n";

/**
 * The "mark this lesson complete" control at the foot of every lesson.
 *
 * Renders nothing until localStorage has been read, so the server-rendered
 * markup and the first client render agree.
 */
export default function LessonProgress({
  courseId,
  lessonId,
  title,
}: {
  courseId: string;
  lessonId: string;
  title: string;
}) {
  const { ready, inAccount, problem, isComplete, setComplete } = useCourseProgress(courseId);
  const done = isComplete(lessonId);

  return (
    <div className="my-12 rounded-2xl border border-gray-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <p className="font-semibold text-gray-900">
          {done ? <T en="Lesson complete" es="Lección completada" /> : <T en="Finished this lesson?" es="¿Terminaste esta lección?" />}
        </p>
        <p className="text-sm text-gray-600">
          {inAccount ? (
            <T en="Saved to your mentoring account. Your mentor can see it." es="Se guarda en tu cuenta de mentoría. Tu mentor puede verlo." />
          ) : (
            <T
              en="Progress is saved in this browser only, so you can pick up where you left off."
              es="El progreso se guarda solo en este navegador, para que sigas donde te quedaste."
            />
          )}
        </p>
        {problem && (
          <p role="alert" className="mt-1 text-sm font-medium text-red-700">
            {problem === "signedout" ? (
              <T
                en={<>That didn&apos;t save because you&apos;re signed out. <Link href="/mentoring" className="underline">Sign in</Link>, then mark it again.</>}
                es={<>No se guardó porque tu sesión terminó. <Link href="/mentoring" className="underline">Entra</Link> y márcala otra vez.</>}
              />
            ) : (
              <T en="That didn't save. Check your connection and try again." es="No se guardó. Revisa tu conexión e inténtalo otra vez." />
            )}
          </p>
        )}
      </div>

      <button
        type="button"
        disabled={!ready}
        onClick={() => setComplete(lessonId, !done)}
        aria-pressed={done}
        aria-label={
          done
            ? `Mark ${title} as not complete`
            : `Mark ${title} as complete`
        }
        className={`flex-shrink-0 px-5 py-3 rounded-lg font-medium transition disabled:opacity-50 ${
          done
            ? "bg-green-100 text-green-800 border border-green-300 hover:bg-green-200"
            : "bg-obsidian text-white hover:bg-obsidian-700"
        }`}
      >
        {done ? <T en="✓ Marked complete" es="✓ Completada" /> : <T en="Mark complete" es="Marcar como completada" />}
      </button>
    </div>
  );
}
