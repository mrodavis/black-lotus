/**
 * What the Academy offers, as shown on the home page and course pages.
 *
 * Trade tracks are the four launch tracks on theblacklotusfoundation.org.
 * Foundations are the courses carried over from the BEOC Digital Skills
 * Portal, plus Career Readiness, which was written for Black Lotus.
 *
 * `status` is honest: a course is "open" only when its lessons are written
 * and checked. Everything else says "coming-soon" and is not linked.
 */
export type CourseStatus = "open" | "coming-soon";

export interface CatalogItem {
  code: string;
  title: string;
  es: string;
  description: string;
  esDescription: string;
  href: string;
  status: CourseStatus;
}

export const tradeTracks: CatalogItem[] = [
  {
    code: "CON",
    title: "Construction Core",
    es: "Construcción Básica",
    description:
      "Site safety, hand and power tools, reading a set of plans, and carpentry and framing basics: the ground floor of every building trade.",
    esDescription:
      "Seguridad en la obra, herramientas manuales y eléctricas, lectura de planos, y carpintería y estructura básicas: la base de todos los oficios de construcción.",
    href: "/learning-paths/programs/construction-core",
    status: "open",
  },
  {
    code: "MEP",
    title: "Electrical, Plumbing & HVAC",
    es: "Electricidad, Plomería y HVAC",
    description:
      "The licensed mechanical trades: electrical fundamentals and code basics, residential plumbing, HVAC and EPA 608 prep, and service calls.",
    esDescription:
      "Los oficios mecánicos con licencia: fundamentos de electricidad y código, plomería residencial, HVAC y preparación para EPA 608, y llamadas de servicio.",
    href: "/learning-paths/programs/electrical-plumbing-hvac",
    status: "open",
  },
  {
    code: "CDL",
    title: "CDL & Logistics",
    es: "CDL y Logística",
    description:
      "CDL permit prep, the pre-trip inspection, route planning for trucks, and hauling and junk removal operations.",
    esDescription:
      "Preparación para el permiso CDL, la inspección previa al viaje, rutas para camiones, y operaciones de acarreo y recogida de escombros.",
    href: "/learning-paths/programs/cdl-logistics",
    status: "open",
  },
  {
    code: "WSL",
    title: "Welding & Solar Install",
    es: "Soldadura e Instalación Solar",
    description:
      "Welding safety and processes, metal fabrication basics, solar PV fundamentals, and rooftop install safety.",
    esDescription:
      "Seguridad y procesos de soldadura, fabricación de metal básica, fundamentos de energía solar fotovoltaica, y seguridad en instalaciones en techos.",
    href: "/learning-paths/programs/welding-solar",
    status: "open",
  },
];

