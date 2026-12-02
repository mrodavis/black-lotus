import { Program } from "@/types/program";

/**
 * Electrical, Plumbing & HVAC — OUTLINE. Lessons are not written yet; the
 * course page lists the modules as coming soon.
 *
 * Checked December 2026: EPA Section 608 technician certification
 * (epa.gov/section608/section-608-technician-certification-requirements):
 * required to maintain, service, repair or dispose of equipment that could
 * release refrigerants; Types I, II, III and Universal; does not expire.
 */
export const electricalPlumbingHvac: Program = {
  slug: "electrical-plumbing-hvac",
  group: "Trade Tracks",
  code: "MEP",
  title: "Electrical, Plumbing & HVAC",
  shortTitle: "Electrical, Plumbing & HVAC",
  esTitle: "Electricidad, Plomería y HVAC",
  esShortTitle: "Electricidad, Plomería y HVAC",
  icon: "⚡",
  accent: "from-stone-800 to-stone-950",
  description:
    "The mechanical trades: electrical fundamentals and code basics, residential plumbing, HVAC with EPA 608 prep, and how a service call runs.",
  esDescription:
    "Los oficios mecánicos: fundamentos de electricidad y del código, plomería residencial, HVAC con preparación para EPA 608, y cómo funciona una llamada de servicio.",
  overview:
    "Electricians, plumbers and HVAC technicians are licensed trades, and the license comes after years of supervised work, usually through an apprenticeship. This track is the classroom side of the first year: how circuits, drain lines and refrigeration cycles work, the safety rules that keep you alive around them, and the vocabulary a journeyworker will expect you to know on day one.",
  outcomes: [
    "Explain voltage, current and resistance, and why a circuit trips",
    "Trace supply and drain-waste-vent lines in a house",
    "Describe the refrigeration cycle and what each component does",
    "Prepare for the EPA Section 608 core exam",
    "Run a service call from arrival to invoice",
  ],
  careerRoles: ["Electrical helper", "Plumber's helper", "HVAC installer helper", "Pre-apprentice in a union or open-shop program"],
  credentialNote:
    "This track is being written. When it opens it will be concept preparation only. Electrical and plumbing licenses in New York are issued locally (in New York City, by the Department of Buildings), and they require years of documented, supervised work. No online course replaces an apprenticeship. EPA Section 608 certification is federal and is earned by passing an exam with an EPA-approved certifying organization.",
  relatedCertifications: [
    {
      name: "EPA Section 608 Technician Certification",
      body: "U.S. Environmental Protection Agency, through approved certifying organizations",
      note: "Required to service or dispose of equipment that can release refrigerant. Types I, II, III and Universal. Does not expire.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "electrical-fundamentals",
      title: "Electrical fundamentals and code basics",
      esTitle: "Fundamentos de electricidad y del código",
      emoji: "⚡",
      description: "Ohm's law, circuits and breakers, grounding, lockout/tagout, and how the National Electrical Code is organized.",
      esDescription: "La ley de Ohm, circuitos y breakers, conexión a tierra, bloqueo y etiquetado, y cómo está organizado el Código Eléctrico Nacional.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 150,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 2,
      moduleSlug: "residential-plumbing",
      title: "Residential plumbing systems",
      esTitle: "Plomería residencial",
      emoji: "🔧",
      description: "Supply, drain-waste-vent, traps and fixtures, pipe materials and joining methods.",
      esDescription: "Suministro, drenaje y ventilación, trampas y accesorios, materiales de tubería y métodos de unión.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 150,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 3,
      moduleSlug: "hvac-epa-608",
      title: "HVAC fundamentals and EPA 608 prep",
      esTitle: "Fundamentos de HVAC y preparación para EPA 608",
      emoji: "❄️",
      description: "Heat transfer, the refrigeration cycle, airflow, and the refrigerant rules on the Section 608 exam.",
      esDescription: "Transferencia de calor, el ciclo de refrigeración, flujo de aire y las reglas de refrigerantes del examen de la Sección 608.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 150,
      whatYoullLearn: [],
      scenario: "",
    },
    {
      moduleNumber: 4,
      moduleSlug: "service-calls",
      title: "Troubleshooting and service calls",
      esTitle: "Diagnóstico y llamadas de servicio",
      emoji: "🧰",
      description: "A systematic way to find a fault, talking to the customer, and writing up the work.",
      esDescription: "Una forma sistemática de encontrar fallas, cómo hablar con el cliente y cómo documentar el trabajo.",
      lessons: [],
      level: "Beginner",
      estimatedMinutes: 120,
      whatYoullLearn: [],
      scenario: "",
    },
  ],
};
