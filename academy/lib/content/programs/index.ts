import { Program } from "@/types/program";
import { constructionCore } from "./construction-core";
import { electricalPlumbingHvac } from "./electrical-plumbing-hvac";
import { cdlLogistics } from "./cdl-logistics";
import { weldingSolar } from "./welding-solar";
import { osha30 } from "./osha-30";
import { securityGuard } from "./security-guard";
import { careerReadiness } from "./career-readiness";
import { entrepreneurshipLab } from "./entrepreneurship-lab";

/**
 * Every program-style course in the Academy: the four trade tracks and the
 * foundations that use the shared program pages. A track whose modules have
 * no lessons yet still gets a course page, which lists them as coming soon.
 */
export const programList: Program[] = [
  constructionCore,
  electricalPlumbingHvac,
  cdlLogistics,
  weldingSolar,
  osha30,
  securityGuard,
  careerReadiness,
  entrepreneurshipLab,
];

export const programs: Record<string, Program> = Object.fromEntries(
  programList.map((p) => [p.slug, p])
);
