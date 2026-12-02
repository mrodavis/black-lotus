"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LangToggle, T } from "@/lib/i18n";
import { FOUNDATION_URL } from "@/lib/site";
import { tradeTracks, foundations } from "@/lib/content/catalog";

// Which nav item lights up comes from the catalog, so a foundation course
// that uses the shared program pages (like Career Readiness) highlights
// Foundations rather than Trade tracks.
const foundationPaths = [
  ...foundations.map((c) => c.href).filter((h) => h !== "/typing-lab"),
  "/learning-paths/certification",
];

const links = [
  { href: "/#tracks", en: "Trade tracks", es: "Oficios", match: tradeTracks.map((c) => c.href) },
  { href: "/#foundations", en: "Foundations", es: "Fundamentos", match: foundationPaths },
  { href: "/typing-lab", en: "Typing Lab", es: "Mecanografía", match: ["/typing-lab"] },
  { href: "/progress", en: "My progress", es: "Mi progreso", match: ["/progress"] },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-obsidian/95 text-white backdrop-blur-xl">
      <div className="container-x">
        <div className="flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Black Lotus Academy home">
            <img src="/brand/black-lotus-mark.svg" alt="" width={46} height={36} className="h-9 w-auto shrink-0" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-cinzel text-[15px] font-semibold tracking-[0.14em]">BLACK LOTUS</span>
              <span className="block text-[12px] font-medium text-brass-300">
                <T en="Academy" es="Academia" />
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => {
              const active = l.match.some((m) => pathname.startsWith(m));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                    active ? "bg-white/10 text-white" : "text-stone-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <T en={l.en} es={l.es} />
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <LangToggle dark />
            <a
              href={FOUNDATION_URL}
              className="rounded-full bg-brass-300 px-4 py-2.5 text-[14px] font-bold text-obsidian transition-colors hover:bg-[#F2D27A]"
            >
              <T en="Foundation site" es="Sitio de la Fundación" />
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LangToggle dark />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/[0.08] lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-3 text-base font-medium text-stone-200 hover:bg-white/[0.06]">
                <T en={l.en} es={l.es} />
              </Link>
            ))}
            <a href={FOUNDATION_URL} className="mt-2 rounded-full bg-brass-300 px-4 py-3 text-center font-bold text-obsidian">
              <T en="Foundation site" es="Sitio de la Fundación" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
