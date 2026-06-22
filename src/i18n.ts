import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    translation: {
      nav: {
        programme: "Programme",
        agenda: "Agenda",
        back: "Retour",
      },
      header: {
        title: "Formation IA Rhumatologie",
      },
      landing: {
        eyebrow: "Programme de formation",
        cta: "📅 Voir l'agenda complet des 4 semaines →",
        positionnementTitle: "Positionnement",
        objectivesTitle: "Objectifs pédagogiques",
        objectivesIntro: "À l'issue de la formation, le participant sera capable de :",
        rulesTitle: "5 règles de sécurité médicale",
        rulesIntro: "Chaque cas d'usage est encadré par ces 5 règles.",
        casesTitle: "Les 17 cas d'usage — Programme sur 4 semaines",
        casesIntro:
          "Cliquez sur un cas pour ouvrir son atelier (objectif, étapes, prompt prêt à copier, exemple de résultat, matériel à télécharger).",
        kitTitle: "Kit pédagogique fourni",
        keyMessageLabel: "Message clé —",
        openCase: "Ouvrir le cas →",
      },
      agenda: {
        title: "Agenda — 4 semaines · Jeudi 16h00 – 18h00",
        subtitle:
          "Formation en 4 sessions courtes : un rendez-vous hebdomadaire de 2 heures, le jeudi soir, pour intégrer l'IA générative dans la pratique du rhumatologue, étape par étape.",
        back: "← Retour à la page principale",
        colTime: "Horaire",
        colCase: "Cas d'usage",
      },
      caseDetail: {
        breadcrumbProgramme: "Programme",
        breadcrumbWeek: "Semaine",
        breadcrumbCase: "Cas",
        objectiveTitle: "Objectif pédagogique",
        stepsTitle: "Marche à suivre",
        promptTitle: "Prompt prêt à copier",
        copy: "📋 Copier",
        copied: "✓ Copié !",
        expectedTitle: "Exemple de résultat attendu",
        safetyTitle: "Points de vigilance",
        downloadsTitle: "Matériel à télécharger",
        prev: "← Cas précédent",
        next: "Cas suivant →",
        seeAgenda: "📅 Agenda",
        backProgramme: "← Programme",
      },
      footer: {
        tagline:
          "Programme IA-RHUMATO · 4 semaines · Jeudi 16h00 – 18h00 · 17 cas d'usage · Documents anonymisés · Validation médicale systématique.",
      },
      notFound: {
        title: "Page introuvable",
        message: "Cette page n'existe pas ou a été déplacée.",
        cta: "← Retour au programme",
      },
      language: {
        switchTo: "Switch language",
      },
    },
  },
  en: {
    translation: {
      nav: {
        programme: "Programme",
        agenda: "Agenda",
        back: "Back",
      },
      header: {
        title: "AI in Rheumatology Training",
      },
      landing: {
        eyebrow: "Training programme",
        cta: "📅 See the full 4-week agenda →",
        positionnementTitle: "Positioning",
        objectivesTitle: "Learning objectives",
        objectivesIntro: "By the end of the training, the participant will be able to:",
        rulesTitle: "5 medical safety rules",
        rulesIntro: "Each use case is framed by these 5 rules.",
        casesTitle: "The 17 use cases — 4-week programme",
        casesIntro:
          "Click on a case to open its workshop (objective, steps, ready-to-copy prompt, expected outcome, downloadable material).",
        kitTitle: "Pedagogical kit provided",
        keyMessageLabel: "Key message —",
        openCase: "Open the case →",
      },
      agenda: {
        title: "Agenda — 4 weeks · Thursday 4:00 – 6:00 PM",
        subtitle:
          "Training in 4 short sessions: a weekly 2-hour appointment, Thursday evening, to integrate generative AI into rheumatology practice, step by step.",
        back: "← Back to main page",
        colTime: "Time",
        colCase: "Use case",
      },
      caseDetail: {
        breadcrumbProgramme: "Programme",
        breadcrumbWeek: "Week",
        breadcrumbCase: "Case",
        objectiveTitle: "Learning objective",
        stepsTitle: "Steps",
        promptTitle: "Ready-to-copy prompt",
        copy: "📋 Copy",
        copied: "✓ Copied!",
        expectedTitle: "Example of expected outcome",
        safetyTitle: "Safety notes",
        downloadsTitle: "Downloadable material",
        prev: "← Previous case",
        next: "Next case →",
        seeAgenda: "📅 Agenda",
        backProgramme: "← Programme",
      },
      footer: {
        tagline:
          "IA-RHUMATO Programme · 4 weeks · Thursday 4:00 – 6:00 PM · 17 use cases · Anonymised documents · Systematic medical validation.",
      },
      notFound: {
        title: "Page not found",
        message: "This page does not exist or has been moved.",
        cta: "← Back to programme",
      },
      language: {
        switchTo: "Changer la langue",
      },
    },
  },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: "fr",
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
});

export default i18n;
