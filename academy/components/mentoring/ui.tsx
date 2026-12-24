"use client";
import { useEffect, useState } from "react";
import { shortDate, type Summary } from "@/lib/mentoring/logic";

// 16px text keeps phones from zooming in when a field is tapped.
export const inputClass =
  "min-h-[44px] rounded-lg border border-[#8E8C86] bg-white px-3 py-2 text-base text-ink disabled:opacity-60";

export function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block text-sm font-semibold ${className}`}>
      {label}
      <span className="mt-1 block font-normal [&>*]:w-full">{children}</span>
    </label>
  );
}

/** Saves when you leave the field, so typing doesn't send a change per letter. */
export function SaveOnBlur({ value, onSave, required, ...rest }: { value: string; onSave: (v: string) => void; required?: boolean } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "onBlur">) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return (
    <input
      {...rest}
      className={`${inputClass} ${rest.className ?? ""}`}
      value={v}
      onChange={(e) => setV(e.target.value)}
      onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
      onBlur={() => {
        const t = v.trim();
        if (required && !t) return setV(value);
        if (t !== value) onSave(t);
      }}
    />
  );
}

/** Six months drawn as a tape measure, with the day-90 review marked. */
export function ProgramTape({ s, labels = false }: { s: Summary; labels?: boolean }) {
  const pct = Math.min(100, (s.day / s.length) * 100);
  const text = s.day > s.length ? `Day ${s.day}, past the ${s.length}-day program` : `Day ${s.day} of ${s.length}`;
  return (
    <div>
      <div className="mb-1.5 text-sm font-medium text-ink-soft">{text}</div>
      <div className="relative">
        <div className="tape w-full" role="img" aria-label={`${text}. Review at day 90.`}><div className="tape-fill" style={{ width: `${pct}%` }} /></div>
        <span aria-hidden className="absolute -bottom-1 -top-1 w-[3px] rounded bg-obsidian" style={{ left: `${(90 / s.length) * 100}%` }} />
      </div>
      {labels && (
        <div className="relative mt-2 flex justify-between text-sm text-ink-muted">
          <span className="invisible">.</span>
          <span className="absolute -translate-x-1/2" style={{ left: `${(90 / s.length) * 100}%` }}>Review {shortDate(s.reviewDate)}</span>
          <span>Close {shortDate(s.closeDate)}</span>
        </div>
      )}
    </div>
  );
}

export const percent = (x: number | null) => (x === null ? "None yet" : `${Math.round(x * 100)}%`);
export const newId = () => crypto.randomUUID();
