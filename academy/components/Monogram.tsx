/* Flat letter tiles used in place of emoji icons, in the Academy's obsidian and brass. */

export const MONOGRAM_TONES = {
  blue: { bg: "#0A090C", fg: "#E0B453" },
  green: { bg: "#F5EBCF", fg: "#5E4512" },
  amber: { bg: "#EBD79F", fg: "#41300D" },
  violet: { bg: "#2E2A35", fg: "#F2D27A" },
  gray: { bg: "#ECEBE7", fg: "#45464B" },
  /* on dark or gradient backgrounds */
  white: { bg: "rgba(255,255,255,0.18)", fg: "#FFFFFF" },
} as const;

export type MonogramTone = keyof typeof MONOGRAM_TONES;

const SIZES = {
  sm: "h-10 w-10 rounded-[12px] text-[13px]",
  md: "h-12 w-12 rounded-[14px] text-[15px]",
  lg: "h-16 w-16 rounded-[18px] text-xl",
} as const;

/* Letters from a title: "Medical Billing and Coding" -> "MBC" */
export function monogram(title: string, max = 3) {
  const paren = title.match(/\(([A-Z0-9]{2,5})\)/);
  if (paren) return paren[1];
  return title
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !/^(and|of|for|the|a|an|w|with|to|in|on|your)$/i.test(w))
    .slice(0, max)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function Monogram({
  text,
  tone = "blue",
  size = "md",
  className = "",
}: {
  text: string;
  tone?: MonogramTone;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const t = MONOGRAM_TONES[tone];
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center font-display font-bold leading-none ${SIZES[size]} ${className}`}
      style={{ background: t.bg, color: t.fg }}
    >
      {text}
    </span>
  );
}
