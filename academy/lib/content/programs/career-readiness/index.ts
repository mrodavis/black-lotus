import { Program } from "@/types/program";
import { cr1, cr2 } from "./module1";
import { cr3, cr4 } from "./module3";

/**
 * Career Readiness: written for Black Lotus in December 2026.
 *
 * Built for people entering the trades, including people coming home from
 * incarceration. Legal facts are New York-specific and checked against the
 * primary sources listed at the top of module1.ts and module3.ts. It is
 * general information, not legal advice, and the course says so.
 */
export const careerReadiness: Program = {
  slug: "career-readiness",
  group: "Foundations",
  code: "CR",
  title: "Career Readiness",
  shortTitle: "Career Readiness",
  esTitle: "Preparación Profesional",
  esShortTitle: "Preparación Profesional",
  icon: "🧭",
  accent: "from-stone-800 to-stone-950",
  description:
    "Resumes, applications and interviews for the trades, including how background checks work and what New York law protects.",
  esDescription:
    "Currículums, solicitudes y entrevistas para los oficios, incluido cómo funcionan las verificaciones de antecedentes y qué protege la ley de Nueva York.",
  overview:
    "Getting hired in the trades is its own skill. This course covers the whole road: a one-page resume that leads with your cards and skills, the documents to have ready, how apprenticeships work, how to call a contractor, and what to do when the background check comes back. If you have a record, you'll learn what New York's Article 23-A, New York City's Fair Chance Act and the Clean Slate Act protect, and how to talk about your past in under a minute and move the conversation to the job.",
  outcomes: [
    "Write a one-page trades resume that leads with cards, tools and skills",
    "Describe informal work and work done while incarcerated honestly",
    "Have your I-9 documents, safety cards and direct deposit ready before an offer",
    "Explain how registered apprenticeship works and find open recruitments",
    "Call a contractor, follow up, and spot a job scam",
    "Know the steps an employer must follow before acting on a background report",
    "Explain what Article 23-A, the NYC Fair Chance Act and the Clean Slate Act protect",
    "Give a short, honest answer about a record and back it with evidence",
    "Handle a trades interview and your first 90 days on the job",
    "Read a pay stub and know New York's minimum wage and overtime basics",
  ],
  careerRoles: [
    "Any entry-level trades job",
    "Pre-apprenticeship and apprenticeship applicants",
    "Construction laborer, driver's helper, warehouse and maintenance roles",
  ],
  credentialNote:
    "This course is free job-readiness training. It doesn't issue a certificate. The sections on background checks and workers' rights are general information about New York law as of December 2026, not legal advice. Laws change and every situation is different. For help with your own record or a problem with an employer, contact a legal aid organization, the NYC Commission on Human Rights (311), the NYS Division of Human Rights, or the NYS Department of Labor.",
  relatedCertifications: [
    {
      name: "Federal Bonding Program",
      body: "NYS Department of Labor",
      note: "A free fidelity bond for employers who hire people with records and other groups who are often screened out. Needs a job offer; an eligibility letter is available before that.",
    },
    {
      name: "Certificate of Relief from Disabilities or Certificate of Good Conduct",
      body: "New York courts and the State Board of Parole",
      note: "Certificates that can lift some legal barriers to jobs and licenses, and that count as evidence of rehabilitation.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "resume-and-documents",
      title: "Your resume and documents",
      esTitle: "Tu currículum y tus documentos",
      emoji: "📝",
      description: "A one-page trades resume, including gaps and informal work, and the documents to have ready before an offer.",
      esDescription: "Un currículum de una página para los oficios, con períodos sin trabajo y trabajo informal, y los documentos que debes tener listos antes de una oferta.",
      lessons: cr1,
      level: "Beginner",
      estimatedMinutes: 42,
      whatYoullLearn: [
        "What a contractor reads first on a resume",
        "Listing cash, day-labor and facility work honestly",
        "Choosing references who've seen you work",
        "I-9 documents, safety cards and direct deposit",
      ],
      scenario:
        "You've done two years of cash demolition work and, before that, maintenance on a facility crew. You have an OSHA 10 card and a license, no resume, and a template that asks for your college.",
    },
    {
      moduleNumber: 2,
      moduleSlug: "finding-the-work",
      title: "Finding the work",
      esTitle: "Cómo encontrar trabajo",
      emoji: "🔎",
      description: "How registered apprenticeship and pre-apprenticeship work, how to call a contractor, and how to spot a scam.",
      esDescription: "Cómo funcionan el aprendizaje registrado y el preaprendizaje, cómo llamar a un contratista y cómo detectar una estafa.",
      lessons: cr2,
      level: "Beginner",
      estimatedMinutes: 38,
      whatYoullLearn: [
        "Union and open-shop apprenticeship, and how to find open recruitments",
        "What a pre-apprenticeship is for",
        "A 30-second call to a contractor",
        "Job scam red flags and a follow-up routine",
      ],
      scenario:
        "Five online applications, no answers. A friend got on a roofing crew by calling the office and showing up at the yard at 6:30 a.m.",
    },
    {
      moduleNumber: 3,
      moduleSlug: "background-checks-and-your-rights",
      title: "Background checks and your rights",
      esTitle: "Verificación de antecedentes y tus derechos",
      emoji: "⚖️",
      description: "How background reports are used, New York's Article 23-A, NYC's Fair Chance Act, the Clean Slate Act, and how to talk about a record.",
      esDescription: "Cómo se usan los informes de antecedentes, el Artículo 23-A de Nueva York, la Ley de Oportunidad Justa de NYC, la Ley Clean Slate, y cómo hablar de tus antecedentes.",
      lessons: cr3,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "The FCRA steps before an employer acts on a report",
        "The Article 23-A rule and its eight factors",
        "When NYC employers may ask, and what they can never consider",
        "What the Clean Slate Act seals, and a three-part answer about your record",
      ],
      scenario:
        "A job offer comes \"pending a background check,\" and you have a conviction from nine years ago. Then the office calls and asks you to tell them about it.",
    },
    {
      moduleNumber: 4,
      moduleSlug: "interviews-and-first-90-days",
      title: "Interviews and your first 90 days",
      esTitle: "Entrevistas y tus primeros 90 días",
      emoji: "🤝",
      description: "The ten-minute trades interview, calling out the right way, reading your pay stub, and knowing what you're owed.",
      esDescription: "La entrevista corta de los oficios, cómo avisar si faltas, cómo leer tu talón de pago y qué te corresponde.",
      lessons: cr4,
      level: "Beginner",
      estimatedMinutes: 38,
      whatYoullLearn: [
        "What foremen ask and what they're checking",
        "Questions to ask and how to close the interview",
        "Handling lateness and absences",
        "Pay stubs, minimum wage, overtime and wage theft",
      ],
      scenario:
        "A foreman tells you to meet him at the job trailer at 2:30. Three weeks after you're hired, your ride falls through at 6:15 a.m.",
    },
  ],
};
