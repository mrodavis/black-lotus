"use client";

import { useCourseProgress } from "@/lib/progress/useCourseProgress";
import { T } from "@/lib/i18n";
import ProgressBar from "./ProgressBar";

/** Course-level progress for a course landing page. */
export default function CourseProgress({
  courseId,
  total,
  label,
  dark = false,
}: {
  courseId: string;
  total: number;
  label?: React.ReactNode;
  dark?: boolean;
}) {
  const { ready, inAccount, completedCount, reset } = useCourseProgress(courseId);
  // Zero until localStorage has been read, so server and first client render agree.
  const done = ready ? completedCount : 0;

  return (
    <div>
      <ProgressBar done={done} total={total} label={label ?? <T en="Your progress" es="Tu progreso" />} dark={dark} />
      <div className="mt-2 flex items-center justify-between gap-3">
        <p className={`text-xs ${dark ? "text-stone-500" : "text-ink-muted"}`}>
          {inAccount ? <T en="Saved to your mentoring account. Your mentor can see it." es="Se guarda en tu cuenta de mentoría. Tu mentor puede verlo." /> : <T
            en="Saved in this browser only. Mark lessons complete as you finish them."
            es="Se guarda solo en este navegador. Marca cada lección como completada al terminarla."
          />}
        </p>
        {ready && !inAccount && done > 0 && (
          <button
            type="button"
            onClick={reset}
            className={`shrink-0 text-xs font-medium underline ${dark ? "text-stone-400 hover:text-white" : "text-ink-muted hover:text-ink"}`}
          >
            <T en="Reset" es="Reiniciar" />
          </button>
        )}
      </div>
    </div>
  );
}
