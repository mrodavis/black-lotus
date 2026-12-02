import { Program } from "@/types/program";
import { m1 } from "./module1";
import { m2 } from "./module2";
import { m3 } from "./module3";
import { m4 } from "./module4";

/**
 * Entrepreneurship Lab: starting and running a small trades business.
 *
 * Written for Black Lotus in December 2026 to match the Entrepreneurship Lab
 * program on theblacklotusfoundation.org. Facts are checked against the
 * sources listed at the top of each module file. Scenarios follow Jaylen
 * Brooks, a fictional Black Lotus graduate starting a cleanout and small
 * repair business in Freeport, NY.
 *
 * This first version covers business planning, marketing, money and
 * taxes, registration and licensing, and cybersecurity. App development
 * and project management, also named on the main site, are not written yet.
 */
export const entrepreneurshipLab: Program = {
  slug: "entrepreneurship-lab",
  group: "Foundations",
  code: "ENT",
  title: "Entrepreneurship Lab",
  shortTitle: "Entrepreneurship Lab",
  esTitle: "Laboratorio de Emprendimiento",
  esShortTitle: "Emprendimiento",
  icon: "💡",
  accent: "from-stone-800 to-stone-950",
  description:
    "Start and run your own trades business: test an idea, find customers, price for profit, handle taxes, register and license it, and protect it from scams.",
  esDescription:
    "Empieza y maneja tu propio negocio de oficios: prueba una idea, consigue clientes, pon precios con ganancia, maneja los impuestos, regístralo, obtén licencias y protégelo de estafas.",
  overview:
    "A trade skill can become a business. This lab follows a Black Lotus graduate from an idea to a registered, insured company with paying customers: testing the idea with real buyers, writing a one-page plan, getting found online, quoting jobs, pricing so the work actually pays, keeping the books, paying taxes, choosing a structure, getting licensed and insured, hiring a first helper, and keeping scammers away from the money. It's written for New York, with the rules and costs that apply on Long Island and in the city.",
  outcomes: [
    "Describe a business idea as a problem, a customer and a solution, and test it with real buyers",
    "Research competitors and write a reason customers should choose you",
    "Write a one-page business plan",
    "Set up a Google Business Profile and ask for reviews within the FTC's rules",
    "Track where jobs come from and follow the rules for marketing emails and texts",
    "Write a quote and a contract that meet New York's home improvement rules",
    "Price a job from its real costs, including your own pay",
    "Keep books, manage cash flow and set aside money for taxes",
    "Explain self-employment tax, quarterly payments, 1099s and New York sales tax",
    "Choose between a sole proprietorship and an LLC and set either one up in New York",
    "Find the licenses and insurance you need, and hire a first employee legally",
    "Protect business accounts and payments from scams",
  ],
  careerRoles: ["Self-employed tradesperson", "Small business owner", "Independent contractor or subcontractor", "Cleanout, hauling or handyman business owner"],
  credentialNote:
    "This lab is free, self-paced education about starting a small business in New York. It does not issue any certificate or license, and it isn't legal, tax or financial advice. Laws, fees and thresholds change, and some rules depend on your county or city. Before you register, sign contracts, collect deposits or hire, check with the agency involved or a professional. On Long Island, the Small Business Development Center at Farmingdale State College gives free one-on-one advising to anyone starting or running a business.",
  relatedCertifications: [
    {
      name: "Free business advising",
      body: "Long Island Small Business Development Center (Farmingdale State College) and SCORE",
      note: "Free one-on-one help with plans, financing, registration and growth. Bring your one-page plan.",
    },
    {
      name: "Home improvement contractor license",
      body: "Your county or city, such as the Nassau County Department of Consumer Affairs or NYC Department of Consumer and Worker Protection",
      note: "Required in many places before doing home improvement work. Requirements differ by county.",
    },
    {
      name: "NYS sales tax Certificate of Authority",
      body: "New York State Department of Taxation and Finance",
      note: "Required before making taxable sales, including repair and maintenance work on real property. Apply at least 20 days before you start.",
    },
  ],
  modules: [
    {
      moduleNumber: 1,
      moduleSlug: "business-planning",
      title: "Planning your business",
      esTitle: "Planifica tu negocio",
      emoji: "🧭",
      description: "Finding an idea that solves a real problem, knowing your customer and competition, and writing a one-page plan.",
      esDescription: "Encontrar una idea que resuelva un problema real, conocer a tu cliente y a tu competencia, y escribir un plan de una página.",
      lessons: m1,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Problem, customer and solution: what makes an idea testable",
        "Testing demand with real conversations before spending money",
        "Reading competitors' bad reviews for gaps you can fill",
        "Traditional versus lean business plans",
        "Where to get free help on Long Island",
      ],
      scenario:
        "Jaylen has a pickup, a trailer, tools and $3,000 saved. His friends say start a clothing line, but every week on the hauling crew he hears realtors complain that nobody reliable will clear out and patch a house before a sale.",
    },
    {
      moduleNumber: 2,
      moduleSlug: "getting-customers",
      title: "Getting customers",
      esTitle: "Consigue clientes",
      emoji: "📣",
      description: "Getting found online, honest reviews, marketing that pays for itself, and quotes and contracts that win and protect the job.",
      esDescription: "Aparecer en línea, reseñas honestas, mercadeo que se paga solo, y cotizaciones y contratos que ganan y protegen el trabajo.",
      lessons: m2,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "Setting up a free Google Business Profile",
        "What the FTC's 2024 rule on fake reviews bans",
        "Cost per job: which marketing earns its money",
        "CAN-SPAM rules and permission for texts",
        "New York's home improvement contract rules and the three-day right to cancel",
      ],
      scenario:
        "A landlord with Jaylen's card searches his business name before calling. Nothing comes up, so she calls the company at the top of Google Maps instead.",
    },
    {
      moduleNumber: 3,
      moduleSlug: "money-and-taxes",
      title: "Pricing, cash and taxes",
      esTitle: "Precios, efectivo e impuestos",
      emoji: "💵",
      description: "Pricing from real costs, cash flow and bookkeeping, and the taxes self-employed people owe, including New York sales tax.",
      esDescription: "Precios basados en costos reales, flujo de efectivo y contabilidad, y los impuestos que pagan los trabajadores independientes, incluido el impuesto sobre las ventas de Nueva York.",
      lessons: m3,
      level: "Beginner",
      estimatedMinutes: 66,
      whatYoullLearn: [
        "Direct costs, overhead, and paying yourself",
        "Markup versus margin",
        "Why a profitable month can still leave you short of cash",
        "Self-employment tax and quarterly estimated payments",
        "The $2,000 1099 threshold and New York sales tax on repair work",
      ],
      scenario:
        "Jaylen charges $350 a job because a competitor's site says \"starting at $349.\" He's busy every week, and broke at the end of every month.",
    },
    {
      moduleNumber: 4,
      moduleSlug: "official-and-protected",
      title: "Making it official and protecting it",
      esTitle: "Formaliza y protege tu negocio",
      emoji: "🛡️",
      description: "Sole proprietor or LLC, licenses and insurance, hiring your first helper, and protecting the business from scams.",
      esDescription: "Propietario único o LLC, licencias y seguros, cómo contratar a tu primer ayudante, y cómo proteger el negocio de estafas.",
      lessons: m4,
      level: "Beginner",
      estimatedMinutes: 64,
      whatYoullLearn: [
        "Assumed name certificates and New York LLC formation, including publication",
        "Current federal and New York ownership reporting rules",
        "Home improvement licenses and the main types of insurance",
        "Workers' comp, disability and Paid Family Leave with your first employee",
        "Stopping fake invoices and payment-change scams",
      ],
      scenario:
        "A property manager will only hire vendors with a business name, an EIN and a certificate of insurance. Jaylen's cousin says form an LLC today; a friend says LLCs in New York cost thousands.",
    },
  ],
};
