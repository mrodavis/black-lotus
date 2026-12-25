import Link from "next/link";
import { T } from "@/lib/i18n";
import { PAPER_TRADING_LAB_URL } from "@/lib/site";

export const metadata = {
  title: "Paper Trading Lab",
  description:
    "Practice investing with pretend money: stocks, funds, short selling and options, in ten short lessons. Free, with no account to make.",
};

type Text = { en: string; es: string };
type Item = { t: Text; b: Text };

const STEPS: Item[] = [
  {
    t: { en: "Open the lab", es: "Abre el laboratorio" },
    b: {
      en: "There is no account to make. You start with $10,000 in pretend money.",
      es: "No tienes que crear una cuenta. Empiezas con $10,000 en dinero ficticio.",
    },
  },
  {
    t: { en: "Do the first lesson", es: "Haz la primera lección" },
    b: {
      en: "Go to Learn, read the lesson, set up the trade, then answer one question.",
      es: "Entra en Learn, lee la lección, prepara la operación y contesta una pregunta.",
    },
  },
  {
    t: { en: "Move time forward", es: "Adelanta el tiempo" },
    b: {
      en: "Jump ahead a day, a week or a month to see what your choices did.",
      es: "Avanza un día, una semana o un mes para ver el resultado de tus decisiones.",
    },
  },
];

const BASICS: Item[] = [
  {
    t: { en: "Buy a stock", es: "Compra una acción" },
    b: { en: "What a share is, and the most you can lose on one.", es: "Qué es una acción y lo máximo que puedes perder con ella." },
  },
  {
    t: { en: "Use limit and stop orders", es: "Usa órdenes límite y stop" },
    b: {
      en: "Set the price you will accept, and see why a stop is not a promise.",
      es: "Fija el precio que aceptas y descubre por qué una orden stop no es una garantía.",
    },
  },
  {
    t: { en: "Invest in a fund", es: "Invierte en un fondo" },
    b: { en: "Own many investments at once, and find out what fees take.", es: "Ten muchas inversiones a la vez y descubre cuánto se llevan las comisiones." },
  },
  {
    t: { en: "Invest on a schedule", es: "Invierte cada mes" },
    b: {
      en: "Put in the same amount every month without guessing the best day.",
      es: "Pon la misma cantidad cada mes sin adivinar cuál es el mejor día.",
    },
  },
  {
    t: { en: "Spread your risk", es: "Reparte el riesgo" },
    b: { en: "Keep one bad company from sinking your account.", es: "Evita que una sola empresa hunda tu cuenta." },
  },
];

const ADVANCED: Item[] = [
  {
    t: { en: "Short a stock", es: "Vende en corto" },
    b: { en: "Profit when a price falls, with a loss that has no limit.", es: "Gana cuando un precio baja, con una pérdida que no tiene límite." },
  },
  {
    t: { en: "Buy a call option", es: "Compra una opción call" },
    b: { en: "Pay for the right to buy at a set price.", es: "Paga por el derecho de comprar a un precio fijo." },
  },
  {
    t: { en: "Protect shares with a put", es: "Protege tus acciones con una put" },
    b: { en: "Use an option like insurance.", es: "Usa una opción como si fuera un seguro." },
  },
  {
    t: { en: "Sell a covered call", es: "Vende una call cubierta" },
    b: { en: "Get paid now and give up some of the upside.", es: "Cobra ahora y renuncia a parte de la ganancia." },
  },
  {
    t: { en: "Sell a cash-secured put", es: "Vende una put con efectivo reservado" },
    b: { en: "Get paid to promise you will buy.", es: "Cobra por prometer que vas a comprar." },
  },
];

const FAQ: Item[] = [
  {
    t: { en: "Is any of this real?", es: "¿Algo de esto es real?" },
    b: {
      en: "No. The money is pretend, the companies are invented and a computer makes the prices. Nothing in the lab is investment advice.",
      es: "No. El dinero es ficticio, las empresas son inventadas y una computadora crea los precios. Nada en el laboratorio es un consejo de inversión.",
    },
  },
  {
    t: { en: "Is the lab in Spanish?", es: "¿El laboratorio está en español?" },
    b: {
      en: "Not yet. This page is in English and Spanish, and the lab itself is in English.",
      es: "Todavía no. Esta página está en inglés y español, pero el laboratorio está en inglés.",
    },
  },
  {
    t: { en: "Will my work be here tomorrow?", es: "¿Mi trabajo seguirá aquí mañana?" },
    b: {
      en: "Yes, on the same device and browser, unless its browsing data is cleared. On a library or shared computer, open Results and use Copy save code before you leave. Paste it on the next device to pick up where you stopped.",
      es: "Sí, en el mismo dispositivo y navegador, a menos que se borren sus datos de navegación. En una computadora de la biblioteca o compartida, abre Results y usa Copy save code antes de irte. Pégalo en el próximo dispositivo para seguir donde te quedaste.",
    },
  },
  {
    t: { en: "Someone else's work is on this computer. What do I do?", es: "En esta computadora está el trabajo de otra persona. ¿Qué hago?" },
    b: {
      en: "Open Results, find Start a new market, enter any number up to five digits and start. That erases the old account and gives you a fresh one.",
      es: "Abre Results, busca Start a new market, escribe cualquier número de hasta cinco cifras y empieza. Eso borra la cuenta anterior y te da una nueva.",
    },
  },
];

