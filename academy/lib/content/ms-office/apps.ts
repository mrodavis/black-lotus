import { officeApps } from "./index";

/** Copy for the seven Microsoft Office course pages, in English and Spanish. */

export type Bi = { en: string; es: string };

export type OfficeAppKey = keyof typeof officeApps;

export type OfficeAppPage = {
  key: OfficeAppKey;
  name: string;
  monogram: string;
  tone: "blue" | "green" | "violet" | "amber";
  intro: Bi;
  /** Landing-page card text. */
  blurb: Bi;
  note?: { title: Bi; body: Bi[] };
  needs: Bi[];
};

export const officeAppPages: OfficeAppPage[] = [
  {
    key: "word",
    name: "Microsoft Word",
    monogram: "W",
    tone: "blue",
    intro: {
      en: "Estimates, letters, flyers, job sheets and procedures: the documents a contracting office sends out every day, from first page to certification-level skills.",
      es: "Presupuestos, cartas, volantes, hojas de trabajo y procedimientos: los documentos que una oficina de construcción envía cada día, desde la primera página hasta el nivel de certificación.",
    },
    blurb: {
      en: "Professional documents, formatting, tables, mail merge and working together on one file.",
      es: "Documentos profesionales, formato, tablas, combinación de correspondencia y trabajo en equipo en un mismo archivo.",
    },
    needs: [
      { en: "Basic computer skills", es: "Conocimientos básicos de computación" },
      { en: "Optional: Microsoft Word (Microsoft 365 or Office 2024). Every lesson also has practice in the browser.", es: "Opcional: Microsoft Word (Microsoft 365 u Office 2024). Cada lección también tiene práctica en el navegador." },
    ],
  },
  {
    key: "excel",
    name: "Microsoft Excel",
    monogram: "X",
    tone: "green",
    intro: {
      en: "Material lists, job budgets, crew schedules and supply orders, from spreadsheet basics to formulas, charts and PivotTables.",
      es: "Listas de materiales, presupuestos de obra, horarios de cuadrillas y pedidos de suministros, desde lo básico hasta fórmulas, gráficos y tablas dinámicas.",
    },
    blurb: {
      en: "Formulas, budgets, charts, PivotTables and the spreadsheets a job runs on.",
      es: "Fórmulas, presupuestos, gráficos, tablas dinámicas y las hojas de cálculo de cada obra.",
    },
    needs: [
      { en: "Basic computer skills", es: "Conocimientos básicos de computación" },
      { en: "Optional: Microsoft Excel (Microsoft 365 or Office 2024). Every lesson also has practice in the browser.", es: "Opcional: Microsoft Excel (Microsoft 365 u Office 2024). Cada lección también tiene práctica en el navegador." },
    ],
  },
  {
    key: "access",
    name: "Microsoft Access",
    monogram: "A",
    tone: "violet",
    intro: {
      en: "Build a real customer and job database instead of a spreadsheet that has outgrown itself: tables, relationships, queries and SQL, forms and reports.",
      es: "Crea una base de datos real de clientes y trabajos en lugar de una hoja de cálculo que ya no da más: tablas, relaciones, consultas y SQL, formularios e informes.",
    },
    blurb: {
      en: "Table design, relationships, queries and SQL, and the forms and reports people use.",
      es: "Diseño de tablas, relaciones, consultas y SQL, y los formularios e informes que la gente usa.",
    },
    note: {
      title: { en: "Before you start", es: "Antes de empezar" },
      body: [
        {
          en: "Access runs only on Windows. It comes with Microsoft 365 Apps for business and enterprise and with Office Professional. There is no Mac version and no full browser version, so check which edition you have. The practice simulations work in any browser.",
          es: "Access solo funciona en Windows. Viene con Microsoft 365 Apps para empresas y con Office Professional. No hay versión para Mac ni una versión completa en el navegador, así que revisa qué edición tienes. Las simulaciones de práctica funcionan en cualquier navegador.",
        },
      ],
    },
    needs: [
      { en: "Optional: Microsoft Access (Microsoft 365 or Office 2024), Windows only", es: "Opcional: Microsoft Access (Microsoft 365 u Office 2024), solo Windows" },
      { en: "Paper for the design exercises. The first one is done away from the computer.", es: "Papel para los ejercicios de diseño. El primero se hace lejos de la computadora." },
    ],
  },
  {
    key: "powerpoint",
    name: "Microsoft PowerPoint",
    monogram: "P",
    tone: "amber",
    intro: {
      en: "Build clear slides for customers, crews and the office: layouts, themes, pictures, charts, animation and running a show.",
      es: "Crea diapositivas claras para clientes, cuadrillas y la oficina: diseños, temas, imágenes, gráficos, animación y presentaciones.",
    },
    blurb: {
      en: "Slide design, pictures and charts, and presenting with confidence.",
      es: "Diseño de diapositivas, imágenes y gráficos, y presentar con confianza.",
    },
    needs: [
      { en: "Basic computer skills", es: "Conocimientos básicos de computación" },
      { en: "Optional: Microsoft PowerPoint (Microsoft 365 or Office 2024). Every lesson also has practice in the browser.", es: "Opcional: Microsoft PowerPoint (Microsoft 365 u Office 2024). Cada lección también tiene práctica en el navegador." },
    ],
  },
  {
    key: "outlook",
    name: "Microsoft Outlook",
    monogram: "O",
    tone: "blue",
    intro: {
      en: "Email, calendar, contacts and tasks the way a busy contracting office uses them: professional messages, a shared inbox under control, meetings across a team, and customer information kept safe.",
      es: "Correo, calendario, contactos y tareas como los usa una oficina de construcción con mucho trabajo: mensajes profesionales, un buzón compartido en orden, reuniones del equipo e información de clientes protegida.",
    },
    blurb: {
      en: "Professional email, calendar, contacts, tasks and a busy inbox under control.",
      es: "Correo profesional, calendario, contactos, tareas y un buzón con mucho movimiento en orden.",
    },
    note: {
      title: { en: "Which Outlook does this course teach?", es: "¿Qué Outlook enseña este curso?" },
      body: [
        {
          en: "The new Outlook for Windows, which looks and works almost the same as Outlook on the web. Where classic Outlook (the desktop app with a File tab) works differently, the lesson tells you.",
          es: "El nuevo Outlook para Windows, que se ve y funciona casi igual que Outlook en la web. Cuando el Outlook clásico (la aplicación con la pestaña Archivo) funciona distinto, la lección te lo dice.",
        },
        {
          en: "Certification: the Microsoft Office Specialist Outlook exam Certiport currently lists is Outlook Associate (Office 2019), exam MO-400, which is based on classic Outlook.",
          es: "Certificación: el examen de Outlook de Microsoft Office Specialist que Certiport ofrece hoy es Outlook Associate (Office 2019), examen MO-400, basado en el Outlook clásico.",
        },
      ],
    },
    needs: [
      { en: "Nothing to install: every lesson has practice simulations that run in the browser", es: "Nada que instalar: cada lección tiene simulaciones de práctica que funcionan en el navegador" },
      { en: "Never practice with real customer information. Use the fictional Harborline Builders examples.", es: "Nunca practiques con información real de clientes. Usa los ejemplos ficticios de Harborline Builders." },
    ],
  },
  {
    key: "teams",
    name: "Microsoft Teams",
    monogram: "T",
    tone: "violet",
    intro: {
      en: "Chats, channels, meetings and shared files for a crew and an office that are rarely in the same place.",
      es: "Chats, canales, reuniones y archivos compartidos para una cuadrilla y una oficina que casi nunca están en el mismo lugar.",
    },
    blurb: {
      en: "Chats, channels, meetings and shared files in one place.",
      es: "Chats, canales, reuniones y archivos compartidos en un solo lugar.",
    },
    note: {
      title: { en: "How you will practice", es: "Cómo vas a practicar" },
      body: [
        {
          en: "Every lesson has a practice simulation and a Challenge Lab: a working copy of Teams at Harborline Builders, a fictional contracting company. Your Challenge Lab results page is what you hand in.",
          es: "Cada lección tiene una simulación de práctica y un Challenge Lab: una copia funcional de Teams en Harborline Builders, una empresa contratista ficticia. La página de resultados del Challenge Lab es lo que entregas.",
        },
      ],
    },
    needs: [
      { en: "A computer with a web browser", es: "Una computadora con navegador web" },
      { en: "Optional: Microsoft Teams through a work or school account, or the free version", es: "Opcional: Microsoft Teams con una cuenta de trabajo o escuela, o la versión gratuita" },
    ],
  },
  {
    key: "onedrive",
    name: "Microsoft OneDrive",
    monogram: "OD",
    tone: "blue",
    intro: {
      en: "Keep job files safe and easy to share: cloud storage, syncing, sharing with the right permission, version history and getting files back.",
      es: "Mantén los archivos de cada obra seguros y fáciles de compartir: almacenamiento en la nube, sincronización, compartir con el permiso correcto, historial de versiones y recuperar archivos.",
    },
    blurb: {
      en: "Cloud storage, sharing with the right permission, version history and recovery.",
      es: "Almacenamiento en la nube, compartir con el permiso correcto, historial de versiones y recuperación.",
    },
    needs: [
      { en: "Basic computer and web browser skills", es: "Conocimientos básicos de computadora y navegador" },
      { en: "Optional: a work or school Microsoft 365 account for the real-OneDrive challenges. The simulations work without one.", es: "Opcional: una cuenta de Microsoft 365 de trabajo o escuela para los retos en OneDrive real. Las simulaciones funcionan sin ella." },
    ],
  },
];

export const officeAppPage = (key: OfficeAppKey) => officeAppPages.find((a) => a.key === key)!;
