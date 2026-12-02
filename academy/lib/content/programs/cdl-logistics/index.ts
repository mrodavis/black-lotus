import { Program } from "@/types/program";
import { m1 } from "./module1";
import { m2 } from "./module2";
import { m3 } from "./module3";
import { m4 } from "./module4";

/**
 * CDL & Logistics: the driving and hauling track.
 *
 * Written for Black Lotus in December 2026. Facts are checked against the
 * sources listed at the top of each module file. Scenarios follow a
 * driver's helper on the hauling crew at Harborline Builders, a fictional
 * contractor on Long Island.
 *
 * Checked December 2026: NYS DMV Entry-Level Driver Training page
 * (dmv.ny.gov/commercial-drivers/entry-level-driver-training): ELDT applies
 * to first-time Class A or B CDLs, upgrades to A or B, and first-time P, S or
 * H endorsements; only providers on FMCSA's Training Provider Registry can
 * deliver it; it must be finished at least 7 days before the skills test.
 * Class B threshold (26,001 lb GVWR single vehicle) per 49 CFR 383.91 and the
 * NYS CDL Manual.
 */
export const cdlLogistics: Program = {
  slug: "cdl-logistics",
  group: "Trade Tracks",
  code: "CDL",
  title: "CDL & Logistics",
  shortTitle: "CDL & Logistics",
  esTitle: "CDL y Logística",
  esShortTitle: "CDL y Logística",
  icon: "🚚",
  accent: "from-stone-800 to-stone-950",
  description:
    "CDL permit prep, the pre-trip inspection, route planning for trucks, and hauling and junk removal operations.",
  esDescription:
    "Preparación para el permiso CDL, la inspección previa al viaje, rutas para camiones, y operaciones de acarreo y recogida de escombros.",
  overview:
    "Driving is one of the fastest ways from no credential to a paycheck, and hauling work runs on more than the license: inspecting the truck, planning a route that keeps a box truck off the parkways, loading safely, and dealing with customers at the door. This track covers the knowledge-test material for a commercial learner permit and the day-to-day work of a hauling crew, following a driver's helper from the first morning inspection to the last dump run.",
  outcomes: [
    "Tell which trucks need a CDL and which class",
    "List the steps from a regular license to a commercial learner permit and a CDL",
    "Explain stopping distance and work out safe following distance",
    "Recall the hours-of-service limits and the key air brake pressures",
    "Perform the three-part air brake check",
    "Walk through the seven-step pre-trip inspection and spot common defects",
    "Write a driver vehicle inspection report a mechanic can act on",
    "Plan a truck route around parkways, low bridges, weight limits and NYC truck route rules",
    "Estimate a load in cubic yards and by weight",
    "Load, secure and cover a truck safely",
    "Send each item from a cleanout to the right place and run the job with the customer",
  ],
  careerRoles: ["Driver's helper", "Box truck driver (non-CDL)", "CDL Class B driver", "Junk removal crew member", "Warehouse and dispatch support"],
  credentialNote:
    "This track is free, self-paced preparation for the CDL knowledge tests and for work on a hauling crew. It does not issue any license, permit or certificate. Since February 7, 2022, anyone getting a Class A or B CDL for the first time, upgrading to Class A or B, or adding a passenger, school bus or hazmat endorsement for the first time must complete Entry-Level Driver Training from a provider on FMCSA's Training Provider Registry, at least 7 days before the skills test. This course is not on that registry and does not satisfy it. Many hauling jobs use trucks rated at 26,000 pounds or less, which do not need a CDL at all. The NYS CDL Manual and the DMV are the authority on testing; rules change, so check the current manual before your test.",
  relatedCertifications: [
    {
      name: "Commercial Learner Permit (CLP)",
      body: "New York State DMV",
      note: "At least 18 with a NYS license. Pass the general knowledge test (80 percent) and any class tests. Hold it at least 14 days before the skills test.",
    },
    {
      name: "Commercial Driver License (Class A or B)",
      body: "Your state DMV, under FMCSA rules",
      note: "First-time Class A or B applicants must complete Entry-Level Driver Training from a provider on FMCSA's Training Provider Registry before the skills test. Drivers under 21 are limited to driving within New York.",
    },
    {
      name: "DOT medical examiner's certificate",
      body: "A medical examiner on FMCSA's National Registry",
      note: "Required for most commercial drivers. Usually valid for up to 24 months.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "cdl-permit-prep",
      title: "CDL permit prep",
      esTitle: "Preparación para el permiso CDL",
      emoji: "📘",
      description: "CDL classes and the learner permit, stopping distance and hours of service, and air brake basics.",
      esDescription: "Clases de CDL y el permiso de aprendizaje, distancia de frenado y horas de servicio, y lo básico de los frenos de aire.",
      lessons: m1,
      level: "Beginner",
      estimatedMinutes: 68,
      whatYoullLearn: [
        "Class A, B and C, and the 26,000-pound line",
        "CLP requirements and Entry-Level Driver Training",
        "Stopping distance: at least 419 feet at 55 mph",
        "Following distance: one second per 10 feet, plus one above 40 mph",
        "Hours of service: 11, 14, 30 minutes, 60/70",
        "Air brake pressures and the three-part check",
      ],
      scenario:
        "The lead driver tells you that you could drive the box truck tomorrow with the license you have, but not the dump truck. Both look about the same size, and you want to know why.",
    },
    {
      moduleNumber: 2,
      moduleSlug: "pre-trip-inspection",
      title: "Pre-trip inspection",
      esTitle: "Inspección previa al viaje",
      emoji: "🔍",
      description: "The seven-step walk-around in order, what a defect looks like, and how to write it up.",
      esDescription: "La revisión de siete pasos en orden, cómo se ve un defecto y cómo reportarlo.",
      lessons: m2,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "The seven steps, in the order the examiner expects",
        "Tire tread minimums: 4/32 inch in front, 2/32 elsewhere",
        "Signs of loose wheels, broken springs and excess steering play",
        "Required emergency equipment",
        "Writing a DVIR entry a mechanic can act on",
      ],
      scenario:
        "At 6:30 a.m. the lead driver hands you a clipboard and gives you fifteen minutes. On the walk-around, two lug nuts on the box truck have rust streaks running from them.",
    },
    {
      moduleNumber: 3,
      moduleSlug: "truck-routing",
      title: "Route planning for trucks",
      esTitle: "Rutas para camiones",
      emoji: "🗺️",
      description: "Why car GPS gets trucks in trouble, New York parkway restrictions, low clearances, NYC truck routes and weight limits.",
      esDescription: "Por qué el GPS de auto mete en problemas a los camiones, las restricciones de las parkways de Nueva York, puentes bajos, rutas para camiones en NYC y límites de peso.",
      lessons: m3,
      level: "Beginner",
      estimatedMinutes: 62,
      whatYoullLearn: [
        "Why trucks are banned from the parkways",
        "Measuring and posting your truck's height",
        "NYC's truck definition and Local and Through Truck Routes",
        "Reading posted weight limits",
        "Ordering a day of stops around dumps, weight and hours",
      ],
      scenario:
        "Your phone's fastest route to a cleanout in Wantagh runs straight down the Southern State Parkway. The lead driver glances at it and says that road would take the roof off the truck.",
    },
    {
      moduleNumber: 4,
      moduleSlug: "hauling-operations",
      title: "Hauling and junk removal operations",
      esTitle: "Operaciones de acarreo y recogida de escombros",
      emoji: "📦",
      description: "Estimating a load, lifting and loading safely, disposal and recycling rules, and the customer at the door.",
      esDescription: "Calcular una carga, levantar y cargar con seguridad, reglas de desecho y reciclaje, y el trato con el cliente.",
      lessons: m4,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Cubic yards, truck capacity and payload",
        "Why concrete fills a truck by weight, not space",
        "Lifting, loading and tiedown rules",
        "New York's covered-load and e-waste rules",
        "Refrigerant rules for appliance disposal",
        "Running a cleanout from walkthrough to sign-off",
      ],
      scenario:
        "A customer in Seaford wants a price for clearing out a two-car garage before you leave, and the lead driver hands you a tape measure.",
    },
  ],
};
