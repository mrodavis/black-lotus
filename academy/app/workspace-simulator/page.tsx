import Link from "next/link";
import { T } from "@/lib/i18n";
import { WORKSPACE_SIMULATOR_URL, WORKSPACE_CLASS_CODE, workspaceSignUpUrl } from "@/lib/site";
import SimulatorLink from "@/components/SimulatorLink";

export const metadata = {
  title: "Workspace Simulator",
  description:
    "Practice the task boards, CRM, inbox and calendar that offices run on at Harborline Builders, with graded scenarios. Free with the Black Lotus Academy class code.",
};

const TOOLS = [
  {
    en: "Task boards",
    es: "Tableros de tareas",
    body: {
      en: "Lists and cards with owners, labels, due dates, checklists and comments, the way crews and offices track jobs.",
      es: "Listas y tarjetas con responsables, etiquetas, fechas de entrega, listas de verificación y comentarios, como las cuadrillas y oficinas siguen los trabajos.",
    },
  },
  {
    en: "CRM",
    es: "CRM",
    body: {
      en: "Customers, leads and vendors, a sales pipeline, service tickets, and a timeline of every call, email and task.",
      es: "Clientes, prospectos y proveedores, un embudo de ventas, tickets de servicio y un historial de cada llamada, correo y tarea.",
    },
  },
  {
    en: "Inbox",
    es: "Bandeja de entrada",
    body: {
      en: "Customers, suppliers and coworkers email you while you work. New messages arrive in response to what you do.",
      es: "Clientes, proveedores y compañeros te escriben mientras trabajas. Llegan mensajes nuevos según lo que hagas.",
    },
  },
  {
    en: "Calendar",
    es: "Calendario",
    body: {
      en: "A shared calendar with week and month views. Schedule and move appointments, invite coworkers and check someone's day before you offer a time.",
      es: "Un calendario compartido con vistas por semana y por mes. Programa y cambia citas, invita a compañeros y revisa el día de alguien antes de ofrecer una hora.",
    },
  },
];

const SCENARIOS = [
  { en: "New lead: kitchen estimate request", es: "Nuevo prospecto: solicitud de presupuesto de cocina", co: "Harborline Builders" },
  { en: "Job board: materials delay", es: "Tablero de trabajos: retraso de materiales", co: "Harborline Builders" },
  { en: "Warranty callback ticket", es: "Ticket de garantía", co: "Harborline Builders" },
  { en: "Calendar: reschedule a site visit", es: "Calendario: cambiar la fecha de una visita a la obra", co: "Harborline Builders" },
  { en: "New hire onboarding card", es: "Tarjeta de incorporación de un empleado nuevo", co: "Brightwater Family Medicine" },
  { en: "Employer flu clinic inquiry", es: "Consulta de un empleador sobre vacunación contra la gripe", co: "Brightwater Family Medicine" },
  { en: "Short supply shipment", es: "Envío de suministros incompleto", co: "Brightwater Family Medicine" },
  { en: "Calendar: book a lunch and learn", es: "Calendario: programar un almuerzo de capacitación", co: "Brightwater Family Medicine" },
];

const STEPS = [
  {
    en: "Open the sign-up page with the button below. The Black Lotus class code is filled in for you.",
    es: "Abre la página de registro con el botón de abajo. El código de la clase de Black Lotus ya viene escrito.",
  },
  {
    en: "Enter your name, your email and a password of at least 10 characters.",
    es: "Escribe tu nombre, tu correo y una contraseña de al menos 10 caracteres.",
  },
  {
    en: "On your Home page, press Start on a scenario. Read the briefing, then do the work. When you finish, you get a score and feedback on every step.",
    es: "En tu página de inicio, presiona Start en un escenario. Lee las instrucciones y haz el trabajo. Al terminar, recibes una calificación y comentarios de cada paso.",
  },
];

