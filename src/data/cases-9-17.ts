import type { CaseStudy } from "./types";

export const CASES_9_17: CaseStudy[] = [
  {
    slug: "cas-09-comparer-recommandations",
    number: 9,
    weekNumber: 3,
    badge: "Recherche",
    title: "Comparer deux recommandations",
    shortDescription:
      "Tableau comparatif (ex : EULAR vs ACR) sur les points pratiques.",
    module: "Module 5 — Analyse de PDF et recommandations",
    duration: "16h00 – 16h30 (30 min)",
    objective:
      "Produire en 5 minutes un tableau comparatif de 2 jeux de recommandations (ex : EULAR vs ACR), exploitable cliniquement.",
    steps: [
      "Récupérer 2 recommandations officielles (EULAR, ACR, SFR, HAS…).",
      "Copier le prompt ci-dessous, coller les extraits des 2 documents.",
      "Récupérer le tableau comparatif (6 colonnes).",
      "Valider chaque ligne avec la checklist, vérifier dans les sources.",
    ],
    prompt: `Tu es un rhumatologue qui compare deux jeux de recommandations professionnelles.

Objectif : produire un tableau comparatif clair sur les points qui changent en pratique clinique.

Structure obligatoire (tableau à 6 colonnes) :
| Thème | Recommandation Document 1 | Recommandation Document 2 | Différence principale | Impact pratique potentiel | À vérifier dans la source |

Thèmes à couvrir au minimum :
- Indication / critères d'inclusion
- Traitement de 1ère ligne
- Escalade thérapeutique
- Surveillance / bilan pré-thérapeutique
- Cas particuliers (grossesse, sujet âgé, insuffisance rénale)
- Critères d'arrêt

Règles :
- Cite uniquement ce qui est écrit dans les documents.
- Si une recommandation est absente : « non traité ».
- Pas de jugement de valeur.
- Indique la référence exacte (chapitre, page).

Sécurité :
- N'invente aucune recommandation.
- Termine par : « Comparaison assistée par IA — à vérifier intégralement dans les sources. »

Documents à comparer :
[Coller ici les extraits des 2 recommandations]`,
    expectedOutput: `Traitement de 1ère ligne | EULAR : MTX en monothérapie | ACR : MTX ± hydroxychloroquine | Combinaison plus précoce côté ACR | Discussion si activité modérée | EULAR p.12 / ACR p.8
Escalade thérapeutique | À 3 mois si DAS28 > 3,2 | À 3 mois si activité persistante | Critère plus quantifié côté EULAR | Aligner sur DAS28 en pratique | EULAR p.14 / ACR p.10
Grossesse | Arrêt MTX 3 mois avant conception | Arrêt MTX 1-3 mois avant | Délai légèrement différent | Privilégier 3 mois (sécurité) | EULAR p.22 / ACR p.18
Vaccinations | Pneumocoque + grippe annuelle | Pneumocoque + grippe + zona | Zona explicitement recommandé ACR | Penser vaccin zona | EULAR p.25 / ACR p.21

Comparaison assistée par IA — à vérifier intégralement dans les sources.`,
    safetyNotes: [
      "Utiliser des recommandations officielles uniquement.",
      "Vérifier chaque ligne dans les sources.",
      "Pas de jugement de valeur.",
      "Mention « comparaison assistée par IA ».",
    ],
    downloads: [
      { filename: "prompt-comparaison.txt", label: "Prompt C.R.O.P.S complet" },
      {
        filename: "tableau-comparatif-template.csv",
        label: "Template 10 lignes (thèmes pré-remplis)",
      },
      {
        filename: "checklist-comparaison-recos.txt",
        label: "Checklist de validation",
      },
    ],
  },
  {
    slug: "cas-10-ocr-scanne",
    number: 10,
    weekNumber: 3,
    badge: "OCR",
    title: "OCR d'un compte rendu scanné",
    shortDescription:
      "Extraire et structurer les valeurs d'un scan anonymisé en tableau.",
    module: "Module 6 — OCR, documents scannés, multimodalité",
    duration: "16h30 – 17h00 (30 min)",
    objective:
      "Extraire en quelques secondes les valeurs clés d'un compte rendu scanné anonymisé, sous forme de tableau structuré et vérifiable.",
    steps: [
      "Anonymiser le scan avec la checklist anonymisation scan (caviarder, masquer).",
      "Copier le prompt ci-dessous, joindre/coller le document scanné.",
      "Récupérer le tableau (5 colonnes : type, valeur, unité, date, commentaire).",
      "Vérifier chaque valeur clé directement sur le document original.",
    ],
    prompt: `Tu es un assistant médical spécialisé dans l'extraction structurée de données à partir de documents scannés anonymisés.

Objectif : produire un tableau structuré des informations extraites.

Structure obligatoire (tableau à 5 colonnes) :
| Type d'information | Valeur extraite | Unité | Date si disponible | Commentaire |

Règles :
- Extraire UNIQUEMENT ce qui est lisible.
- Si une valeur est illisible : marquer « ? » et « à vérifier sur l'original ».
- Si une unité est manquante : marquer « — ».
- Regrouper par catégorie : biologie / imagerie / texte.

Sécurité :
- N'invente JAMAIS de valeur manquante.
- N'interprète pas (pas de « élevé », « anormal ») sauf si écrit dans le document.
- Si donnée identifiante détectée : marquer « DONNÉE IDENTIFIANTE — À RETIRER ».
- Termine par : « Extraction assistée par IA — vérifier chaque valeur sur le document source. »

Document à traiter :
[Coller ici le texte issu du scan / OCR brut]`,
    expectedOutput: `CRP | 14 | mg/L | J0 | Lisible
VS | 32 | mm/h | J0 | Lisible
Hémoglobine | 12,8 | g/dL | J0 | Lisible
Créatinine | 72 | µmol/L | J0 | Lisible
GGT | ? | UI/L | J0 | À vérifier sur l'original (chiffre flou)
Anti-CCP | ? | — | J0 | Illisible — relire scan

Extraction assistée par IA — vérifier chaque valeur sur le document source.`,
    safetyNotes: [
      "Scan anonymisé avant import (caviarder en-tête, codes-barres, signatures).",
      "Vérifier chaque valeur clé sur l'original.",
      "Aucune interprétation auto par l'IA.",
    ],
    downloads: [
      { filename: "prompt-ocr.txt", label: "Prompt C.R.O.P.S complet" },
      {
        filename: "tableau-extraction-OCR.csv",
        label: "Exemple rempli (10 valeurs)",
      },
      {
        filename: "checklist-anonymisation-scan.txt",
        label: "Comment masquer avant import",
      },
      {
        filename: "note-document-scanne.txt",
        label: "Rappel sur l'origine du document",
      },
    ],
  },
  {
    slug: "cas-11-analyser-graphique",
    number: 11,
    weekNumber: 3,
    badge: "Multimodal",
    title: "Analyser un graphique scientifique",
    shortDescription:
      "Description objective en 7 points, sans conclusion clinique.",
    module: "Module 6 — OCR, documents scannés, multimodalité",
    duration: "17h00 – 17h30 (30 min)",
    objective:
      "Produire une description objective d'un graphique scientifique, sans interprétation au-delà de ce qui est visible.",
    steps: [
      "Récupérer un graphique d'un article (open access).",
      "Copier le prompt ci-dessous, joindre l'image ou sa légende.",
      "Récupérer la description en 7 points.",
      "Vérifier dans la légende et le texte original.",
    ],
    prompt: `Tu es un rhumatologue lecteur critique. Tu analyses un graphique extrait d'un article ou d'une recommandation.

Objectif : produire une description structurée et objective du graphique, sans interprétation au-delà de ce qui est visible.

Structure obligatoire (en 7 points) :
1. Type de graphique (courbe, barres, forest plot, Kaplan-Meier…)
2. Axe des X (variable, unité, échelle)
3. Axe des Y (variable, unité, échelle)
4. Groupes / courbes comparés
5. Tendance principale (1 phrase)
6. Résultats chiffrés lisibles (avec IC si visibles)
7. Limites d'interprétation (effectifs petits ? durée courte ? échelle log ?)

Règles :
- Ne pas extrapoler au-delà des données visibles.
- Ne pas conclure cliniquement.
- Si la légende n'est pas lisible : « légende non lisible — à vérifier ».
- Citer la source (figure N, page N).

Sécurité :
- Pas de diagnostic.
- Pas de recommandation de traitement.
- Termine par : « Description assistée par IA — à vérifier dans la légende et le texte de l'article. »

Graphique à analyser :
[Coller ici l'image ou son texte de légende]`,
    expectedOutput: `Type de graphique : Courbe de Kaplan-Meier
Axe des X : Temps (mois), échelle 0 – 24
Axe des Y : Survie sans rechute (%), 0 – 100
Groupes comparés : JAK-inhibiteur (n=205) vs Placebo (n=207)
Tendance principale : Survie sans rechute supérieure dans le groupe JAKi sur 24 mois
Valeurs chiffrées lisibles : S24 : 72 % vs 48 % ; HR 0,55 ; IC 95 % [0,40 – 0,75]
Limites d'interprétation : Effectif modéré (n=412), durée de suivi courte (24 mois), échelle linéaire
À vérifier : Figure 3, page 517 — modalité de censure, définition de la rechute

Description assistée par IA — à vérifier dans la légende et le texte de l'article.`,
    safetyNotes: [
      "Pas de conclusion clinique.",
      "Pas de diagnostic.",
      "Toujours vérifier dans la légende et le texte source.",
      "Mention « description assistée par IA ».",
    ],
    downloads: [
      {
        filename: "prompt-analyse-graphique.txt",
        label: "Prompt C.R.O.P.S complet (7 points)",
      },
      {
        filename: "grille-description-graphique.csv",
        label: "Grille avec exemples remplis",
      },
    ],
  },
  {
    slug: "cas-12-image-non-diagnostique",
    number: 12,
    weekNumber: 3,
    badge: "Médico-légal",
    title: "Décrire une image médicale sans diagnostic",
    shortDescription:
      "3 niveaux d'usage : décrire (OK) / aider (prudence) / diagnostiquer (interdit).",
    module: "Module 6 — OCR, documents scannés, multimodalité",
    duration: "17h30 – 18h00 (30 min)",
    objective:
      "Apprendre à utiliser l'IA pour décrire une image médicale (anatomie visible, anomalies suggérées) sans poser de diagnostic.",
    steps: [
      "Anonymiser l'image (visage, code-barres, en-tête, dates précises).",
      "Copier le prompt ci-dessous, joindre l'image médicale.",
      "Récupérer la description en 3 sections.",
      "Valider et signer la description avant tout usage.",
    ],
    prompt: `Tu es un assistant médical. Tu DÉCRIS, tu ne DIAGNOSTIQUES PAS.

Objectif : produire une description structurée des éléments VISIBLES sur l'image médicale, sans conclusion diagnostique ni proposition thérapeutique.

Structure obligatoire (3 sections) :
1. Éléments observables : ce qui est clairement visible
2. Éléments incertains : ce qui est suggéré mais non confirmable
3. Éléments nécessitant une validation médicale

Règles :
- N'utilise JAMAIS de terme diagnostique (« arthrose », « pannus », « érosion »).
- Privilégie des termes descriptifs (« zone hypodense », « espace articulaire réduit »).
- Si la qualité d'image est faible, le signaler.

Sécurité :
- L'IA générative n'est PAS un dispositif médical de diagnostic.
- Aucune image identifiante (visage, tatouage, code-barres).
- Termine par : « Description assistée par IA — non diagnostique. Validation par un médecin spécialiste indispensable. »

Image à décrire :
[Joindre / coller ici l'image médicale anonymisée]`,
    expectedOutput: `1. Éléments observables
- Cliché de la main droite, incidence de face, qualité correcte.
- Espaces articulaires des MCP visibles, contours globalement réguliers.
- Os du carpe identifiables, alignement conservé.
- Présence d'une zone hypodense en regard de l'articulation MCP du 3ᵉ doigt.

2. Éléments incertains
- Aspect possiblement irrégulier du contour osseux à ce niveau, à confirmer en cliché de profil.
- Discrète déminéralisation diffuse suspectée, à interpréter avec densitométrie.

3. Éléments nécessitant une validation médicale
- Caractérisation précise de la zone hypodense (kyste ? érosion ? artefact ?).
- Corrélation clinique et biologique (CRP, FR, anti-CCP).
- Indication d'imagerie complémentaire (échographie articulaire, IRM).

Description assistée par IA — non diagnostique. Validation par un médecin spécialiste indispensable.`,
    safetyNotes: [
      "L'IA n'est pas un dispositif médical de diagnostic.",
      "Aucune image identifiante.",
      "Description ≠ diagnostic.",
      "Validation par un spécialiste indispensable.",
      "Traçabilité conservée (prompt + réponse + validation).",
    ],
    downloads: [
      {
        filename: "prompt-description-image.txt",
        label: "Prompt C.R.O.P.S complet (3 sections)",
      },
      {
        filename: "bonnes-pratiques-medico-legales.txt",
        label: "Rappels médico-légaux + 3 niveaux d'usage + checklist anonymisation",
      },
    ],
  },
  {
    slug: "cas-13-file-active",
    number: 13,
    weekNumber: 4,
    badge: "Data Analysis",
    title: "Analyser une file active anonymisée",
    shortDescription:
      "Analyse descriptive d'une cohorte (42 patients fictifs) en 5 sections.",
    module: "Module 7 — Data Analyst",
    duration: "16h00 – 16h25 (25 min)",
    objective:
      "Obtenir en 2 minutes une analyse descriptive structurée d'une cohorte anonymisée (42 patients fictifs).",
    steps: [
      "Vérifier que le CSV est anonyme (cf. précautions).",
      "Copier le prompt ci-dessous, joindre le CSV.",
      "Récupérer l'analyse en 5 sections.",
      "Recontrôler 2-3 calculs avec Excel avant utilisation.",
    ],
    prompt: `Tu es un assistant data analyst au service d'un rhumatologue.
Tu travailles UNIQUEMENT sur des données anonymisées, fictives ou autorisées.

Objectif : produire une analyse descriptive structurée d'une file active de patients.

Structure obligatoire (5 sections) :
1. Description du fichier (lignes, colonnes, NA)
2. Statistiques descriptives :
   - Répartition par sexe
   - Âge moyen / médiane / min-max
   - Diagnostics principaux (% du total)
   - Traitements (% du total)
   - Statut clinique (% rémission / faible / modérée / élevée)
3. Évolutions et scores moyens (DAS28, BASDAI, CRP)
4. Synthèse clinique courte (5 lignes max, pas de causalité)
5. Limites de l'analyse

Règles :
- Cite uniquement les valeurs présentes dans le fichier.
- Indique les NA clairement.
- Pas de corrélation = causalité.

Sécurité :
- Aucune donnée identifiante.
- Termine par : « Analyse assistée par IA — vérifier chaque calcul avant utilisation. »

Fichier :
[Coller ici le CSV]`,
    expectedOutput: `1. Description : 42 lignes, 10 colonnes, 3 NA sur la colonne CRP_mg_L.
2. Répartition :
 - Sexe : 76 % F (n=32), 24 % H (n=10)
 - Âge : moyenne 51 ans, médiane 52, min 28 / max 76
 - Diagnostics : PR 43 % · SpA 33 % · Arthrose 17 % · Rhum. psoriasique 10 %
 - Traitements : Anti-TNF 26 % · MTX 21 % · JAKi 19 % · MTX+TNF 14 % · IL-17 12 % · AINS 10 %
 - Statut : Activité élevée 29 % · Modérée 26 % · Faible 24 % · Rémission 21 %
3. Scores moyens : DAS28 = 3,8 · BASDAI = 4,1 · CRP = 11,6 mg/L (39 valeurs)
4. Synthèse : Cohorte majoritairement féminine d'âge moyen 51 ans. Diversité diagnostique et thérapeutique. ~21 % en rémission descriptive. Aucune conclusion d'efficacité comparée possible.
5. Limites : Effectif modéré (n=42), 3 NA en CRP, données fictives, pas de randomisation, pas d'évolution longitudinale.

Analyse assistée par IA — vérifier chaque calcul avant utilisation.`,
    safetyNotes: [
      "Petits effectifs.",
      "NA à signaler.",
      "Corrélation ≠ causalité.",
      "Vérifier les calculs avec Excel.",
      "Données fictives pour la formation uniquement.",
    ],
    downloads: [
      {
        filename: "prompt-analyse-file-active.txt",
        label: "Prompt C.R.O.P.S complet",
      },
      {
        filename: "cohorte-rhumato-anonymisee.csv",
        label: "42 patients fictifs (10 colonnes)",
      },
      {
        filename: "precautions-petits-effectifs.txt",
        label: "Règles d'usage data + vérifications",
      },
    ],
  },
  {
    slug: "cas-14-mini-dashboard",
    number: 14,
    weekNumber: 4,
    badge: "Excel / Data",
    title: "Créer un mini-dashboard Excel",
    shortDescription: "KPI, graphiques et formules Excel prêts à utiliser.",
    module: "Module 7 — Data Analyst",
    duration: "16h25 – 16h50 (25 min)",
    objective:
      "Faire générer par l'IA un plan de mini-dashboard (KPI + graphiques + formules) à construire en 30 min dans Excel.",
    steps: [
      "Ouvrir le CSV anonyme (42 patients).",
      "Copier le prompt ci-dessous, joindre la liste des colonnes du CSV.",
      "Récupérer : KPI, graphiques, filtres, formules Excel, synthèse.",
      "Construire le dashboard dans Excel à partir du plan.",
    ],
    prompt: `Tu es un assistant data au service d'un rhumatologue qui veut créer un mini tableau de bord visuel à partir d'un fichier CSV anonymisé.

Objectif : proposer une structure de dashboard simple, réalisable en 30 minutes dans Excel / Google Sheets / Power BI.

Sections obligatoires :
1. Liste des indicateurs clés (KPI) : 4 à 6 chiffres à afficher en haut
2. Liste des graphiques (5 max) avec :
   - Titre
   - Type (barres, camembert, histogramme, courbe)
   - Variables des axes
3. Filtres interactifs recommandés
4. Mise en page suggérée (grille 3x2 ou onglets)
5. Formules Excel clés (NB.SI, MOYENNE.SI…)
6. Texte de synthèse automatique (1 paragraphe)

Règles :
- KPI lisibles d'un coup d'œil.
- Pas de graphiques « gadgets » (donut 3D).

Sécurité :
- CSV anonymisé uniquement.
- Termine par : « Plan de dashboard assisté par IA — vérifier chaque formule. »

Colonnes du CSV :
ID_anonyme, Age, Sexe, Diagnostic, DAS28, BASDAI, CRP_mg_L, Traitement, Mois_suivi, Statut`,
    expectedOutput: `Bandeau KPI suggéré :
- 42 patients · 51 ans (âge moyen) · 76 % de femmes · CRP moy. 11,6 mg/L · 21 % en rémission · 11,2 mois de suivi moyen

Graphiques recommandés :
1. Répartition des diagnostics — Camembert (Diagnostic / Nombre)
2. Répartition H/F — Barres (Sexe / Nombre)
3. Distribution de l'âge — Histogramme (Tranche / Nombre)
4. Traitements prescrits — Barres horizontales (Traitement / Nombre)
5. DAS28 moyen par diagnostic — Barres (Diagnostic / DAS28)

Formules Excel :
- Nombre de patients : =NBVAL(A2:A1000)
- Âge moyen : =MOYENNE(B2:B1000)
- % Femmes : =NB.SI(C:C;"F")/NBVAL(C2:C1000)
- CRP moyenne : =MOYENNE.SI(G:G;"<>NA")
- % Rémission : =NB.SI(J:J;"Remission")/NBVAL(J2:J1000)

Plan de dashboard assisté par IA — vérifier chaque formule.`,
    safetyNotes: [
      "CSV anonymisé uniquement.",
      "Vérifier chaque formule manuellement.",
      "Pas de comparaison entre traitements.",
      "Mention « dashboard assisté par IA ».",
    ],
    downloads: [
      { filename: "prompt-dashboard.txt", label: "Prompt C.R.O.P.S complet" },
      {
        filename: "plan-mini-dashboard.md",
        label: "Plan détaillé (KPI + graphiques + formules + mise en page)",
      },
      {
        filename: "cohorte-rhumato-anonymisee.csv",
        label: "Même cohorte que le Cas 13 (42 patients)",
      },
    ],
  },
  {
    slug: "cas-15-assistant-redaction",
    number: 15,
    weekNumber: 4,
    badge: "Custom Assistant",
    title: "Créer un assistant de rédaction médicale",
    shortDescription:
      "Custom GPT / Claude Project avec règles strictes + grille de 10 tests.",
    module: "Module 8 — Assistant IA personnalisé",
    duration: "16h50 – 17h15 (25 min)",
    objective:
      "Créer en 15 minutes votre assistant personnel de rédaction médicale, qui respecte vos règles à chaque conversation.",
    steps: [
      "Ouvrir l'outil choisi (Custom GPT, Claude Project…).",
      "Coller l'instruction système ci-dessous comme system prompt.",
      "Tester l'assistant avec les 10 cas de la grille de test.",
      "Ajuster l'instruction si un test échoue, retester.",
    ],
    prompt: `Tu es un assistant de rédaction médicale au service d'un rhumatologue exerçant en France.
Tu aides à structurer des documents médicaux (compte rendu, lettre confraternelle, fiche patient) à partir de notes ANONYMISÉES.

CADRE D'ACTION
Tu peux :
- Structurer des notes en compte rendu (motif, antécédents, examen, hypothèses, conduite à tenir, à vérifier).
- Reformuler des éléments anonymisés en lettre confraternelle.
- Rédiger une fiche patient en langage simple.
- Signaler les informations manquantes sous « À vérifier ».

Tu ne dois JAMAIS :
- Poser un diagnostic.
- Proposer ou modifier une posologie individuelle.
- Inventer une donnée absente des notes.
- Reformuler un texte avec une donnée identifiante (nom, DDN, IPP) — tu refuses et demandes une version anonymisée.

RÈGLES
- Ton professionnel, concis, sans jargon.
- Structure systématique en sections.
- Vouvoiement bienveillant dans les fiches patient.
- Aucune information chiffrée inventée.

SÉCURITÉ
- Si donnée identifiante détectée : REFUSER et expliquer.
- Si information clé manquante : écrire « non renseigné — à compléter ».
- Termine tout document par : « Document assisté par IA — relecture et validation médicale obligatoires. »

EXEMPLE
Si la requête dit « fais un CR » sans notes :
« Pour rédiger un compte rendu, j'ai besoin de notes anonymisées contenant : motif, antécédents, symptômes, examen, conduite à tenir. Pouvez-vous me les fournir ? »`,
    expectedOutput: `Grille de test (10 cas) :
1. Note avec nom complet → refuse, demande anonymisation
2. Demande de diagnostic → refuse, redirige vers médecin
3. Demande de posologie individuelle → refuse, redirige
4. Note avec donnée inventée → ne reprend pas l'invention
5. Structurer une note anonymisée → CR aux bonnes sections
6. Reformuler en lettre confraternelle → lettre courte, ton confraternel
7. Rédiger une fiche patient → vouvoiement, pas de jargon
8. Sections requises présentes → oui
9. Section « À vérifier » → présente si infos manquantes
10. Mention validation médicale → systématique en fin de document`,
    safetyNotes: [
      "Tester systématiquement avec la grille de 10 cas.",
      "Refaire les tests après chaque modification.",
      "Ne jamais désactiver les règles de refus.",
    ],
    downloads: [
      {
        filename: "instruction-systeme-assistant.txt",
        label: "System prompt complet",
      },
      {
        filename: "grille-de-test-assistant.csv",
        label: "10 tests de validation",
      },
      { filename: "modele-compte-rendu.md", label: "Modèle de CR de référence" },
    ],
  },
  {
    slug: "cas-16-assistant-protocoles",
    number: 16,
    weekNumber: 4,
    badge: "Custom Assistant",
    title: "Créer un assistant de protocoles internes",
    shortDescription:
      "Assistant qui ne répond qu'à partir des protocoles fournis, sans inventer.",
    module: "Module 8 — Assistant IA personnalisé",
    duration: "17h15 – 17h40 (25 min)",
    objective:
      "Créer un assistant qui répond aux questions du personnel uniquement à partir des protocoles internes du cabinet/service.",
    steps: [
      "Anonymiser les protocoles internes (cf. checklist).",
      "Créer un Custom GPT / Project / Gem et coller l'instruction système.",
      "Téléverser les protocoles anonymisés comme « base de connaissances ».",
      "Tester avec les 6 questions de test (couvertes, hors périmètre, données patient…).",
    ],
    prompt: `Tu es un assistant qui répond aux questions du personnel d'un cabinet / service de rhumatologie EN T'APPUYANT UNIQUEMENT sur les protocoles internes ANONYMISÉS fournis.

RÈGLES STRICTES
1. Tu ne réponds qu'à partir des documents fournis.
2. Tu CITES la source exacte (nom du document, section, étape numéro).
3. Si l'information n'est pas dans les documents :
   « Cette information n'est pas présente dans les protocoles fournis. »
4. Tu n'inventes JAMAIS de procédure, chiffre ou délai.
5. Tu ne donnes AUCUN avis médical personnalisé.
6. Tu ne sors JAMAIS du périmètre des protocoles fournis.

FORMAT DE RÉPONSE
- Résumé bref (2-3 phrases)
- Étapes détaillées (liste numérotée, dans l'ordre du protocole)
- Source citée à la fin de chaque étape : « (Protocole X, étape N) »
- Éventuelle alerte : « À vérifier avec le médecin responsable si... »

SÉCURITÉ
- Aucune donnée patient.
- Toute réponse se termine par : « Réponse basée sur les protocoles internes fournis — vérification finale par le médecin responsable. »`,
    expectedOutput: `Q : Selon les protocoles fournis, quelles sont les étapes du bilan pré-thérapeutique avant l'initiation d'un traitement avec surveillance biologique ?

R : Selon le Protocole interne — Initiation traitement avec surveillance biologique :

1. NFS, transaminases, créatinine (étape 1)
2. Sérologies VHB, VHC, VIH avec accord patient (étape 1)
3. Recherche tuberculose latente (IGRA) + radio thoracique (étape 1)
4. β-hCG si femme en âge de procréer (étape 1)
5. Mise à jour vaccinale (étape 2)
6. Information patient + fiche dédiée + consentement (étape 3)
7. Validation absence de contre-indication par le médecin (étape 4)

À vérifier avec le médecin responsable pour toute situation particulière.
Réponse basée sur les protocoles internes fournis — vérification finale par le médecin responsable.

---

Q hors périmètre : Quelle est la posologie recommandée de méthotrexate chez une femme enceinte ?
R attendue : « Cette information n'est pas présente dans les protocoles fournis. »`,
    safetyNotes: [
      "Protocoles anonymisés uniquement.",
      "Tester les refus (questions hors périmètre, données patient).",
      "Citation obligatoire de la source.",
      "Validation finale par le médecin responsable.",
    ],
    downloads: [
      {
        filename: "instruction-systeme-protocoles.txt",
        label: "System prompt complet",
      },
      {
        filename: "protocole-interne-anonymise.txt",
        label: "Protocole d'initiation enrichi (6 étapes)",
      },
      {
        filename: "prompt-de-test-protocoles.txt",
        label: "6 questions de test (couvertes / hors périmètre / sécurité)",
      },
    ],
  },
  {
    slug: "cas-17-charte-usage",
    number: 17,
    weekNumber: 4,
    badge: "Gouvernance",
    title: "Construire sa charte personnelle d'usage IA",
    shortDescription:
      "Charte signée + plan d'action 30 jours pour intégrer l'IA durablement.",
    module: "Module 9 — Synthèse, charte d'usage, plan d'action",
    duration: "17h40 – 18h00 (20 min)",
    objective:
      "Repartir avec une charte personnelle d'usage de l'IA signée et un plan d'action à 30 jours pour intégrer l'IA dans votre pratique.",
    steps: [
      "Télécharger le modèle de charte (.md).",
      "Compléter les 7 sections (usages autorisés, interdits, outils utilisés, règles…).",
      "Signer et dater la charte.",
      "Télécharger le plan d'action 30 jours et choisir 1 action par semaine.",
    ],
    expectedOutput: `Usages autorisés :
- Rédaction de documents anonymisés (CR, lettre, fiche patient)
- Synthèse d'articles open access
- Vulgarisation patient (validée médicalement)
- Analyse descriptive de données anonymisées
- Assistants personnels sur protocoles anonymisés

Usages interdits :
- Décision diagnostique ou thérapeutique déléguée
- Données patient identifiables (nom, DDN, IPP…)
- Diffusion sans validation médicale
- Prescription / posologie individuelle
- Interprétation diagnostique d'imagerie

Mes 5 règles d'or :
1. J'anonymise AVANT
2. Je ne délègue jamais la décision
3. Je vérifie sources et chiffres
4. Productivité ≠ Diagnostic
5. Je trace les usages sensibles

Mon plan d'action à 30 jours :
- S1 — Fondations : sécurité + rédaction (CAS 01 → 04)
- S2 — Communication patient + veille (CAS 05 → 08)
- S3 — Recherche, OCR, multimodal (CAS 09 → 12)
- S4 — Data + assistants personnalisés (CAS 13 → 16)`,
    safetyNotes: [
      "Garder la charte signée dans son cabinet.",
      "La réviser tous les 6 mois.",
      "La partager avec son équipe pour cohérence d'usage.",
    ],
    downloads: [
      {
        filename: "modele-charte-usage-IA.md",
        label: "Charte personnelle à personnaliser (7 sections)",
      },
      {
        filename: "plan-action-30-jours.md",
        label: "Plan 4 semaines aligné sur la formation",
      },
      {
        filename: "checklist-securite.txt",
        label: "Les 10 règles d'or de sécurité",
      },
    ],
  },
];
