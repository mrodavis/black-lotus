import { Program } from "@/types/program";
import { m1 } from "./module1";
import { m2 } from "./module2";
import { m3 } from "./module3";
import { m4 } from "./module4";

/**
 * Welding & Solar Install: the fabrication and solar track.
 *
 * Written for Black Lotus in December 2026. Facts are checked against the
 * sources listed at the top of each module file. Scenarios follow a helper
 * in the fabrication shop and on the solar install crew at Harborline
 * Builders, a fictional contractor on Long Island.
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
    "Two trades that share a job site more often than people think: fabricators build the racking and steel, and installers put the panels on it. Welding is learned with a hood on in a booth, so this track covers what you need before you strike an arc: the processes, the hazards, the drawings and the shop habits. The solar half covers how a PV system makes and moves power, why it stays live in daylight, and how to work safely on a roof.",
  outcomes: [
    "Tell stick, MIG, flux-core and TIG apart and read an electrode classification",
    "Pick a filter shade and control fumes, burns and shock",
    "Set up for hot work with a fire watch, and store gas cylinders safely",
    "Read steel shape designations and use a grinder safely",
    "Read common weld symbols",
    "Fit, square and tack a frame and control distortion",
    "Read a solar module's ratings and estimate a system's daily energy",
    "Explain strings, inverters, anti-islanding and rapid shutdown",
    "Set up a personal fall arrest system to OSHA's numbers",
    "Get panels onto a roof and install flashed attachments and racking",
  ],
  careerRoles: ["Welder's helper", "Fabrication shop helper", "Solar installer", "Racking installer"],
  credentialNote:
    "This track is free, self-paced preparation for entry-level work in welding, fabrication and solar installation. It does not issue any certificate or license. Welding certifications are performance tests: you weld a test plate that is inspected or bent, so you'll need booth time with a qualified instructor. The NABCEP PV Associate is an entry-level solar credential earned by exam, after a course with a NABCEP-registered training provider or six months of related work. Connecting an array to a building's electrical system is electrical work that needs permits, and in New York City and many other places a licensed electrician. Codes are adopted locally and change; the plan set, your supervisor and the local building department are the authority.",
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
    {
      name: "OSHA 10 or OSHA 30 Construction card",
      body: "OSHA-authorized trainers and OSHA-accepted online providers",
      note: "Most contractors want one. The Academy's OSHA 30 prep course covers the concepts, including fall protection.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "welding-safety-processes",
      title: "Welding safety and processes",
      esTitle: "Seguridad y procesos de soldadura",
      emoji: "🔥",
      description: "Stick, MIG, TIG and flux-core; eye protection, fumes, shock, fire watch and gas cylinders.",
      esDescription: "Electrodo, MIG, TIG y núcleo fundente; protección de los ojos, humos, descargas eléctricas, vigilancia contra incendios y cilindros de gas.",
      lessons: m1,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "The four arc processes and where each is used",
        "Reading E7018 and other rod classifications",
        "Filter shades: OSHA minimums and suggested shades",
        "Hexavalent chromium, manganese and metal fume fever",
        "The 35-foot rule and a fire watch of at least half an hour",
        "Storing oxygen and fuel gas cylinders",
      ],
      scenario:
        "Your first week in the fabrication shop, three welders are working at once: one burning rod on a trailer hitch, one running wire on a stair stringer, one moving slowly on a stainless railing. Somebody asks you which one is MIG.",
    },
    {
      moduleNumber: 2,
      moduleSlug: "metal-fabrication",
      title: "Metal fabrication basics",
      esTitle: "Fabricación de metal básica",
      emoji: "📐",
      description: "Steel shapes and cutting, weld symbols, fit-up, tacking and distortion control.",
      esDescription: "Perfiles de acero y corte, símbolos de soldadura, armado, punteado y control de la distorsión.",
      lessons: m2,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Reading designations like L2x2x1/4, C8x11.5 and W8x31",
        "Grinder safety: rated wheels, guards and two hands",
        "Weld symbols: arrow side, other side, size, length and pitch",
        "Fitting and squaring a frame by its diagonals",
        "Why welds pull steel, and how sequence controls it",
      ],
      scenario:
        "The foreman hands you a material list for a set of steel stairs, asks you to pull it from the rack, then points to a weld symbol and asks you to read it back.",
    },
    {
      moduleNumber: 3,
      moduleSlug: "solar-pv-fundamentals",
      title: "Solar PV fundamentals",
      esTitle: "Fundamentos de energía solar fotovoltaica",
      emoji: "☀️",
      description: "How panels make power, strings and inverters, connecting to the house and the grid, and PV safety.",
      esDescription: "Cómo los paneles generan energía, cadenas e inversores, la conexión a la casa y a la red, y la seguridad fotovoltaica.",
      lessons: m3,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Reading a module label: watts, Voc, Isc, Vmp, Imp",
        "Kilowatts versus kilowatt-hours",
        "Series and parallel wiring, and the 600-volt limit in homes",
        "Why grid-tied solar shuts off in a blackout",
        "Rapid shutdown and firefighter pathways",
      ],
      scenario:
        "A homeowner asks how many kilowatt-hours her 20-panel system will make, and why her lights will still go out in a blackout. All you have is a spec sheet full of numbers you can't read yet.",
    },
    {
      moduleNumber: 4,
      moduleSlug: "rooftop-install",
      title: "Rooftop install and safety",
      esTitle: "Instalación en techos y seguridad",
      emoji: "🏠",
      description: "Fall protection, ladders, getting panels on the roof, attachments, flashing and racking.",
      esDescription: "Protección contra caídas, escaleras, cómo subir paneles al techo, anclajes, tapajuntas y estructuras de montaje.",
      lessons: m4,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Fall protection at 6 feet and the steep-roof definition",
        "Personal fall arrest: 5,000 pounds, 6 feet, 3-1/2 feet",
        "Why panels go up on a hoist, never by hand",
        "Attachments into rafters, flashing and sealing",
        "Rails, clamps, torque specs and bonding",
      ],
      scenario:
        "Tomorrow's job is a 24-panel install on a two-story house with a 6/12 roof, and a newer installer says he's done roofs for years without tying off.",
    },
  ],
};
