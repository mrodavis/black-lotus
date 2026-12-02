import Link from "next/link";
import OapCourseView from "@/components/OapCourseView";
import Monogram from "@/components/Monogram";
import { T } from "@/lib/i18n";
import { techFoundationsClassExerciseCount } from "@/lib/content/class-exercises";

export const metadata = { title: "Technology Foundations" };

function ExtraCard({ href, monogram, title, body }: { href: string; monogram: string; title: React.ReactNode; body: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 rounded-[22px] border border-ink-line bg-white p-6 transition-colors hover:border-primary-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
    >
      <Monogram text={monogram} tone="amber" />
      <span className="flex-1">
        <span className="block text-xl font-bold text-ink group-hover:text-primary-700">{title}</span>
        <span className="mt-1 block text-ink-soft">{body}</span>
      </span>
    </Link>
  );
}

export default function TechFoundationsPage() {
  return (
    <OapCourseView
      course="tech-foundations"
      extra={
        <div className="mb-12 grid gap-4 md:grid-cols-2">
          <ExtraCard
            href="/learning-paths/office-assistant/tech-foundations/class-exercises"
            monogram="CE"
            title={<T en="Class exercises" es="Ejercicios de clase" />}
            body={
              <T
                en={`${techFoundationsClassExerciseCount} labs, simulators and the Unit 1 review, organized by topic.`}
                es={`${techFoundationsClassExerciseCount} laboratorios, simuladores y el repaso de la Unidad 1, organizados por tema.`}
              />
            }
          />
          <ExtraCard
            href="/typing-lab"
            monogram="TY"
            title={<T en="Typing Lab" es="Laboratorio de mecanografía" />}
            body={
              <T
                en="Key-by-key lessons, timed tests, and data entry and 10-key drills for Module 5."
                es="Lecciones tecla por tecla, pruebas cronometradas y ejercicios de captura de datos y teclado numérico para el Módulo 5."
              />
            }
          />
        </div>
      }
    />
  );
}
