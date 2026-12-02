import Link from "next/link";
import LabNav from "@/components/typing-lab/LabNav";
import { EnglishOnlyNote, T } from "@/lib/i18n";

export default function TypingLabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-x pb-16 pt-8">
      <nav className="mb-4 text-sm text-gray-600" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-primary-700">
          <T en="Academy" es="Academia" />
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <Link href="/typing-lab" className="font-medium text-gray-900 hover:text-primary-700">
          <T en="Typing Lab" es="Mecanografía" />
        </Link>
      </nav>
      <LabNav />
      <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 sm:hidden">
        <T
          en="The Typing Lab needs a physical keyboard. You can look around on a phone, but do the lessons and tests on a computer or a tablet with a keyboard."
          es="El laboratorio de mecanografía necesita un teclado físico. Puedes explorar en un teléfono, pero haz las lecciones y pruebas en una computadora o tableta con teclado."
        />
      </p>
      <EnglishOnlyNote className="mt-4" />
      <div className="pt-6">{children}</div>
    </div>
  );
}
