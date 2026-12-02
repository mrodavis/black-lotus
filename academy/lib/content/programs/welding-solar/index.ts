import { Program } from "@/types/program";

/**
 * Welding & Solar Install — OUTLINE. Lessons are not written yet.
 *
 * Checked December 2026: NABCEP Associate Program page
 * (nabcep.org/certifications/associate-program): PV Associate is the
 * entry-level credential, earned by exam; eligibility through a registered
 * training provider course, six months of related full-time work, or the
 * older Entry Level Achievement Award.
 */
export const weldingSolar: Program = {
  slug: "welding-solar",
  group: "Trade Tracks",
  code: "WSL",
  title: "Welding & Solar Install",
  shortTitle: "Welding & Solar",
  esTitle: "Soldadura e Instalación Solar",
  esShortTitle: "Soldadura y Solar",
  icon: "🔥",
  accent: "from-stone-800 to-stone-950",
  description:
    "Welding safety and processes, metal fabrication basics, solar PV fundamentals, and rooftop install safety.",
  esDescription:
    "Seguridad y procesos de soldadura, fabricación de metal básica, fundamentos de energía solar fotovoltaica, y seguridad en instalaciones en techos.",
  overview:
    "Two trades that share a job site more often than people think: fabricators build the racking and steel, and installers put the panels on it. Welding is learned with a hood on in a booth, so this track covers what you need before you strike an arc. The solar half covers how a PV system makes and moves power and how to work safely on a roof.",
  outcomes: [
    "Name the common welding processes and where each is used",
    "Set up a safe welding area: fumes, fire watch and eye protection",
    "Read a simple fabrication drawing and cut list",
    "Explain how a PV array, inverter and service panel connect",
    "Plan fall protection for rooftop work",
  ],
  careerRoles: ["Welder's helper", "Fabrication shop helper", "Solar installer", "Racking installer"],
  credentialNote:
    "This track is being written. When it opens it will be concept preparation only. Welding certifications are performance tests: you weld a test plate that is inspected or bent. The NABCEP PV Associate is an entry-level solar credential earned by exam, after a course with a NABCEP-registered training provider or six months of related work. Connecting an array to a building's electrical system is electrical work, which in most places requires a licensed electrician.",
  relatedCertifications: [
    {
      name: "NABCEP PV Associate",
      body: "North American Board of Certified Energy Practitioners",
      note: "Entry-level exam. Eligible through a registered training provider's course or six months of related full-time work.",
    },
    {
      name: "Welder performance qualification",
      body: "American Welding Society and employer test programs",
      note: "A hands-on test weld, not a written exam.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "welding-safety-processes",
      title: "Welding safety and processes",
      esTitle: "Seguridad y procesos de soldadura",
      emoji: "🔥",
      description: "Stick, MIG, TIG and flux-core; fumes, burns, arc flash and fire watch.",
      esDescription: "Electrodo, MIG, TIG y núcleo fundente; humos, quemaduras, destello del arco y vigilancia contra incendios.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 2,
      moduleSlug: "metal-fabrication",
      title: "Metal fabrication basics",
      esTitle: "Fabricación de metal básica",
      emoji: "📐",
      description: "Measuring, cutting and fitting steel, weld symbols, and reading a shop drawing.",
      esDescription: "Medir, cortar y ajustar acero, símbolos de soldadura y lectura de planos de taller.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 3,
      moduleSlug: "solar-pv-fundamentals",
      title: "Solar PV fundamentals",
      esTitle: "Fundamentos de energía solar fotovoltaica",
      emoji: "☀️",
      description: "How panels make power, strings and inverters, and how an array ties into the house.",
      esDescription: "Cómo los paneles generan energía, cadenas e inversores, y cómo se conecta el sistema a la casa.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 4,
      moduleSlug: "rooftop-install",
      title: "Rooftop install and safety",
      esTitle: "Instalación en techos y seguridad",
      emoji: "🏠",
      description: "Fall protection, ladders, roof anchors, racking and moving panels on a roof.",
      esDescription: "Protección contra caídas, escaleras, anclajes de techo, estructuras de montaje y cómo mover paneles en un techo.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
  ],
};
