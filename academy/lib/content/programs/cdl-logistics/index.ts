import { Program } from "@/types/program";

/**
 * CDL & Logistics — OUTLINE. Lessons are not written yet.
 *
 * Checked December 2026: NYS DMV Entry-Level Driver Training page
 * (dmv.ny.gov/commercial-drivers/entry-level-driver-training): ELDT applies
 * to first-time Class A or B CDLs, upgrades to A or B, and first-time P, S or
 * H endorsements; only providers on FMCSA's Training Provider Registry can
 * deliver it; it must be finished at least 7 days before the skills test.
 * Class B threshold (26,001 lb GVWR single vehicle) per 49 CFR 383.91.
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
    "Driving is one of the fastest ways from no credential to a paycheck, and hauling work runs on more than the license: inspecting the truck, planning a route that keeps a box truck off the parkways, loading safely, and dealing with customers at the door. This track covers the knowledge-test material for a commercial learner's permit and the day-to-day work of a hauling crew.",
  outcomes: [
    "Prepare for the CDL general knowledge test",
    "Walk through a pre-trip inspection in order",
    "Plan a truck route around parkways, low bridges and weight limits",
    "Load, secure and unload a truck safely",
    "Run a junk removal job from estimate to disposal",
  ],
  careerRoles: ["Driver's helper", "Box truck driver (non-CDL)", "CDL Class B driver", "Junk removal crew member", "Warehouse and dispatch support"],
  credentialNote:
    "This track is being written. When it opens it will be knowledge-test preparation only. Since February 7, 2022, anyone getting a Class A or B CDL for the first time, upgrading to Class A or B, or adding a passenger, school bus or hazmat endorsement for the first time must complete Entry-Level Driver Training from a provider on FMCSA's Training Provider Registry, at least 7 days before the skills test. This course is not on that registry and does not satisfy it. Many hauling jobs use trucks under 26,001 pounds, which do not need a CDL at all.",
  relatedCertifications: [
    {
      name: "Commercial Driver License (Class A or B)",
      body: "Your state DMV, under FMCSA rules",
      note: "First-time Class A or B applicants must complete Entry-Level Driver Training from a provider on FMCSA's Training Provider Registry before the skills test.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "cdl-permit-prep",
      title: "CDL permit prep",
      esTitle: "Preparación para el permiso CDL",
      emoji: "📘",
      description: "The general knowledge test: vehicle control, space management, cargo, air brakes and hours of service.",
      esDescription: "El examen de conocimientos generales: control del vehículo, manejo del espacio, carga, frenos de aire y horas de servicio.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 180,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 2,
      moduleSlug: "pre-trip-inspection",
      title: "Pre-trip inspection",
      esTitle: "Inspección previa al viaje",
      emoji: "🔍",
      description: "The walk-around in order, what a defect looks like, and how to write it up.",
      esDescription: "La revisión alrededor del camión en orden, cómo se ve un defecto y cómo reportarlo.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 3,
      moduleSlug: "truck-routing",
      title: "Route planning for trucks",
      esTitle: "Rutas para camiones",
      emoji: "🗺️",
      description: "Why car GPS gets trucks in trouble, New York parkway restrictions, low clearances and truck routes.",
      esDescription: "Por qué el GPS de auto mete en problemas a los camiones, las restricciones de las parkways de Nueva York, puentes bajos y rutas para camiones.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 90,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 4,
      moduleSlug: "hauling-operations",
      title: "Hauling and junk removal operations",
      esTitle: "Operaciones de acarreo y recogida de escombros",
      emoji: "📦",
      description: "Estimating a load, lifting and loading safely, dump and recycling rules, and the customer at the door.",
      esDescription: "Calcular una carga, levantar y cargar con seguridad, reglas de vertederos y reciclaje, y el trato con el cliente.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
  ],
};
