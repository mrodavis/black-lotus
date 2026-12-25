import Link from "next/link";
import { T } from "@/lib/i18n";
import { CONTACT_EMAIL, FOUNDATION_URL, mailto } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-obsidian text-stone-400">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/brand/black-lotus-logo.svg" alt="Black Lotus Foundation" width={110} height={96} className="h-24 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-7">
            <T
              en="Black Lotus Academy is the learning platform of the Black Lotus Foundation: free online lessons in the skilled trades, safety and job readiness, with hands-on training to follow."
              es="Black Lotus Academy es la plataforma de aprendizaje de la Fundación Black Lotus: lecciones gratuitas en línea sobre oficios, seguridad y preparación laboral, con capacitación práctica por venir."
            />
          </p>
        </div>
        <div className="grid content-start gap-3 text-sm">
          <p className="mb-1 font-semibold text-stone-200">
            <T en="Learn" es="Aprende" />
          </p>
          <Link href="/#tracks" className="hover:text-brass-200"><T en="Trade tracks" es="Oficios" /></Link>
          <Link href="/#foundations" className="hover:text-brass-200"><T en="Foundations" es="Fundamentos" /></Link>
          <Link href="/typing-lab" className="hover:text-brass-200"><T en="Typing Lab" es="Mecanografía" /></Link>
          <Link href="/paper-trading" className="hover:text-brass-200"><T en="Paper Trading Lab" es="Laboratorio de Inversión" /></Link>
          <Link href="/progress" className="hover:text-brass-200"><T en="My progress" es="Mi progreso" /></Link>
        </div>
        <div className="grid content-start gap-3 text-sm">
          <p className="mb-1 font-semibold text-stone-200">
            <T en="Black Lotus Foundation" es="Fundación Black Lotus" />
          </p>
          <a href={FOUNDATION_URL} className="hover:text-brass-200">theblacklotusfoundation.org</a>
          <a href={mailto("Black Lotus Academy")} className="break-all hover:text-brass-200">{CONTACT_EMAIL}</a>
          <a href="https://www.instagram.com/blacklotus.academy" target="_blank" rel="noopener noreferrer" className="hover:text-brass-200">Instagram @blacklotus.academy</a>
        </div>
      </div>
      <div className="border-t border-white/[0.07]">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-stone-500 sm:flex-row sm:justify-between">
          <p>&copy; {year} Black Lotus Foundation</p>
          <p>Rise. Rebuild. Reinvest.</p>
        </div>
      </div>
    </footer>
  );
}
