import type {
  LearningObjective,
  ProgramMeta,
  SafetyRule,
  Week,
} from "./types";

export const PROGRAM_META: ProgramMeta = {
  reference: "IA-RHUMATO · 4 sem.",
  totalDuration: "4 semaines · 8 heures",
  rhythm: "1 séance / semaine · 2 h",
  schedule: "Jeudi · 16h00 – 18h00",
  audience: "Rhumatologues & internes",
  caseCount: 17,
};

export const SAFETY_RULES: SafetyRule[] = [
  {
    number: 1,
    title: "Anonymiser avant l'IA",
    description:
      "Aucun identifiant patient (nom, DDN, IPP, adresse, téléphone…) ne doit jamais être envoyé à l'IA.",
  },
  {
    number: 2,
    title: "Ne jamais déléguer la décision",
    description:
      "L'IA peut assister, reformuler, structurer. La décision reste médicale.",
  },
  {
    number: 3,
    title: "Vérifier les sources",
    description:
      "Toute affirmation clinique ou scientifique doit être validée par le médecin.",
  },
  {
    number: 4,
    title: "Productivité ≠ Diagnostic",
    description:
      "Les usages documentaires et pédagogiques sont privilégiés. Les usages diagnostiques sont strictement encadrés.",
  },
  {
    number: 5,
    title: "Tracer les usages sensibles",
    description:
      "Conserver le prompt, la réponse, la version finale validée.",
  },
];

export const LEARNING_OBJECTIVES: LearningObjective[] = [
  { number: 1, text: "Comprendre le fonctionnement, les limites et les risques des outils d'IA générative." },
  { number: 2, text: "Construire des prompts fiables avec la méthode C.R.O.P.S." },
  { number: 3, text: "Appliquer une méthode stricte d'anonymisation des données patient." },
  { number: 4, text: "Générer des documents médicaux structurés à partir de notes anonymisées." },
  { number: 5, text: "Transformer du contenu complexe en explications pour le patient." },
  { number: 6, text: "Analyser des PDF, recommandations et articles scientifiques." },
  { number: 7, text: "Utiliser l'OCR sur des comptes rendus scannés anonymisés." },
  { number: 8, text: "Décrire graphiques et images sans poser de diagnostic." },
  { number: 9, text: "Créer fiches patient, schémas, scripts vidéo validables." },
  { number: 10, text: "Exploiter des données anonymisées (Excel, mini-dashboard)." },
  { number: 11, text: "Concevoir un assistant IA personnalisé." },
  { number: 12, text: "Définir sa charte personnelle d'usage IA." },
];

export const WEEKS: Week[] = [
  {
    number: 1,
    theme: "Fondations : sécurité, prompts & documentation",
    schedule: "Jeudi · 16h00 – 18h00",
    caseSlugs: [
      "cas-01-usages-surs",
      "cas-02-prompt-expert",
      "cas-03-compte-rendu",
      "cas-04-lettre-medecin-traitant",
    ],
  },
  {
    number: 2,
    theme: "Communication patient & vulgarisation",
    schedule: "Jeudi · 16h00 – 18h00",
    caseSlugs: [
      "cas-05-fiche-patient-jak",
      "cas-06-schema-pedagogique",
      "cas-07-script-video",
      "cas-08-resumer-article",
    ],
  },
  {
    number: 3,
    theme: "Recherche, OCR & multimodalité",
    schedule: "Jeudi · 16h00 – 18h00",
    caseSlugs: [
      "cas-09-comparer-recommandations",
      "cas-10-ocr-scanne",
      "cas-11-analyser-graphique",
      "cas-12-image-non-diagnostique",
    ],
  },
  {
    number: 4,
    theme: "Données, assistants personnalisés & charte d'usage",
    schedule: "Jeudi · 16h00 – 18h00",
    caseSlugs: [
      "cas-13-file-active",
      "cas-14-mini-dashboard",
      "cas-15-assistant-redaction",
      "cas-16-assistant-protocoles",
      "cas-17-charte-usage",
    ],
  },
];

export const PEDAGOGICAL_KIT: string[] = [
  "Grille « IA autorisée / à risque / interdite » (10 demandes corrigées)",
  "Modèle de prompt C.R.O.P.S + 3 exemples avant/après",
  "Checklists d'anonymisation (notes, lettre, scans, images)",
  "Modèle de compte rendu de consultation",
  "Modèle de lettre confraternelle",
  "Fiche patient JAK rédigée (exemple)",
  "Script vidéo patient (60 s) rempli",
  "Template de fiche de lecture (article)",
  "Template de tableau comparatif (recommandations)",
  "Tableau d'extraction OCR (exemple rempli)",
  "Grille de description de graphique",
  "Bonnes pratiques médico-légales (images)",
  "Cohorte fictive anonymisée (42 patients)",
  "Plan détaillé de mini-dashboard Excel",
  "Instructions système (assistant rédaction + protocoles)",
  "Grilles de test des assistants (10 + 6 cas)",
  "Modèle de charte d'usage IA",
  "Plan d'action à 30 jours (aligné sur les 4 semaines)",
  "Checklist sécurité — 10 règles d'or",
];

export const CLOSING_MESSAGE =
  "L'IA ne remplace pas le rhumatologue. Elle augmente sa capacité à documenter, synthétiser, expliquer, analyser et organiser. La valeur médicale reste dans le jugement clinique, l'expérience, la relation patient et la validation humaine.";
