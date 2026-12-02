import { techFoundationsModules } from "./tech-foundations";
import { officeAppsModules } from "./office-apps";
import { introDatabaseModules } from "./intro-database";
import { modernOfficeModules } from "./modern-office";

/** Copy for the Office Administrative Professional course pages, in English and Spanish. */

export type Bi = { en: string; es: string };

export type OapCourseKey = "tech-foundations" | "office-apps" | "intro-database" | "modern-office";

type ModuleLike = {
  moduleNumber: number;
  moduleSlug: string;
  title: string;
  description: string;
  emoji?: string;
  lessons: unknown[];
  estimatedMinutes?: number;
};

export type OapCoursePage = {
  key: OapCourseKey;
  name: Bi;
  monogram: string;
  tone: "blue" | "green" | "violet" | "amber";
  intro: Bi;
  /** Landing-page card text. */
  blurb: Bi;
  modules: ModuleLike[];
  needs: Bi[];
};

export const oapCourses: OapCoursePage[] = [
  {
    key: "tech-foundations",
    name: { en: "Technology Foundations", es: "Fundamentos de tecnología" },
    monogram: "TF",
    tone: "blue",
    intro: {
      en: "Windows, files and folders, the web, email, typing, office hardware, the cloud and cybersecurity: the computer skills a construction office expects from day one.",
      es: "Windows, archivos y carpetas, la web, el correo, mecanografía, equipos de oficina, la nube y ciberseguridad: las habilidades de computación que una oficina de construcción espera desde el primer día.",
    },
    blurb: {
      en: "Computer basics, email, typing, the cloud and keeping customer information safe.",
      es: "Computación básica, correo, mecanografía, la nube y la protección de la información de clientes.",
    },
    modules: techFoundationsModules,
    needs: [
      { en: "A computer with a web browser", es: "Una computadora con navegador web" },
      { en: "Optional: Windows 11. Every lesson also has a Challenge Lab that runs in the browser.", es: "Opcional: Windows 11. Cada lección también tiene un Challenge Lab que funciona en el navegador." },
    ],
  },
  {
    key: "office-apps",
    name: { en: "Office Productivity Applications", es: "Aplicaciones de productividad" },
    monogram: "OA",
    tone: "green",
    intro: {
      en: "Word, Excel, PowerPoint, Outlook, Access and Google Workspace, practiced on the letters, budgets, schedules and records of a contracting company.",
      es: "Word, Excel, PowerPoint, Outlook, Access y Google Workspace, practicados con las cartas, presupuestos, horarios y registros de una empresa contratista.",
    },
    blurb: {
      en: "Word, Excel, PowerPoint, Outlook, Access and Google Workspace for daily office work.",
      es: "Word, Excel, PowerPoint, Outlook, Access y Google Workspace para el trabajo diario de oficina.",
    },
    modules: officeAppsModules,
    needs: [
      { en: "Basic computer skills, or Technology Foundations first", es: "Conocimientos básicos de computación, o primero Fundamentos de tecnología" },
      { en: "Optional: Microsoft 365. Every lesson also has practice in the browser.", es: "Opcional: Microsoft 365. Cada lección también tiene práctica en el navegador." },
    ],
  },
  {
    key: "intro-database",
    name: { en: "Managing Office Data", es: "Manejo de datos de oficina" },
    monogram: "DB",
    tone: "amber",
    intro: {
      en: "Organize, manage and protect the data that keeps a construction office running, from Excel data tables to Access databases, queries, forms and reports.",
      es: "Organiza, maneja y protege los datos que mantienen funcionando una oficina de construcción, desde tablas de Excel hasta bases de datos de Access, consultas, formularios e informes.",
    },
    blurb: {
      en: "Spreadsheets that hold up, Access databases, and the rules for keeping records.",
      es: "Hojas de cálculo confiables, bases de datos de Access y las reglas para guardar registros.",
    },
    modules: introDatabaseModules,
    needs: [
      { en: "Excel basics (Office Productivity Applications covers them)", es: "Conocimientos básicos de Excel (los cubre Aplicaciones de productividad)" },
      { en: "Optional: Microsoft Access, Windows only. The practice simulations work in any browser.", es: "Opcional: Microsoft Access, solo Windows. Las simulaciones de práctica funcionan en cualquier navegador." },
    ],
  },
  {
    key: "modern-office",
    name: { en: "Cloud Technology with AI", es: "Tecnología en la nube con IA" },
    monogram: "AI",
    tone: "violet",
    intro: {
      en: "Where computing actually happens, on the machine in front of you and in someone else's data center, then the cloud tools, scheduling, project tracking, CRM and AI of a modern office.",
      es: "Dónde ocurre realmente la computación, en la máquina frente a ti y en el centro de datos de otra empresa, y luego las herramientas en la nube, la agenda, el seguimiento de proyectos, el CRM y la IA de una oficina moderna.",
    },
    blurb: {
      en: "Cloud services, networks, file management, AI tools and using them responsibly.",
      es: "Servicios en la nube, redes, manejo de archivos, herramientas de IA y su uso responsable.",
    },
    modules: modernOfficeModules,
    needs: [
      { en: "A computer with a web browser", es: "Una computadora con navegador web" },
      { en: "Never practice with real customer information. Use the fictional Harborline Builders examples.", es: "Nunca practiques con información real de clientes. Usa los ejemplos ficticios de Harborline Builders." },
    ],
  },
];

export const oapCourse = (key: OapCourseKey) => oapCourses.find((c) => c.key === key)!;
