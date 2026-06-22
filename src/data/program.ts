import { CASES_1_8 } from "./cases-1-8";
import { CASES_9_17 } from "./cases-9-17";
import type { CaseStudy, WeekNumber } from "./types";

export * from "./types";
export * from "./meta";
export * from "./agenda";

export const CASES: CaseStudy[] = [...CASES_1_8, ...CASES_9_17];

const CASE_BY_SLUG = new Map<string, CaseStudy>(
  CASES.map((c) => [c.slug, c]),
);

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return CASE_BY_SLUG.get(slug);
}

export function getCasesByWeek(weekNumber: WeekNumber): CaseStudy[] {
  return CASES.filter((c) => c.weekNumber === weekNumber);
}

export function getAdjacentCases(slug: string): {
  prev: CaseStudy;
  next: CaseStudy;
} {
  const index = CASES.findIndex((c) => c.slug === slug);
  const total = CASES.length;
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;
  return {
    prev: CASES[prevIndex]!,
    next: CASES[nextIndex]!,
  };
}
