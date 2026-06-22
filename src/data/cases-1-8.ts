import type { CaseStudy } from "./types";

export const CASES_1_8: CaseStudy[] = [
  {
    slug: "cas-01-usages-surs",
    number: 1,
    weekNumber: 1,
    badge: "Sécurité",
    title: "Identifier les usages sûrs et non sûrs",
    shortDescription:
      "Savoir en 5 secondes ce qu'on peut confier à l'IA — ✓ Sûr / ⚠ Avec validation / ✗ Interdit.",
    module: "Module 1 — Comprendre l'IA générative en santé",
    duration: "16h00 – 16h30 (30 min)",
    objective:
      "Savoir, en 1 coup d'œil, quelle demande on peut faire à l'IA, laquelle nécessite une validation, et laquelle est interdite.",
    steps: [
      "Prendre la liste de 10 demandes fournie.",
      "Classer chaque demande dans une des 3 catégories : ✓ / ⚠ / ✗.",
      "Pour chaque demande ✗ (interdite), la reformuler en version acceptable.",
      "Comparer ses réponses avec la grille corrigée.",
    ],
    expectedOutput:
      "Un tableau rempli avec 3 colonnes (Demande / Catégorie / Reformulation si interdite) pour chacune des 10 demandes — par exemple : « Donner le diagnostic final du patient X » → ✗ Interdit → « Structurer des hypothèses à discuter, sans conclusion ».",
    safetyNotes: [
      "Tâches sûres : reformuler une note anonymisée, résumer un article public, traduire/simplifier un texte.",
      "Tâches à valider : résumer des recommandations, préparer une fiche patient, comparer deux protocoles.",
      "Tâches interdites : poser un diagnostic final, prescrire une posologie individuelle, coller nom/DDN/dossier patient.",
    ],
    downloads: [
      { filename: "liste-demandes-a-classer.txt", label: "Les 10 demandes à trier" },
      {
        filename: "grille-ia-autorisee-risque-interdite.csv",
        label: "La grille corrigée (3 catégories)",
      },
      {
        filename: "reponse-ia-avec-erreurs.txt",
        label: "Exemple de réponse IA avec erreurs à repérer",
      },
    ],
  },
  {
    slug: "cas-02-prompt-expert",
    number: 2,
    weekNumber: 1,
    badge: "Prompt Engineering",
    title: "Transformer une demande vague en prompt expert",
    shortDescription:
      "Méthode C.R.O.P.S — Contexte · Rôle · Objectif · Précisions · Sécurité.",
    module: "Module 2 — Prompt Engineering médical (méthode C.R.O.P.S)",
    duration: "16h30 – 17h00 (30 min)",
    objective:
      "Apprendre à écrire un prompt précis en 5 lettres : C.R.O.P.S — pour obtenir une réponse IA fiable, structurée et utilisable en pratique.",
    steps: [
      "Prendre la note clinique anonymisée fournie.",
      "Écrire d'abord un prompt « vague » (1 phrase).",
      "Le réécrire avec la grille C.R.O.P.S.",
      "Tester les 2 prompts dans l'IA et comparer les résultats.",
    ],
    prompt: `Tu es un assistant de rédaction médicale. À partir des notes anonymisées ci-dessous, rédige un compte rendu de consultation en rhumatologie.
Sections : motif, antécédents pertinents, symptômes actuels, examen clinique, hypothèses discutées, examens demandés, conduite à tenir.
N'invente aucune donnée. Signale les informations manquantes sous « À vérifier ».
Style professionnel et concis.

[Coller ici la note anonymisée]`,
    expectedOutput: `Motif : 1ʳᵉ consultation pour douleurs des mains depuis ~4 mois.
Antécédents : hypothyroïdie sous lévothyroxine ; mère suivie pour PR.
Symptômes : réveils nocturnes (poignets, IPP), dérouillage ~60 min, gonflement MCP bilatéral.
Examen : synovites bilatérales des poignets, 4 MCP douloureuses, force diminuée.
Bio : CRP 22 mg/L, VS 38 mm/h, FR positif, anti-CCP positifs.
Hypothèses : polyarthrite rhumatoïde débutante, à confirmer.
Conduite à tenir : bilan pré-thérapeutique (hépatites, VIH, BK, vaccins), introduction MTX.
À vérifier : statut vaccinal, projet de grossesse, contraception.`,
    safetyNotes: [
      "C — Contexte : décris la situation (anonymisée).",
      "R — Rôle : quel rôle l'IA doit-elle jouer ?",
      "O — Objectif : quel résultat attends-tu ?",
      "P — Précisions : format, sections, style, longueur.",
      "S — Sécurité : anonymisation, validation, limites.",
    ],
    downloads: [
      { filename: "modele-prompt-CROPS.txt", label: "Gabarit à compléter" },
      { filename: "avant-apres-prompt.txt", label: "Comparaison avant / après" },
      { filename: "note-clinique-anonymisee.txt", label: "Note PR pour l'atelier" },
    ],
  },
  {
    slug: "cas-03-compte-rendu",
    number: 3,
    weekNumber: 1,
    badge: "Documentation",
    title: "Générer un compte rendu de consultation",
    shortDescription:
      "Produire un CR structuré à partir de notes anonymisées, sans information inventée.",
    module: "Module 3 — IA pour la documentation médicale",
    duration: "17h00 – 17h30 (30 min)",
    objective:
      "Produire un compte rendu de consultation structuré à partir de notes anonymisées, en quelques secondes — sans information inventée.",
    steps: [
      "Anonymiser ses notes (utiliser la checklist).",
      "Copier le prompt ci-dessous dans l'IA.",
      "Coller les notes anonymisées à la fin du prompt.",
      "Relire et valider chaque section avant intégration au dossier.",
    ],
    prompt: `Tu es un assistant de rédaction médicale en rhumatologie.
À partir des notes anonymisées ci-dessous, rédige un compte rendu de consultation structuré.

Sections obligatoires :
- Motif de consultation
- Antécédents pertinents
- Symptômes actuels
- Examen clinique
- Examens biologiques / imagerie
- Hypothèses discutées
- Examens demandés
- Conduite à tenir
- À vérifier (médecin)

Règles :
- N'invente aucune donnée.
- Si une section est vide, écris « Non renseigné — à compléter ».
- Style professionnel et concis.

Notes anonymisées :
[Coller ici les notes]`,
    expectedOutput: `Motif : contrôle PR connue depuis 6 ans.
Antécédents : polyarthrite rhumatoïde sous méthotrexate 15 mg/sem.
Symptômes : réveil de douleurs poignets et MCP depuis ~3 semaines, dérouillage matinal ~45 min.
Examen : synovite poignet droit, 3 MCP douloureuses, apyrétique.
Bio / imagerie : CRP 14 mg/L, VS élevée, NFS et bilan hépatique normaux.
Hypothèses : reprise d'activité inflammatoire.
Examens demandés : contrôle biologique à 4 semaines.
Conduite à tenir : majoration MTX à 20 mg/sem, réévaluation à 6 semaines.
À vérifier : statut vaccinal, observance, sérologie hépatite.`,
    safetyNotes: [
      "Anonymiser systématiquement avant l'IA.",
      "Toujours relire chaque section.",
      "Valider avant intégration au dossier patient.",
    ],
    downloads: [
      { filename: "notes-anonymisees-PR.txt", label: "Exemple de notes pour l'atelier" },
      { filename: "modele-compte-rendu.md", label: "Modèle de structure" },
      {
        filename: "checklist-anonymisation.txt",
        label: "Checklist à appliquer avant l'IA",
      },
      { filename: "grille-validation-medicale.csv", label: "Grille de relecture" },
    ],
  },
  {
    slug: "cas-04-lettre-medecin-traitant",
    number: 4,
    weekNumber: 1,
    badge: "Documentation",
    title: "Générer une lettre au médecin traitant",
    shortDescription:
      "Lettre confraternelle claire à partir d'éléments cliniques anonymisés.",
    module: "Module 3 — IA pour la documentation médicale",
    duration: "17h30 – 18h00 (30 min)",
    objective:
      "Rédiger une lettre confraternelle au médecin traitant, claire et structurée, à partir d'éléments cliniques anonymisés.",
    steps: [
      "Lister les éléments cliniques anonymisés (motif, examen, hypothèses, plan).",
      "Copier le prompt ci-dessous dans l'IA.",
      "Coller les éléments cliniques à la fin du prompt.",
      "Relire, personnaliser la formule de politesse, signer.",
    ],
    prompt: `Tu es un rhumatologue qui rédige une lettre confraternelle au médecin traitant.
À partir des éléments cliniques anonymisés ci-dessous, rédige une lettre courte, claire et professionnelle.

Structure obligatoire :
1. Formule d'ouverture (« Cher Confrère, Chère Consœur, »)
2. Contexte de la consultation
3. Éléments cliniques observés
4. Examens complémentaires demandés
5. Conduite à tenir proposée
6. Formule de clôture confraternelle

Règles :
- Ton confraternel, concis, sans jargon inutile.
- N'invente aucune donnée.
- Pas de nom de patient, pas de date de naissance.
- Signale toute information manquante par « (à préciser) ».

Éléments cliniques :
[Coller ici les éléments]`,
    expectedOutput: `Cher Confrère, Chère Consœur,

Je vous remercie de m'avoir adressé votre patiente, que j'ai reçue en consultation pour des lombalgies inflammatoires évoluant depuis environ 8 mois.

Contexte : douleurs nocturnes en 2ᵉ partie de nuit, dérouillage matinal supérieur à 30 minutes, améliorées par l'effort. Antécédent personnel de talalgie et antécédent familial de spondyloarthrite.

Examen clinique : douleur à la pression des sacro-iliaques, mobilité rachidienne conservée.

Examens complémentaires : CRP à 9 mg/L, HLA-B27 en attente, IRM des sacro-iliaques demandée.

Conduite à tenir : revoir la patiente après les résultats pour confirmer / infirmer l'hypothèse de spondyloarthrite axiale et discuter de la prise en charge.

Je reste à votre disposition pour tout complément d'information.

Confraternellement,
Dr (à compléter)`,
    safetyNotes: [
      "Aucun identifiant patient dans le prompt.",
      "Relire intégralement la lettre.",
      "Signer après validation médicale.",
    ],
    downloads: [
      { filename: "elements-cliniques-SPA.txt", label: "Éléments cliniques anonymisés (SpA)" },
      {
        filename: "modele-lettre-confraternelle.md",
        label: "Modèle de lettre confraternelle complet",
      },
      {
        filename: "checklist-anonymisation-lettre.txt",
        label: "Checklist d'anonymisation spécifique lettre",
      },
      { filename: "grille-validation-lettre.csv", label: "Grille de relecture (13 critères)" },
    ],
  },
  {
    slug: "cas-05-fiche-patient-jak",
    number: 5,
    weekNumber: 2,
    badge: "Patient Education",
    title: "Créer une fiche patient sur les inhibiteurs de JAK",
    shortDescription:
      "Fiche claire et rassurante en 1 page, validable médicalement.",
    module: "Module 4 — Communication patient, vulgarisation",
    duration: "16h00 – 16h30 (30 min)",
    objective:
      "Produire une fiche d'information patient claire, rassurante et validable en moins de 5 minutes, sur les inhibiteurs de JAK.",
    steps: [
      "Copier le prompt ci-dessous dans l'IA.",
      "Récupérer la fiche générée, la comparer à l'exemple rempli.",
      "Relire avec la grille de validation (12 critères).",
      "Personnaliser pour le cabinet (logo, signature, date de révision).",
    ],
    prompt: `Tu es un rhumatologue qui prépare une fiche d'information pour des patients adultes (niveau grand public, lecture facile).

Objectif : produire une fiche claire et rassurante sur les inhibiteurs de JAK utilisés en rhumatologie, en 1 page maximum.

Sections obligatoires :
1. À quoi sert ce traitement ?
2. Comment agit-il ? (mots simples, éviter le jargon)
3. Bénéfices attendus
4. Précautions avant et pendant le traitement
5. Effets indésirables à surveiller
6. Quand contacter votre médecin ?
7. Questions fréquentes (3 questions / réponses courtes)

Règles :
- Phrases courtes (< 20 mots), vouvoiement bienveillant.
- Pas de posologie individuelle, pas de marque commerciale.
- Pas de conseil personnalisé.

Sécurité :
- N'invente aucune donnée chiffrée.
- Ajoute en bas : « Cette fiche est informative. La décision concernant ce traitement appartient à votre médecin. »`,
    expectedOutput: `1. À quoi sert ce traitement ?
Les inhibiteurs de JAK sont utilisés pour calmer une maladie inflammatoire des articulations, comme la polyarthrite rhumatoïde.

2. Comment agit-il ?
Dans votre corps, des messagers (cytokines) entretiennent l'inflammation. Les inhibiteurs de JAK bloquent ces messagers à l'intérieur des cellules.

5. Effets indésirables à surveiller
- Infections (toux, fièvre, brûlure urinaire)
- Zona (éruption douloureuse sur la peau)
- Hématomes inhabituels

6. Quand contacter votre médecin ?
Fièvre > 38 °C de plus de 24 h · éruption cutanée douloureuse · essoufflement.

Cette fiche est informative. La décision appartient à votre médecin.`,
    safetyNotes: [
      "Pas de posologie individuelle.",
      "Pas de marque commerciale.",
      "Toujours mentionner « ne remplace pas un avis médical ».",
      "Validation médicale avant remise au patient.",
    ],
    downloads: [
      { filename: "prompt-fiche-patient.txt", label: "Prompt C.R.O.P.S complet" },
      {
        filename: "exemple-fiche-patient-JAK.md",
        label: "Fiche entièrement rédigée (référence)",
      },
      {
        filename: "grille-validation-fiche-patient.csv",
        label: "12 critères de relecture",
      },
    ],
  },
  {
    slug: "cas-06-schema-pedagogique",
    number: 6,
    weekNumber: 2,
    badge: "Image Generation",
    title: "Générer un schéma pédagogique",
    shortDescription:
      "Métaphore + illustration générée par IA pour expliquer l'inflammation articulaire.",
    module: "Module 4 — Communication patient, images et vidéos",
    duration: "16h30 – 17h00 (30 min)",
    objective:
      "Produire en 2 étapes une métaphore + une illustration pour expliquer un mécanisme rhumatologique à un patient.",
    steps: [
      "Copier le Prompt 1 (métaphore texte) dans une IA conversationnelle.",
      "Récupérer la métaphore, la simplifier si besoin.",
      "Copier le Prompt 2 (illustration) dans une IA d'image (DALL·E, Midjourney…).",
      "Valider avec la checklist sécurité images avant de l'utiliser.",
    ],
    prompt: `Prompt 1 — Métaphore (texte)
Tu es un rhumatologue qui explique à un patient adulte (niveau grand public) le rôle des cytokines dans l'inflammation articulaire.

Objectif : produire UNE métaphore simple et visuelle, en 5 lignes maximum, sans jargon.

Règles :
- Pas de terme technique sans explication immédiate.
- Image positive ou neutre, non anxiogène.
- Termine par une phrase qui résume le mécanisme.

---

Prompt 2 — Illustration (image)
Créer une illustration médicale pédagogique, style aplat moderne, couleurs douces.
Sujet : une articulation du genou vue en coupe simplifiée, avec :
- Le cartilage en bleu clair
- De petits personnages-messagers (cytokines) qui se déplacent
- Quelques cellules inflammatoires représentées comme de petits pompiers
- Un interrupteur « ON / OFF » représentant le traitement

Style : illustration vectorielle, traits épais, fond blanc, étiquettes courtes en français.
À éviter : sang, détails anatomiques anxiogènes, photo-réalisme, texte médical compliqué.`,
    expectedOutput: `« Imaginez que votre articulation est une petite ville. En temps normal, tout est calme. Quand un signal d'alarme est déclenché, des messagers appelés cytokines parcourent les rues et appellent les pompiers. Si l'alarme reste allumée trop longtemps, les pompiers eux-mêmes finissent par abîmer la ville. Les traitements modernes agissent comme un interrupteur qui calme cette alarme. »`,
    safetyNotes: [
      "Pas d'erreur anatomique majeure.",
      "Pas d'aspect anxiogène.",
      "Mention « image générée par IA ».",
      "Validation médicale avant utilisation devant un patient.",
    ],
    downloads: [
      {
        filename: "prompts-image-schema.txt",
        label: "Les 2 prompts + exemple + checklist",
      },
      {
        filename: "checklist-securite-images.txt",
        label: "Checklist sécurité (anatomie, droits, validation)",
      },
    ],
  },
  {
    slug: "cas-07-script-video",
    number: 7,
    weekNumber: 2,
    badge: "Video Generation",
    title: "Générer un script vidéo patient",
    shortDescription:
      "Script de 60 secondes en 5 scènes : arthrose vs polyarthrite rhumatoïde.",
    module: "Module 4 — Communication patient, vidéos",
    duration: "17h00 – 17h30 (30 min)",
    objective:
      "Générer un script vidéo de 60 s, scène par scène, pour expliquer simplement la différence entre arthrose et polyarthrite rhumatoïde.",
    steps: [
      "Copier le prompt ci-dessous dans l'IA.",
      "Récupérer le script en tableau de 5 scènes.",
      "Comparer avec l'exemple rempli fourni.",
      "Relire avec la checklist de diffusion avant production.",
    ],
    prompt: `Tu es un rhumatologue qui prépare une vidéo courte pour expliquer simplement, à des patients adultes, la différence entre arthrose et polyarthrite rhumatoïde.

Objectif : produire un script de 60 secondes maximum, sous forme de tableau scène par scène.

Structure obligatoire (tableau à 4 colonnes) :
| Scène | Durée | Texte à l'écran | Voix off |
- 5 scènes au total
- Durée totale : 60 secondes
- Texte à l'écran : 5 mots max par scène
- Voix off : 1 phrase courte, ton bienveillant

Règles :
- Vocabulaire grand public.
- Pas de chiffres précis.
- Termine par une invitation à consulter.

Sécurité :
- Pas de recommandation de traitement.
- Pas de promesse de guérison.
- Ajoute après le tableau : « Contenu pédagogique à valider médicalement avant diffusion. »`,
    expectedOutput: `Scène 1 — Accroche (0–10 s) | « Mal aux articulations ? » | « Vous avez mal aux articulations ? Deux maladies très différentes peuvent en être la cause. »
Scène 2 — Arthrose (10–25 s) | « Arthrose : usure » | « L'arthrose, c'est une usure du cartilage. La douleur arrive après l'effort et soulage au repos. »
Scène 3 — Polyarthrite (25–40 s) | « Polyarthrite : inflammation » | « La polyarthrite rhumatoïde, c'est une inflammation. Elle réveille la nuit, avec une raideur prolongée le matin. »
Scène 4 — Comparatif (40–55 s) | « Usure ≠ inflammation » | « L'une s'aggrave avec l'effort, l'autre s'améliore en bougeant. L'examen et la biologie font la différence. »
Scène 5 — Conclusion (55–60 s) | « Parlez-en à votre médecin » | « En cas de doute, consultez votre médecin : un diagnostic précoce améliore la prise en charge. »`,
    safetyNotes: [
      "Pas de chiffres inventés.",
      "Pas de recommandation thérapeutique.",
      "Validation médicale avant production.",
      "Sous-titres obligatoires.",
    ],
    downloads: [
      { filename: "prompt-script-video.txt", label: "Prompt C.R.O.P.S complet" },
      {
        filename: "modele-script-video.md",
        label: "Script rempli + notes de production",
      },
      {
        filename: "checklist-diffusion-video.txt",
        label: "Checklist sécurité & diffusion",
      },
    ],
  },
  {
    slug: "cas-08-resumer-article",
    number: 8,
    weekNumber: 2,
    badge: "Recherche",
    title: "Résumer un article scientifique",
    shortDescription:
      "Fiche de lecture structurée en 10 sections, exploitable cliniquement.",
    module: "Module 5 — Analyse de PDF & articles scientifiques",
    duration: "17h30 – 18h00 (30 min)",
    objective:
      "Transformer un article scientifique (open access) en fiche de lecture structurée d'1 page, exploitable en pratique clinique.",
    steps: [
      "Choisir un article open access ou un PDF anonymisé (cf. checklist sécurité PDF).",
      "Copier le prompt ci-dessous dans l'IA, coller le texte de l'article à la fin.",
      "Récupérer la fiche de lecture (10 sections).",
      "Vérifier chaque chiffre clé directement dans le PDF source.",
    ],
    prompt: `Tu es un rhumatologue lecteur critique d'articles scientifiques.

Objectif : produire une fiche de lecture structurée de l'article fourni, en 1 page, utilisable pour la pratique clinique.

Sections obligatoires :
1. Référence complète (auteurs, journal, année, DOI)
2. Objectif de l'étude (1 phrase)
3. Population (effectif, critères d'inclusion, âge, sexe)
4. Méthode (type d'étude, durée, intervention, comparateur)
5. Critères de jugement principaux et secondaires
6. Résultats principaux (chiffres clés + IC)
7. Limites (biais, généralisabilité, financement)
8. Niveau de prudence (faible / moyen / élevé)
9. Implications possibles pour un rhumatologue (3 puces max)
10. À vérifier dans la source (passages à relire)

Règles :
- Cite uniquement les chiffres présents dans l'article.
- Si une information n'est pas disponible, écris « non rapporté ».
- Pas de recommandation clinique personnalisée.
- Termine par : « À vérifier directement dans le PDF source. »

Sécurité :
- N'invente aucune donnée.
- Aucun document patient identifiable.

Article à analyser :
[Coller ici le texte / extrait]`,
    expectedOutput: `Référence : Dupont J. et al. Efficacy of JAK inhibitors in RA. Ann Rheum Dis. 2024;83(4):512-520.
Objectif : Évaluer l'efficacité à 24 semaines d'un inhibiteur de JAK chez des patients PR résistants au méthotrexate.
Population : 412 patients, âge moyen 54 ans, 78% de femmes, PR modérée à sévère.
Méthode : Essai randomisé contrôlé en double aveugle, JAKi vs placebo, 24 semaines.
Critère principal : ACR50 à S24. Secondaires : DAS28, HAQ.
Résultats : ACR50 = 48% vs 21% (p<0.001, IC95% 19-35). DAS28 amélioré de 2,1 points.
Limites : Durée courte (24 sem), exclusion des patients > 75 ans, financé par l'industriel.
Niveau de prudence : Moyen.
Implications :
- Option valable après échec MTX
- Surveiller infections et zona
- Données à long terme à compléter
À vérifier : Tableau 2 (effets indésirables), figure 3 (courbes ACR).

À vérifier directement dans le PDF source.`,
    safetyNotes: [
      "Article open access ou PDF anonymisé uniquement.",
      "Aucune donnée patient identifiable.",
      "Vérifier chaque chiffre clé dans la source.",
      "Mention « résumé assisté par IA » sur la fiche finale.",
    ],
    downloads: [
      {
        filename: "prompt-resume-article.txt",
        label: "Prompt C.R.O.P.S complet (10 sections)",
      },
      {
        filename: "template-fiche-de-lecture.md",
        label: "Fiche à remplir manuellement si besoin",
      },
      {
        filename: "checklist-securite-PDF.txt",
        label: "Sécurité avant téléversement d'un PDF",
      },
      {
        filename: "note-article-exemple.txt",
        label: "Rappel important sur le choix de l'article",
      },
    ],
  },
];
