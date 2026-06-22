export type WeekNumber = 1 | 2 | 3 | 4;

export interface ProgramMeta {
  reference: string;
  totalDuration: string;
  rhythm: string;
  schedule: string;
  audience: string;
  caseCount: number;
}

export interface SafetyRule {
  number: 1 | 2 | 3 | 4 | 5;
  title: string;
  description: string;
}

export interface LearningObjective {
  number: number;
  text: string;
}

export type CaseBadge =
  | "Sécurité"
  | "Prompt Engineering"
  | "Documentation"
  | "Patient Education"
  | "Image Generation"
  | "Video Generation"
  | "Recherche"
  | "OCR"
  | "Multimodal"
  | "Médico-légal"
  | "Data Analysis"
  | "Excel / Data"
  | "Custom Assistant"
  | "Gouvernance";

export interface CaseDownload {
  filename: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  number: number;
  weekNumber: WeekNumber;
  badge: CaseBadge;
  title: string;
  shortDescription: string;
  module: string;
  duration: string;
  objective: string;
  steps: string[];
  prompt?: string;
  expectedOutput?: string;
  safetyNotes?: string[];
  downloads: CaseDownload[];
}

export interface Week {
  number: WeekNumber;
  theme: string;
  schedule: string;
  caseSlugs: string[];
}

export interface AgendaSlot {
  time: string;
  caseSlug: string;
  module: string;
}
