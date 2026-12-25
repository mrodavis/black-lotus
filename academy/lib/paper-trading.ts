/**
 * The Paper Trading Lab: a self-contained page at public/paper-trading/lab.html,
 * shared with BEOC Digital. On its <html> tag, data-site="lotus" sets the Black
 * Lotus look and opens every lesson from the start, and data-account is where a
 * signed-in mentee's finished lessons are saved. Only finished lessons are
 * sent, never trades. data-lang-key is where this site keeps the visitor's
 * language, so the lab opens in English or Spanish to match (lib/i18n.tsx).
 */
export const PAPER_TRADING_LAB_URL = "/paper-trading/lab.html";

export type Text = { en: string; es: string };
export type Item = { t: Text; b: Text };
/** `id` matches the lesson's id inside lab.html, and is part of what gets saved. Don't change one. */
export type LabLesson = Item & { id: string };

export const BASICS: LabLesson[] = [
  {
    id: "stock",
    t: { en: "Buy a stock", es: "Compra una acción" },
    b: { en: "What a share is, and the most you can lose on one.", es: "Qué es una acción y lo máximo que puedes perder con ella." },
  },
  {
    id: "order",
    t: { en: "Use limit and stop orders", es: "Usa órdenes límite y stop" },
    b: {
      en: "Set the price you will accept, and see why a stop is not a promise.",
      es: "Fija el precio que aceptas y descubre por qué una orden stop no es una garantía.",
    },
  },
  {
    id: "fund",
    t: { en: "Invest in a fund", es: "Invierte en un fondo" },
    b: { en: "Own many investments at once, and find out what fees take.", es: "Ten muchas inversiones a la vez y descubre cuánto se llevan las comisiones." },
  },
  {
    id: "auto",
    t: { en: "Invest on a schedule", es: "Invierte cada mes" },
    b: {
      en: "Put in the same amount every month without guessing the best day.",
      es: "Pon la misma cantidad cada mes sin adivinar cuál es el mejor día.",
    },
  },
  {
    id: "mix",
    t: { en: "Spread your risk", es: "Reparte el riesgo" },
    b: { en: "Keep one bad company from sinking your account.", es: "Evita que una sola empresa hunda tu cuenta." },
  },
];

export const ADVANCED: LabLesson[] = [
  {
    id: "short",
    t: { en: "Short a stock", es: "Vende en corto" },
    b: { en: "Profit when a price falls, with a loss that has no limit.", es: "Gana cuando un precio baja, con una pérdida que no tiene límite." },
  },
  {
    id: "call",
    t: { en: "Buy a call option", es: "Compra una opción call" },
    b: { en: "Pay for the right to buy at a set price.", es: "Paga por el derecho de comprar a un precio fijo." },
  },
  {
    id: "put",
    t: { en: "Protect shares with a put", es: "Protege tus acciones con una put" },
    b: { en: "Use an option like insurance.", es: "Usa una opción como si fuera un seguro." },
  },
  {
    id: "cc",
    t: { en: "Sell a covered call", es: "Vende una call cubierta" },
    b: { en: "Get paid now and give up some of the upside.", es: "Cobra ahora y renuncia a parte de la ganancia." },
  },
  {
    id: "csp",
    t: { en: "Sell a cash-secured put", es: "Vende una put con efectivo reservado" },
    b: { en: "Get paid to promise you will buy.", es: "Cobra por prometer que vas a comprar." },
  },
];