const GROUP: Text[] = [
  {
    en: "In the lab, open Results, then For instructors: make a class code.",
    es: "En el laboratorio, abre Results y luego For instructors: make a class code.",
  },
  {
    en: "Choose who sees shorting and options. A code ending in B stays on the basics. Any other code opens everything.",
    es: "Elige quién ve las ventas en corto y las opciones. Un código que termina en B se queda en lo básico. Cualquier otro código abre todo.",
  },
  {
    en: "Pick a type of market: steady, choppy, a crash, or a boom that goes bust. The group is not told which.",
    es: "Elige un tipo de mercado: estable, irregular, una caída o un auge que se desploma. El grupo no sabe cuál es.",
  },
  {
    en: "Give everyone the code. They all get the same prices and news, so you can compare decisions.",
    es: "Dale el código a todos. Todos reciben los mismos precios y noticias, así que pueden comparar decisiones.",
  },
  {
    en: "Ask each person to press Copy results and send you the summary.",
    es: "Pide a cada persona que presione Copy results y te envíe el resumen.",
  },
];

function Lessons({ items }: { items: Item[] }) {
  return (
    <ul className="mt-4 divide-y divide-ink-line">
      {items.map(({ t, b }) => (
        <li key={t.en} className="py-3.5">
          <h3 className="font-bold text-ink"><T {...t} /></h3>
          <p className="mt-1 leading-relaxed text-ink-soft"><T {...b} /></p>
        </li>
      ))}
    </ul>
  );
}

export default function PaperTradingPage() {
  return (
    <div className="container-x max-w-6xl py-12">
      <nav className="mb-5 text-sm text-ink-muted">
        <Link href="/#foundations" className="hover:text-ink"><T en="Foundations" es="Fundamentos" /></Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-ink">Paper Trading Lab</span>
      </nav>

      <div className="rounded-2xl bg-obsidian p-8 text-white sm:p-10">
        <h1 className="font-cinzel text-4xl font-bold leading-[1.05] sm:text-[52px]">Paper Trading Lab</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone-300">
          <T
            en="Learn how investing works by doing it with pretend money. Buy stocks and funds, try short selling and options, and see what can go wrong before any of your own money is involved."
            es="Aprende cómo funciona la inversión practicando con dinero ficticio. Compra acciones y fondos, prueba las ventas en corto y las opciones, y mira qué puede salir mal antes de usar tu propio dinero."
          />
        </p>
        {/* A plain link: the lab is a standalone page in /public, not a Next route. */}
        <a href={PAPER_TRADING_LAB_URL} className="btn-gold mt-8 inline-block">
          <T en="Open the lab" es="Abrir el laboratorio" />
        </a>
      </div>

      <section className="pt-14" aria-labelledby="pt-start">
        <h2 id="pt-start" className="text-3xl font-bold text-ink"><T en="How to start" es="Cómo empezar" /></h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {STEPS.map(({ t, b }, i) => (
            <li key={t.en} className="surface p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-obsidian font-bold text-brass-300">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-ink"><T {...t} /></h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft"><T {...b} /></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-5 pt-14 md:grid-cols-2">
        <div className="surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-ink"><T en="The basics" es="Lo básico" /></h2>
          <p className="mt-2 text-ink-soft"><T en="Start here, even if you came for options." es="Empieza aquí, aunque hayas venido por las opciones." /></p>
          <Lessons items={BASICS} />
        </div>
        <div className="surface p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-ink"><T en="Advanced" es="Avanzado" /></h2>
          <p className="mt-2 text-ink-soft"><T en="Open from the start. These trades can lose money faster." es="Abierto desde el principio. Con estas operaciones se puede perder dinero más rápido." /></p>
          <Lessons items={ADVANCED} />
        </div>
      </section>

      <section className="pt-14" aria-labelledby="pt-faq">
        <h2 id="pt-faq" className="text-3xl font-bold text-ink"><T en="Common questions" es="Preguntas comunes" /></h2>
        <div className="surface mt-6 divide-y divide-ink-line">
          {FAQ.map(({ t, b }) => (
            <details key={t.en} className="group p-5">
              <summary className="cursor-pointer list-none font-bold text-ink">
                <span aria-hidden="true" className="mr-2 inline-block text-brass-700 transition-transform group-open:rotate-90">›</span>
                <T {...t} />
              </summary>
              <p className="mt-3 max-w-3xl pl-5 leading-relaxed text-ink-soft"><T {...b} /></p>
            </details>
          ))}
        </div>
      </section>

      <section className="surface mt-14 p-6 sm:p-8" aria-labelledby="pt-group">
        <h2 id="pt-group" className="text-2xl font-bold text-ink"><T en="Using it with a group" es="Para usarlo con un grupo" /></h2>
        <ol className="mt-4 max-w-3xl list-decimal space-y-2 pl-6 leading-relaxed text-ink-soft marker:font-bold">
          {GROUP.map((g) => <li key={g.en}><T {...g} /></li>)}
        </ol>
      </section>
    </div>
  );
}
