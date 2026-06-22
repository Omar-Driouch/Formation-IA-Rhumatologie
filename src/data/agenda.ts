import type { AgendaSlot, WeekNumber } from "./types";

export const AGENDA: Record<WeekNumber, AgendaSlot[]> = {
  1: [
    {
      time: "16h00 – 16h30",
      caseSlug: "cas-01-usages-surs",
      module: "Module 1 — Comprendre l'IA générative en santé",
    },
    {
      time: "16h30 – 17h00",
      caseSlug: "cas-02-prompt-expert",
      module: "Module 2 — Prompt Engineering médical (méthode C.R.O.P.S)",
    },
    {
      time: "17h00 – 17h30",
      caseSlug: "cas-03-compte-rendu",
      module: "Module 3 — IA pour la documentation médicale",
    },
    {
      time: "17h30 – 18h00",
      caseSlug: "cas-04-lettre-medecin-traitant",
      module: "Module 3 — IA pour la documentation médicale",
    },
  ],
  2: [
    {
      time: "16h00 – 16h30",
      caseSlug: "cas-05-fiche-patient-jak",
      module: "Module 4 — Communication patient, vulgarisation, images et vidéos",
    },
    {
      time: "16h30 – 17h00",
      caseSlug: "cas-06-schema-pedagogique",
      module: "Module 4 — Communication patient, vulgarisation, images et vidéos",
    },
    {
      time: "17h00 – 17h30",
      caseSlug: "cas-07-script-video",
      module: "Module 4 — Communication patient, vulgarisation, images et vidéos",
    },
    {
      time: "17h30 – 18h00",
      caseSlug: "cas-08-resumer-article",
      module: "Module 5 — Analyse de PDF, articles scientifiques et recommandations",
    },
  ],
  3: [
    {
      time: "16h00 – 16h30",
      caseSlug: "cas-09-comparer-recommandations",
      module: "Module 5 — Analyse de PDF, articles scientifiques et recommandations",
    },
    {
      time: "16h30 – 17h00",
      caseSlug: "cas-10-ocr-scanne",
      module: "Module 6 — OCR, documents scannés, images et multimodalité",
    },
    {
      time: "17h00 – 17h30",
      caseSlug: "cas-11-analyser-graphique",
      module: "Module 6 — OCR, documents scannés, images et multimodalité",
    },
    {
      time: "17h30 – 18h00",
      caseSlug: "cas-12-image-non-diagnostique",
      module: "Module 6 — OCR, documents scannés, images et multimodalité",
    },
  ],
  4: [
    {
      time: "16h00 – 16h25",
      caseSlug: "cas-13-file-active",
      module: "Module 7 — Data Analyst : faire parler les données anonymisées",
    },
    {
      time: "16h25 – 16h50",
      caseSlug: "cas-14-mini-dashboard",
      module: "Module 7 — Data Analyst : faire parler les données anonymisées",
    },
    {
      time: "16h50 – 17h15",
      caseSlug: "cas-15-assistant-redaction",
      module: "Module 8 — Créer un assistant IA personnalisé",
    },
    {
      time: "17h15 – 17h40",
      caseSlug: "cas-16-assistant-protocoles",
      module: "Module 8 — Créer un assistant IA personnalisé",
    },
    {
      time: "17h40 – 18h00",
      caseSlug: "cas-17-charte-usage",
      module: "Module 9 — Synthèse, charte d'usage et plan d'action",
    },
  ],
};
