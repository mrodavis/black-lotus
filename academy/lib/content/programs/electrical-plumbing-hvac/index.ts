import { Program } from "@/types/program";
import { m1 } from "./module1";
import { m2 } from "./module2";
import { m3 } from "./module3";
import { m4 } from "./module4";

/**
 * Electrical, Plumbing & HVAC: the mechanical trades track.
 *
 * Written for Black Lotus in December 2026. Facts are checked against the
 * sources listed at the top of each module file. Scenarios follow a
 * first-year helper on the service crew at Harborline Builders, a fictional
 * contractor on Long Island.
 *
 * Checked December 2026: EPA Section 608 technician certification
 * (epa.gov/section608/section-608-technician-certification-requirements):
 * required to maintain, service, repair or dispose of equipment that could
 * release refrigerants; Types I, II, III and Universal; does not expire.
 * New York has no statewide electrician or plumber license; licensing is
 * local, and in New York City the Department of Buildings licenses master
 * electricians and master plumbers.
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
    "Electricians, plumbers and HVAC technicians are licensed trades, and the license comes after years of supervised work, usually through an apprenticeship. This track is the classroom side of the first year: how circuits, drain lines and refrigeration cycles work, the safety rules that keep you alive around them, and the vocabulary a journeyworker will expect you to know on day one. It follows a first-year helper on a residential service crew, from the first breaker that trips to the first ticket written up.",
  outcomes: [
    "Explain voltage, current and resistance, and work out whether a circuit can carry a load",
    "Match copper wire sizes to the breakers that protect them",
    "Explain how grounding, GFCIs and AFCIs protect people and buildings",
    "Lock out a circuit and prove it dead with the live-dead-live test",
    "Find a requirement in the National Electrical Code",
    "Trace supply and drain-waste-vent lines and work out drain slope",
    "Identify common pipe materials and describe how each is joined",
    "Check a water heater's relief valve piping against the code",
    "Describe the refrigeration cycle and what each component does",
    "Prepare for the EPA Section 608 core exam",
    "Troubleshoot step by step and write up a service call clearly",
  ],
  careerRoles: ["Electrical helper", "Plumber's helper", "HVAC installer helper", "Pre-apprentice in a union or open-shop program"],
  credentialNote:
    "This track is free, self-paced preparation for entry-level work in the mechanical trades. It is not an apprenticeship and does not issue any license, card or certificate. New York has no statewide electrician or plumber license: licenses are issued by cities and counties, and in New York City by the Department of Buildings, and they require years of documented, supervised work plus exams. No online course replaces that. EPA Section 608 certification is federal and is earned by passing an exam with an EPA-approved certifying organization; Module 3 helps you prepare for it. Codes are adopted locally and change; the inspector, your licensed supervisor and the edition your jurisdiction has adopted are always the authority.",
  relatedCertifications: [
    {
      name: "EPA Section 608 Technician Certification",
      body: "U.S. Environmental Protection Agency, through approved certifying organizations",
      note: "Required to service or dispose of equipment that can release refrigerant. Types I, II, III and Universal. Closed-book passing score is 70 percent. Does not expire.",
    },
    {
      name: "Registered apprenticeship",
      body: "New York State Department of Labor and sponsoring unions or contractors",
      note: "The main path into the electrical, plumbing and HVAC trades: paid work plus classroom training over several years.",
    },
    {
      name: "NYC Master Electrician and Master Plumber licenses",
      body: "NYC Department of Buildings",
      note: "Required to file and perform licensed work in New York City. Years of documented experience plus written and practical exams. Outside the city, check your county or town.",
    },
    {
      name: "OSHA 10 or OSHA 30 Construction card",
      body: "OSHA-authorized trainers and OSHA-accepted online providers",
      note: "Most contractors want one. The Academy's OSHA 30 prep course covers the concepts.",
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
      lessons: m1,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "Amps = watts ÷ volts, and why a breaker that trips is usually doing its job",
        "How a 120/240-volt service works",
        "Wire sizes and breakers: 14 AWG on 15 amps, 12 on 20, 10 on 30",
        "What GFCIs and AFCIs protect against",
        "Lockout, tagout and live-dead-live testing",
        "How to find a rule in the NEC",
      ],
      scenario:
        "On your first service call, a kitchen breaker in Baldwin trips every morning and the homeowner wants it replaced. The journeyman hands you the appliance labels and asks you to work out why before anyone touches the panel.",
    },
    {
      moduleNumber: 2,
      moduleSlug: "residential-plumbing",
      title: "Residential plumbing systems",
      esTitle: "Plomería residencial",
      emoji: "🔧",
      description: "Supply, drain-waste-vent, traps and fixtures, pipe materials and joining methods, backflow and water heater safety.",
      esDescription: "Suministro, drenaje y ventilación, trampas y accesorios, materiales de tubería y métodos de unión, contraflujo y seguridad de calentadores de agua.",
      lessons: m2,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "The difference between the supply system and the DWV system",
        "Drain slope: 1/4 inch per foot up to 2-1/2 inches, 1/8 inch for 3 to 6",
        "Traps, trap seals and why vents matter",
        "Copper types K, L and M, PEX, PVC and the lead-free rules",
        "Backflow, air gaps and relief valve piping on water heaters",
      ],
      scenario:
        "The plumber points at a basement ceiling full of copper, PEX, PVC and cast iron and asks you to say which pipes bring water in, which take it away, and which carry nothing at all.",
    },
    {
      moduleNumber: 3,
      moduleSlug: "hvac-epa-608",
      title: "HVAC fundamentals and EPA 608 prep",
      esTitle: "Fundamentos de HVAC y preparación para EPA 608",
      emoji: "❄️",
      description: "Heat transfer, the refrigeration cycle, airflow, furnaces and heat pumps, and the refrigerant rules on the Section 608 exam.",
      esDescription: "Transferencia de calor, el ciclo de refrigeración, flujo de aire, calefactores y bombas de calor, y las reglas de refrigerantes del examen de la Sección 608.",
      lessons: m3,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "BTUs, tons, and sensible and latent heat",
        "The four parts of the refrigeration cycle",
        "Why a dirty filter freezes a coil",
        "Furnaces, heat pumps, carbon monoxide and Amanda's Law",
        "Section 608 certification types, the exam and safe refrigerant handling",
      ],
      scenario:
        "A homeowner asks why her \"3-ton\" air conditioner doesn't weigh three tons, and why one copper line is cold and the other warm. A week later, the supply house won't sell you refrigerant without a certification number.",
    },
    {
      moduleNumber: 4,
      moduleSlug: "service-calls",
      title: "Troubleshooting and service calls",
      esTitle: "Diagnóstico y llamadas de servicio",
      emoji: "🧰",
      description: "A systematic way to find a fault, working in a customer's home, and writing up the work.",
      esDescription: "Una forma sistemática de encontrar fallas, cómo trabajar en la casa del cliente y cómo documentar el trabajo.",
      lessons: m4,
      level: "Beginner",
      estimatedMinutes: 62,
      whatYoullLearn: [
        "A six-step troubleshooting method",
        "Simple checks first, then splitting the system in half",
        "Protecting a customer's home and explaining problems plainly",
        "Getting approval before extra work",
        "Writing a work order anyone can pick up",
      ],
      scenario:
        "You're sent ahead to a \"no heat\" call in January with one instruction: don't touch the furnace, just find out everything you can before the technician arrives.",
    },
  ],
};