export default function WorkspaceSimulatorPage() {
  const host = WORKSPACE_SIMULATOR_URL.replace(/^https?:\/\//, "");
  return (
    <div className="container-x max-w-6xl py-12">
      <nav className="mb-5 text-sm text-ink-muted">
        <Link href="/#foundations" className="hover:text-ink"><T en="Foundations" es="Fundamentos" /></Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">Workspace Simulator</span>
      </nav>

      <div className="mb-12 rounded-[28px] bg-ink p-8 text-white sm:p-10">
        <p className="text-[13px] font-semibold text-primary-300"><T en="Hands-on practice" es="Práctica real" /></p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">Workspace Simulator</h1>
        <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-[#B9C3D6]">
          <T
            en="Run the front office at Harborline Builders, the same contractor from the office lessons, in real working software: a job board, a customer database, an inbox and a calendar. Eight graded scenarios show exactly what you did well and what to fix."
            es="Maneja la oficina de Harborline Builders, el mismo contratista de las lecciones de oficina, en software de trabajo real: un tablero de trabajos, una base de datos de clientes, una bandeja de entrada y un calendario. Ocho escenarios calificados te muestran qué hiciste bien y qué corregir."
          />
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <SimulatorLink
            href={workspaceSignUpUrl()}
            className="rounded-xl bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-[#F0F2F5]"
          >
            <T en="Join free with the Black Lotus code" es="Únete gratis con el código de Black Lotus" />
          </SimulatorLink>
          <SimulatorLink
            href={`${WORKSPACE_SIMULATOR_URL}/login`}
            className="rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            <T en="Sign in" es="Iniciar sesión" />
          </SimulatorLink>
        </div>
        <p className="mt-4 text-sm text-[#B9C3D6]">
          <T en="Class code" es="Código de la clase" />: <span className="font-mono font-semibold text-white">{WORKSPACE_CLASS_CODE}</span>.{" "}
          <T
            en={`Opens at ${host} in a new tab. The simulator's screens are in English or Spanish; the emails and records inside each scenario are in English.`}
            es={`Se abre en ${host} en una pestaña nueva, con las pantallas en español. Los correos y registros de cada escenario están en inglés, como en una oficina de habla inglesa.`}
          />
        </p>
      </div>

      <section className="mb-12" aria-labelledby="ws-tools">
        <h2 id="ws-tools" className="mb-6 text-3xl font-bold text-ink"><T en="What you practice" es="Lo que practicas" /></h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <div key={t.en} className="rounded-2xl border border-ink-line bg-white p-6">
              <h3 className="text-lg font-bold text-ink"><T en={t.en} es={t.es} /></h3>
              <p className="mt-2 leading-relaxed text-ink-soft"><T en={t.body.en} es={t.body.es} /></p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12" aria-labelledby="ws-start">
        <h2 id="ws-start" className="mb-6 text-3xl font-bold text-ink"><T en="Getting started" es="Cómo empezar" /></h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.en} className="rounded-2xl border border-ink-line bg-white p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-600 font-bold text-white">{i + 1}</span>
              <p className="mt-3 leading-relaxed text-ink-soft"><T en={s.en} es={s.es} /></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-12" aria-labelledby="ws-scenarios">
        <h2 id="ws-scenarios" className="mb-2 text-3xl font-bold text-ink"><T en="The scenarios" es="Los escenarios" /></h2>
        <p className="mb-6 max-w-3xl text-ink-soft">
          <T
            en="Four at Harborline Builders and four at Brightwater Family Medicine, the business office of a doctor's practice. Every one is assigned to the Black Lotus class, with up to 10 attempts each. You also get a practice copy of each company that is never graded."
            es="Cuatro en Harborline Builders y cuatro en Brightwater Family Medicine, la oficina administrativa de un consultorio médico. Todos están asignados a la clase de Black Lotus, con hasta 10 intentos cada uno. También tienes una copia de práctica de cada empresa que nunca se califica."
          />
        </p>
        <ul className="overflow-hidden rounded-2xl border border-ink-line bg-white">
          {SCENARIOS.map((s) => (
            <li key={s.en} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-line px-5 py-4 last:border-b-0">
              <span className="font-semibold text-ink"><T en={s.en} es={s.es} /></span>
              <span className="text-sm text-ink-muted">{s.co}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-ink-line bg-[#F7F8FA] p-6" aria-labelledby="ws-rules">
        <h2 id="ws-rules" className="text-xl font-bold text-ink"><T en="Good to know" es="Bueno saber" /></h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft">
          <li><T en="Both companies are fictional. Never type information about a real person into the simulator." es="Las dos empresas son ficticias. Nunca escribas información de una persona real en el simulador." /></li>
          <li><T en="Forgot your password? Choose Forgot password? on the sign-in page and we will email you a link to set a new one." es="¿Olvidaste tu contraseña? Elige ¿Olvidaste tu contraseña? en la página de inicio de sesión y te enviaremos por correo un enlace para crear una nueva." /></li>
          <li><T en="A laptop or desktop works best. It also works on a tablet." es="Funciona mejor en una laptop o computadora de escritorio. También funciona en una tableta." /></li>
        </ul>
        <p className="mt-4 text-sm">
          <Link href="/learning-paths/office-assistant" className="font-semibold text-primary-700 hover:underline">
            <T en="Take the Office Administrative Professional lessons first" es="Toma primero las lecciones de Profesional administrativo de oficina" />
          </Link>
        </p>
      </section>
    </div>
  );
}
