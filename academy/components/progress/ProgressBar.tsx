"use client";

import { T } from "@/lib/i18n";

/**
 * Progress drawn as a tape measure: inch marks every 10%, brass for the
 * length covered. Takes plain numbers, so it shows zero until the page has
 * read the learner's saved progress.
 */
export default function ProgressBar({
  done,
  total,
  label,
  size = "md",
  dark = false,
}: {
  done: number;
  total: number;
  label?: React.ReactNode;
  size?: "sm" | "md";
  dark?: boolean;
}) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const complete = total > 0 && done === total;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
        <span className={`font-semibold ${dark ? "text-stone-200" : "text-ink"}`}>
          {label ?? <T en="Progress" es="Progreso" />}
        </span>
        <span className={complete ? "font-semibold text-green-700" : dark ? "text-stone-400" : "text-ink-muted"}>
          {complete ? <T en="Complete" es="Completado" /> : <T en={`${done} of ${total}`} es={`${done} de ${total}`} />}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${done} of ${total} complete`}
        className={`tape w-full ${dark ? "tape-dark" : ""} ${size === "sm" ? "!h-2" : ""}`}
      >
        <div className="tape-fill transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
