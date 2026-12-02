import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import Monogram from "@/components/Monogram";
import { T } from "@/lib/i18n";
import { oapCourses } from "@/lib/content/office-assistant/pages";

export const metadata = {
  title: "Office Administrative Professional",
  description: "Computer skills, Microsoft Office, office data, cloud tools and AI, practiced in the front office of a contracting company.",
};

const PATH = [
  { en: "Start with Technology Foundations", es: "Empieza con Fundamentos de tecnología", sub: { en: "Windows, files, email, typing and keeping customer information safe.", es: "Windows, archivos, correo, mecanografía y la protección de la información de clientes." } },
  { en: "Move to Office Productivity Applications", es: "Sigue con Aplicaciones de productividad", sub: { en: "Word, Excel, PowerPoint, Outlook, Access and Google Workspace.", es: "Word, Excel, PowerPoint, Outlook, Access y Google Workspace." } },
  { en: "Take Managing Office Data", es: "Toma Manejo de datos de oficina", sub: { en: "Data tables, databases and the rules for keeping records.", es: "Tablas de datos, bases de datos y las reglas para guardar registros." } },
  { en: "Finish with Cloud Technology with AI", es: "Termina con Tecnología en la nube con IA", sub: { en: "Cloud services, scheduling, CRM and AI tools used responsibly.", es: "Servicios en la nube, agenda, CRM y herramientas de IA usadas con responsabilidad." } },
];

const ROLES = [
  { en: "Office assistant", es: "Asistente de oficina" },
  { en: "Administrative assistant", es: "Asistente administrativo" },
  { en: "Front desk coordinator", es: "Coordinador de recepción" },
  { en: "Construction office assistant", es: "Asistente de oficina de construcción" },
];

export default function OfficeAssistantPage() {
  const totalModules = oapCourses.reduce((n, c) => n + c.modules.length, 0);
  const totalLessons = oapCourses.reduce((n, c) => n + c.modules.reduce((k, m) => k + m.lessons.length, 0), 0);

  return (
    <div className="container-x py-12 max-w-7xl">
      <nav className="mb-5 text-sm text-ink-muted">
        <Link href="/#foundations" className="hover:text-ink"><T en="Foundations" es="Fundamentos" /></Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink"><T en="Office Administrative Professional" es="Profesional administrativo de oficina" /></span>
      </nav>

      <div className="mb-12 flex flex-col gap-8 rounded-[28px] bg-ink p-8 text-white sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-primary-300"><T en="Foundation program" es="Programa de fundamentos" /></p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">
            <T en="Office Administrative Professional" es="Profesional administrativo de oficina" />
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-[#B9C3D6]">
            <T
              en="Four courses that take you from computer basics to running the front office of a contracting company: email and scheduling, documents and spreadsheets, customer records, cloud tools and AI. Lessons are set at Harborline Builders, a fictional company in Freeport, NY."
              es="Cuatro cursos que te llevan desde la computación básica hasta manejar la recepción de una empresa contratista: correo y agenda, documentos y hojas de cálculo, registros de clientes, herramientas en la nube e IA. Las lecciones ocurren en Harborline Builders, una empresa ficticia en Freeport, NY."
            />
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="min-w-[120px] rounded-[18px] bg-white/[0.07] px-5 py-4">
            <p className="font-display text-[32px] font-bold">{totalModules}</p>
            <p className="mt-1 text-[13px] text-[#B9C3D6]"><T en="Modules" es="Módulos" /></p>
          </div>
          <div className="min-w-[120px] rounded-[18px] bg-primary-600 px-5 py-4">
            <p className="font-display text-[32px] font-bold">{totalLessons}</p>
            <p className="mt-1 text-[13px] text-primary-100"><T en="Lessons" es="Lecciones" /></p>
          </div>
        </div>
      </div>

      <SectionHeader
        title={<T en="Courses" es="Cursos" />}
        description={<T en="Take them in order, or start where your skills are." es="Tómalos en orden, o empieza según tus habilidades." />}
      />

      <div className="mb-12 grid gap-6 md:grid-cols-2">
        {oapCourses.map((c) => (
          <Link key={c.key} href={`/learning-paths/office-assistant/${c.key}`} className="block h-full">
            <div className="card-hover h-full rounded-[22px] border border-ink-line bg-white p-6">
              <Monogram text={c.monogram} tone={c.tone} className="mb-4" />
              <h3 className="mb-3 text-2xl font-bold text-ink"><T en={c.name.en} es={c.name.es} /></h3>
              <p className="mb-4 leading-relaxed text-ink-soft"><T en={c.blurb.en} es={c.blurb.es} /></p>
              <p className="text-sm text-ink-muted">
                {c.modules.length} <T en="modules" es="módulos" />
              </p>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/workspace-simulator"
        className="card-hover mb-12 flex flex-col gap-4 rounded-[22px] border border-ink-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <p className="text-[13px] font-semibold text-primary-700"><T en="Hands-on practice" es="Práctica real" /></p>
          <h2 className="mt-1 text-2xl font-bold text-ink">Workspace Simulator</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
            <T
              en="Put the lessons to work at Harborline Builders in real office software: a job board, a CRM, an inbox and a calendar, with graded scenarios."
              es="Pon en práctica las lecciones en Harborline Builders con software de oficina real: un tablero de trabajos, un CRM, una bandeja de entrada y un calendario, con escenarios calificados."
            />
          </p>
        </div>
        <span className="shrink-0 rounded-xl bg-primary-600 px-5 py-3 text-center font-semibold text-white">
          <T en="Open the simulator guide" es="Abrir la guía del simulador" />
        </span>
      </Link>

      <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-[22px] border border-ink-line bg-white p-8">
          <h2 className="mb-6 text-2xl font-bold text-ink"><T en="A good order to take them" es="Un buen orden para tomarlos" /></h2>
          <ol className="space-y-4">
            {PATH.map((s, i) => (
              <li key={i} className="flex items-center gap-4 rounded-lg bg-ink-canvas p-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-600 font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-ink"><T en={s.en} es={s.es} /></h3>
                  <p className="text-sm text-ink-soft"><T en={s.sub.en} es={s.sub.es} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[22px] border border-ink-line bg-white p-8">
          <h2 className="mb-4 text-2xl font-bold text-ink"><T en="Jobs it prepares you for" es="Trabajos para los que te prepara" /></h2>
          <ul className="space-y-2 text-ink-soft">
            {ROLES.map((r, i) => (
              <li key={i}>• <T en={r.en} es={r.es} /></li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-muted">
            <T en="Getting certified? " es="¿Quieres certificarte? " />
            <Link href="/learning-paths/certification" className="font-semibold text-primary-700 hover:underline">
              <T en="See Microsoft Office Specialist exam prep" es="Ve la preparación para el examen Microsoft Office Specialist" />
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