export const foundations: CatalogItem[] = [
  {
    code: "OSHA",
    title: "OSHA 30 w/ Site Safety and Flagging",
    es: "OSHA 30 con Seguridad y Señalización",
    description:
      "Get ready for the OSHA 30-Hour Construction course: worker rights, the Focus Four hazards, hazard communication, PPE, and work zone flagging.",
    esDescription:
      "Prepárate para el curso OSHA de 30 horas para construcción: derechos del trabajador, los cuatro peligros principales, comunicación de peligros, EPP y señalización en zonas de trabajo.",
    href: "/learning-paths/programs/osha-30",
    status: "open",
  },
  {
    code: "SGT",
    title: "Security Guard Training",
    es: "Capacitación de Guardia de Seguridad",
    description:
      "Get ready for New York security guard training: the limits of a guard's authority, observe and report, incident reports that hold up, and de-escalation.",
    esDescription:
      "Prepárate para la capacitación de guardia de seguridad en Nueva York: los límites de la autoridad de un guardia, observar e informar, informes de incidentes sólidos y cómo calmar situaciones.",
    href: "/learning-paths/programs/security-guard",
    status: "open",
  },
  {
    code: "CR",
    title: "Career Readiness",
    es: "Preparación Profesional",
    description:
      "Resumes, applications and interviews for the trades, including how background checks work and what NYC's Fair Chance Act protects.",
    esDescription:
      "Currículums, solicitudes y entrevistas para los oficios, incluido cómo funcionan las verificaciones de antecedentes y qué protege la Ley de Oportunidad Justa de NYC.",
    href: "/learning-paths/programs/career-readiness",
    status: "open",
  },
  {
    code: "ENT",
    title: "Entrepreneurship Lab",
    es: "Laboratorio de Emprendimiento",
    description:
      "Turn a trade into a business: test an idea, find customers, price for profit, handle taxes, register and protect it, choose the right apps, and manage projects.",
    esDescription:
      "Convierte un oficio en un negocio: prueba una idea, consigue clientes, pon precios con ganancia, maneja los impuestos, registra y protege tu negocio, elige las aplicaciones adecuadas y administra proyectos.",
    href: "/learning-paths/programs/entrepreneurship-lab",
    status: "open",
  },
  {
    code: "PT",
    title: "Paper Trading Lab",
    es: "Laboratorio de Inversión",
    description:
      "Learn investing with pretend money: stocks, funds, short selling and options in ten short lessons, with time you can fast-forward.",
    esDescription:
      "Aprende a invertir con dinero ficticio: acciones, fondos, ventas en corto y opciones en diez lecciones cortas, con un tiempo que puedes adelantar.",
    href: "/paper-trading",
    status: "open",
  },
  {
    code: "WS",
    title: "Workspace Simulator",
    es: "Simulador de Oficina",
    description:
      "Run Harborline's front office in real working software: a job board, a CRM, an inbox and a calendar, with eight graded scenarios and feedback on every step.",
    esDescription:
      "Maneja la oficina de Harborline en software de trabajo real: un tablero de trabajos, un CRM, una bandeja de entrada y un calendario, con ocho escenarios calificados y comentarios en cada paso.",
    href: "/workspace-simulator",
    status: "open",
  },
  {
    code: "TYP",
    title: "Typing Lab",
    es: "Laboratorio de Mecanografía",
    description:
      "Learn to type without looking, key by key, then build speed with timed tests and work-order data entry drills.",
    esDescription:
      "Aprende a escribir sin mirar el teclado, tecla por tecla, y gana velocidad con pruebas cronometradas y ejercicios de órdenes de trabajo.",
    href: "/typing-lab",
    status: "open",
  },
  {
    code: "GW",
    title: "Google Workspace",
    es: "Google Workspace",
    description:
      "Drive, Docs, Sheets, Slides, Gmail, Calendar and Meet the way small businesses use them, with practice simulations.",
    esDescription:
      "Drive, Docs, Sheets, Slides, Gmail, Calendar y Meet como los usan los pequeños negocios, con simulaciones de práctica.",
    href: "/learning-paths/google-workspace",
    status: "open",
  },
  {
    code: "MO",
    title: "Microsoft Office",
    es: "Microsoft Office",
    description:
      "Word, Excel, PowerPoint, Outlook, Teams and OneDrive, practiced on the paperwork a contracting company runs on: estimates, schedules, timesheets.",
    esDescription:
      "Word, Excel, PowerPoint, Outlook, Teams y OneDrive, practicados con los documentos de una empresa contratista: presupuestos, horarios y hojas de horas.",
    href: "/learning-paths/ms-office",
    status: "open",
  },
  {
    code: "OAP",
    title: "Office Administrative Professional",
    es: "Profesional Administrativo de Oficina",
    description:
      "Run the office side of a trades business: dispatch, scheduling, customer email, records and the cloud tools behind them.",
    esDescription:
      "Maneja la oficina de un negocio de oficios: despacho, programación, correo con clientes, registros y las herramientas en la nube detrás de todo.",
    href: "/learning-paths/office-assistant",
    status: "open",
  },
];

export const allCourses = [...tradeTracks, ...foundations];

export function catalogEntry(href: string) {
  return allCourses.find((c) => c.href === href);
}
