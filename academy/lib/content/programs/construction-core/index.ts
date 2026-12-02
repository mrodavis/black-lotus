import { Program } from "@/types/program";
import { m1 } from "./module1";
import { m2 } from "./module2";
import { m3 } from "./module3";
import { m4 } from "./module4";

/**
 * Construction Core: the first Black Lotus Academy trade track.
 *
 * Written for Black Lotus in December 2026. Facts are checked against the
 * sources listed at the top of each module file. Scenarios follow a
 * first-year laborer at Harborline Builders, a fictional general contractor
 * on Long Island.
 */
export const constructionCore: Program = {
  slug: "construction-core",
  group: "Trade Tracks",
  code: "CON",
  title: "Construction Core",
  shortTitle: "Construction Core",
  esTitle: "Construcción Básica",
  esShortTitle: "Construcción Básica",
  icon: "🏗️",
  accent: "from-stone-800 to-stone-950",
  description:
    "Site safety, tools and materials, reading a set of plans, and carpentry and framing basics: the ground floor of every building trade.",
  esDescription:
    "Seguridad en la obra, herramientas y materiales, lectura de planos, y carpintería y estructura básicas: la base de todos los oficios de construcción.",
  overview:
    "Every building trade starts in the same place: a laborer who shows up ready, works safely, can read a tape and a drawing, and understands how a building goes together. This track follows a first-year laborer through those first months on a residential job. It won't replace time on site, but it means you arrive knowing the words, the numbers and the safety rules, so the people training you can spend their time on the work.",
  outcomes: [
    "Show up to a site with the right PPE and paperwork, and know who you answer to",
    "Set up a ladder correctly and recognize unsafe scaffolds, edges and floor openings",
    "Explain how silica dust, noise, lifting and heat are controlled",
    "Read a tape measure to 1/16 inch and check a layout for square",
    "Use hand and power tools safely, including saws and nail guns",
    "Order and identify lumber, sheet goods and nails",
    "Find any sheet in a set of plans and read scale, dimensions, sections and schedules",
    "Name every member of a framed wall and explain what it does",
    "Lay out, assemble, square, raise and brace a wall",
    "Frame openings to the rough opening and check work for plumb, level and square",
  ],
  careerRoles: [
    "Construction laborer",
    "Carpenter's helper",
    "Pre-apprentice in a carpentry or general construction program",
    "Framing crew member",
  ],
  credentialNote:
    "This track is free, self-paced preparation for entry-level construction work. It is not an apprenticeship and does not issue any license, card or certificate. Many carpenters learn the trade through a registered apprenticeship, union or open shop, that combines paid on-the-job training with classroom hours. In New York City, many job sites also require a Site Safety Training (SST) card from a DOB-registered provider, and most contractors want to see an OSHA 10 or OSHA 30 card. Use this track to walk into that training, or your first day on site, already knowing the basics. Building codes and site rules change and vary by town; the plans, your foreman and the local building department are always the authority.",
  relatedCertifications: [
    {
      name: "OSHA 10 or OSHA 30 Construction card",
      body: "OSHA-authorized trainers and OSHA-accepted online providers",
      note: "Requires the full authorized course. The Academy's OSHA 30 prep course covers the concepts.",
    },
    {
      name: "NYC Site Safety Training (SST) card",
      body: "NYC Department of Buildings, through DOB-registered providers",
      note: "Worker card: 40 hours. Supervisor card: 62 hours. Valid five years. Required on NYC sites with a Construction Superintendent, Site Safety Coordinator or Site Safety Manager.",
    },
    {
      name: "Registered apprenticeship",
      body: "New York State Department of Labor and sponsoring unions or contractors",
      note: "The main path to journey-level carpentry: paid work plus classroom training over several years.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "first-day-on-site",
      title: "Your first day on site",
      esTitle: "Tu primer día en la obra",
      emoji: "🦺",
      description:
        "What to bring, who's in charge, SST cards, ladders, scaffolds, floor openings, silica, noise, lifting and heat.",
      esDescription:
        "Qué llevar, quién manda, tarjetas SST, escaleras, andamios, aberturas en el piso, sílice, ruido, cómo levantar peso y el calor.",
      lessons: m1,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "The PPE and paperwork you need before you walk through the gate",
        "Who runs the site and who you answer to",
        "Ladder setup by the numbers: 4 to 1, and 3 feet above the landing",
        "Fall protection heights for general work and for scaffolds",
        "How silica dust, noise, lifting and heat are controlled",
      ],
      scenario:
        "You start Monday as a laborer at a three-story job in Hempstead. You've never worked a site, you don't know what to bring, and the first thing you're asked to do is carry a box of nails up a ladder that's set up wrong.",
    },
    {
      moduleNumber: 2,
      moduleSlug: "tools-and-materials",
      title: "Tools and materials",
      esTitle: "Herramientas y materiales",
      emoji: "🔨",
      description:
        "Reading a tape to the sixteenth, checking for square, using saws and nail guns safely, and the language of a lumber order.",
      esDescription:
        "Leer una cinta métrica al dieciseisavo, comprobar escuadra, usar sierras y pistolas de clavos con seguridad, y el lenguaje de un pedido de madera.",
      lessons: m2,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "Reading and saying measurements the way a crew does",
        "Squaring with 3-4-5 and matching diagonals",
        "Pre-use tool checks, GFCI protection, kickback and nail gun triggers",
        "Nominal and actual lumber sizes, grade stamps, sheet goods and nail sizes",
      ],
      scenario:
        "A journeyman calls down for \"fourteen and a half, short,\" hands you a saw with its guard wedged open, and sends you to the lumber yard with an order you can't decode.",
    },
    {
      moduleNumber: 3,
      moduleSlug: "blueprint-reading",
      title: "Blueprint reading",
      esTitle: "Lectura de planos",
      emoji: "📐",
      description:
        "How a set of plans is organized, scale and dimensions, and how plans, elevations, sections and schedules work together.",
      esDescription:
        "Cómo se organiza un juego de planos, escala y medidas, y cómo trabajan juntos las plantas, alzados, cortes y tablas.",
      lessons: m3,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Finding any sheet from the drawing index and reading a title block",
        "Building from the current revision",
        "Architectural scales and why you build from written dimensions",
        "Following callouts and tags to sections and schedules",
      ],
      scenario:
        "The super hands you a 40-sheet set and asks for the window schedule and the second-floor framing plan. Then a carpenter asks how high a window sits, and the floor plan doesn't say.",
    },
    {
      moduleNumber: 4,
      moduleSlug: "carpentry-and-framing",
      title: "Carpentry and framing basics",
      esTitle: "Carpintería y estructura básicas",
      emoji: "🪚",
      description:
        "The parts of a framed wall, layout at 16 inches on center, building and squaring a wall, rough openings and sheathing.",
      esDescription:
        "Las partes de una pared estructural, trazado a 16 pulgadas entre centros, cómo armar y escuadrar una pared, aberturas y revestimiento.",
      lessons: m4,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "Kings, jacks, headers, cripples and why the top plate is doubled",
        "Laying out plates so sheathing breaks on stud centers",
        "Squaring a wall on the deck and raising it safely",
        "Framing to the rough opening and checking plumb, level and square",
      ],
      scenario:
        "A journeyman calls out \"a king, two jacks, the header and three cripples,\" then hands you two plates to lay out and lets you frame your first window opening.",
    },
  ],
};
