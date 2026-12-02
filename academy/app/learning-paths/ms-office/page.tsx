import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import Monogram from "@/components/Monogram";
import { T } from "@/lib/i18n";
import { officeApps } from "@/lib/content/ms-office";
import { officeAppPages } from "@/lib/content/ms-office/apps";

export const metadata = {
  title: "Microsoft Office",
  description: "Word, Excel, PowerPoint, Access, Outlook, Teams and OneDrive, practiced on the paperwork a contracting company runs on.",
};

const PATH = [
  { en: "Start with Word", es: "Empieza con Word", sub: { en: "Estimates, letters and job sheets that look professional.", es: "Presupuestos, cartas y hojas de trabajo con aspecto profesional." } },
  { en: "Move to Excel", es: "Sigue con Excel", sub: { en: "Budgets, material lists and schedules that add up.", es: "Presupuestos, listas de materiales y horarios que cuadran." } },
  { en: "Add Outlook and Teams", es: "Agrega Outlook y Teams", sub: { en: "Keep customers, crews and the office in touch.", es: "Mantén en contacto a clientes, cuadrillas y la oficina." } },
];

export default function MicrosoftOfficePage() {
  const totalModules = Object.values(officeApps).reduce((n, mods) => n + mods.length, 0);

  return (
    <div className="container-x py-12 max-w-7xl">
      <nav className="mb-5 text-sm text-ink-muted">
        <Link href="/#foundations" className="hover:text-ink"><T en="Foundations" es="Fundamentos" /></Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">Microsoft Office</span>
      </nav>

      <div className="mb-12 flex flex-col gap-8 rounded-[28px] bg-ink p-8 text-white sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-primary-300"><T en="Foundation course" es="Curso de fundamentos" /></p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-none tracking-[-0.035em] sm:text-[56px]">Microsoft Office</h1>
          <p className="mt-4 text-[17px] leading-relaxed text-[#B9C3D6]">
            <T
              en="Word, Excel, PowerPoint, Access, Outlook, Teams and OneDrive, practiced on the paperwork a contracting company runs on: estimates, schedules, material lists and customer email. Every lesson has practice in a working copy of the app."
              es="Word, Excel, PowerPoint, Access, Outlook, Teams y OneDrive, practicados con los documentos de una empresa contratista: presupuestos, horarios, listas de materiales y correo con clientes. Cada lección tiene práctica en una copia funcional de la aplicación."
            />
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="min-w-[120px] rounded-[18px] bg-white/[0.07] px-5 py-4">
            <p className="font-display text-[32px] font-bold">{totalModules}</p>
            <p className="mt-1 text-[13px] text-[#B9C3D6]"><T en="Modules" es="Módulos" /></p>
          </div>
          <div className="min-w-[120px] rounded-[18px] bg-primary-600 px-5 py-4">
            <p className="font-display text-[32px] font-bold">MOS</p>
            <p className="mt-1 text-[13px] text-primary-100"><T en="Exam prep" es="Preparación de examen" /></p>
          </div>
        </div>
      </div>

      <SectionHeader
        title={<T en="Applications" es="Aplicaciones" />}
        description={<T en="Pick an app to start. Each one stands on its own." es="Elige una aplicación para empezar. Cada una se puede tomar por separado." />}
      />

      <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {officeAppPages.map((a) => (
          <Link key={a.key} href={`/learning-paths/ms-office/${a.key}`} className="block h-full">
            <div className="card-hover h-full rounded-[22px] border border-ink-line bg-white p-6">
              <Monogram text={a.monogram} tone={a.tone} className="mb-4" />
              <h3 className="mb-3 text-2xl font-bold text-ink">{a.name}</h3>
              <p className="mb-4 leading-relaxed text-ink-soft"><T en={a.blurb.en} es={a.blurb.es} /></p>
              <p className="text-sm text-ink-muted">
                {officeApps[a.key].length} <T en="modules" es="módulos" />
              </p>
            </div>
          </Link>
        ))}
      </div>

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
    </div>
  );
}
