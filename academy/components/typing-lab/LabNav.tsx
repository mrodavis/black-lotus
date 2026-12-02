"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { T } from "@/lib/i18n";

const LINKS = [
  { href: "/typing-lab", label: "Overview", es: "Inicio" },
  { href: "/typing-lab/lessons", label: "Key lessons", es: "Lecciones" },
  { href: "/typing-lab/tests", label: "Timed tests", es: "Pruebas" },
  { href: "/typing-lab/drills", label: "Workplace drills", es: "Ejercicios" },
  { href: "/typing-lab/games", label: "Games", es: "Juegos" },
  { href: "/typing-lab/progress", label: "My progress", es: "Mi progreso" },
];

export default function LabNav() {
  const path = usePathname();
  return (
    <nav aria-label="Typing Lab" className="-mx-4 overflow-x-auto px-4">
      <ul className="flex min-w-max gap-1 border-b border-gray-300">
        {LINKS.map((l) => {
          const on = l.href === "/typing-lab" ? path === l.href : path === l.href || path.startsWith(`${l.href}/`);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={on ? "page" : undefined}
                className={`-mb-px block whitespace-nowrap rounded-t-lg border-b-[3px] px-3 py-2.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:px-4 sm:text-base ${
                  on ? "border-primary-700 text-primary-800" : "border-transparent text-gray-700 hover:border-gray-400 hover:text-gray-900"
                }`}
              >
                <T en={l.label} es={l.es} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
