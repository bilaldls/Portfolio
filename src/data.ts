// Contenu du site ET du CV : un seul endroit à modifier.
// Le site (src/) et le gabarit du CV (scripts/cv.mjs, commande « npm run cv ») lisent ce fichier.

type L = { fr: string; en: string };

// Typographie, appliquée à tous les textes exportés : espace insécable avant « : ; ! ? » et avant une unité.
// Sans elle, une ligne peut commencer par un deux-points, ou couper « 5,4 M ».
const typo = <T>(v: T): T =>
  typeof v === 'string'
    ? (v.replace(/ ([:;!?])/g, '\u00a0$1').replace(/(\d) (%|M\b|Go\b|GB\b|km\b)/g, '$1\u00a0$2') as T)
    : Array.isArray(v)
      ? (v.map(typo) as T)
      : v && typeof v === 'object'
        ? (Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typo(x)])) as T)
        : v;

// ───────── Interrupteur (une ligne à changer) ─────────

// Ochralab : « temps hebdomadaire de gestion des devis divisé par deux ».
// Passer à false pour retirer ce chiffre : il disparaît du site (bandeau de chiffres, parcours) et des deux CV.
export const DEVIS_DIVISE_PAR_DEUX = true;

// ───────── Identité ─────────

export const site = typo({
  name: 'Bilal Delais',
  role: 'Ingénieur IA',
  url: 'https://bilaldelais.com',
  title: 'Bilal Delais · Ingénieur IA, machine learning et IA générative',
  description: 'Ingénieur IA : agents IA et LLM déployés chez des clients, deep learning industriel, recherche appliquée. Ouvert aux CDI et aux missions.',
  email: 'delaisbilal@gmail.com',
  phone: '+33 6 77 61 91 91',
  linkedin: 'https://www.linkedin.com/in/bilal-delais-8903b518b/',
  github: 'https://github.com/bilaldls',
  cv: '/assets/CV_Bilal_Delais.pdf',
  cvEn: '/assets/CV_Bilal_Delais_EN.pdf',
  heroTitle: 'J’entraîne des modèles. Et moi avec.',
  heroSub: 'Bilal, ingénieur IA. Je construis des agents et des modèles IA, et je m’entraîne avec la même régularité.',
  updated: 'décembre 2026',
});

// ───────── Site : piliers, chiffres ─────────

export const pillars = typo([
  { code: 'P-01', title: 'Agents IA en production', text: 'Assistants LLM et agents branchés sur les vraies données d’une équipe, déployés et utilisés au quotidien.', tags: ['Claude API', 'RAG', 'Tool use', 'Ollama'] },
  { code: 'P-02', title: 'Deep learning industriel', text: 'Détection d’anomalies sur des séries temporelles de bancs d’essai moteurs-fusées, avec très peu d’exemples d’anomalies réelles.', tags: ['PyTorch', 'TranAD', 'LSTM-AE', 'SHAP'] },
  { code: 'P-03', title: 'Recherche appliquée', text: 'Vision, imagerie médicale, mécanique orbitale : des sujets différents, la même méthode, du protocole d’évaluation au code publié.', tags: ['Transformer', 'Few-shot', 'ViT'] },
]);

export const metrics = typo([
  { n: 300, pre: '~', suf: '', label: 'essais moteurs analysés chez ArianeGroup' },
  { n: 13, pre: '', suf: '', label: 'jeux de données comparés pour mesurer le domain shift' },
  ...(DEVIS_DIVISE_PAR_DEUX ? [{ n: 50, pre: '−', suf: ' %', label: 'de temps passé sur les devis, chez un client en production' }] : []),
  { n: 85, pre: '', suf: ' m', label: 'd’écart médian SGP4 sur l’ISS, contre 4,1 km avant la correction d’un bug de données' },
]);

// ───────── Projets (site, puis lignes du CV) ─────────
// L'ordre de ce tableau est l'ordre d'affichage : le numéro de figure en découle (Figure 1, 2, 3…).
// Un projet avec « sections » a sa page d'étude de cas (/projets/<slug>).
// « cv » : la ligne du projet sur le CV, **titre en gras** puis le texte.

type Section = { title: string; text?: string; list?: string[] };
type Project = {
  slug: string;
  cat: string;
  title: string;
  goal: string;
  text: string;
  tags?: string[];
  fig: string; // légende de la figure
  badge?: string; // pastille à côté de la catégorie
  code?: string;
  codeNote?: string; // affiché à la place du lien « Code » tant que le code n'est pas public
  paper?: string;
  locked?: boolean; // mission client : pas d'étude de cas
  soon?: string; // projet en cours, sans étude de cas : remplace « Confidentiel »
  credits?: string;
  sections?: Section[];
  links?: { label: string; href: string }[];
  cv?: L;
};

export const projects: Project[] = typo([
  {
    slug: 'ecss-rag',
    cat: 'Agents IA · RAG',
    badge: 'En cours',
    title: 'Un RAG agentique sur les normes spatiales ECSS',
    goal: 'Retrouver une exigence précise, et ce dont elle dépend, dans des centaines de pages de normes.',
    text: 'Chaque réponse cite la norme et le numéro de clause. Quand le corpus ne contient pas la réponse, l’agent le dit au lieu d’inventer. Une évaluation reproductible compare un RAG naïf, un RAG hybride et l’agent.',
    tags: ['Claude API', 'RAG hybride', 'Docling', 'bge-m3'],
    fig: 'L’agent interroge les normes par une recherche hybride (mots-clés et sens), suit les renvois entre normes, puis répond en citant chaque clause, ou refuse si rien ne répond.',
    soon: 'Code et démo bientôt en ligne',
  },
  {
    slug: 'nodulocc',
    cat: 'Imagerie médicale · Vision',
    title: 'Détecter et localiser des nodules pulmonaires',
    goal: 'Challenge international NoduLoCC 2026, radiographies thoraciques.',
    text:
      'Encodeur RAD-DINO gelé et deux têtes légères (5,4 M de paramètres) : l’une dit s’il y a un nodule, l’autre produit une carte de chaleur qui en donne le centre. Le défi : seulement 113 radiographies annotées en points sur 63\u00a0179. Avec Cyprien Vial et Gustavo X. Andrade Miranda (IMT Mines Alès).',
    tags: ['PyTorch', 'RAD-DINO', 'Multi-tâche', 'Heatmap'],
    fig: 'La radiographie passe dans l’encodeur RAD-DINO, gelé. Le token CLS sert à dire s’il y a un nodule ; les patchs produisent une carte de chaleur dont le maximum donne le centre.',
    codeNote: 'Code à venir',
    credits: 'Challenge NoduLoCC 2026 · équipe FinarAI : B. Delais, C. Vial (IMT Mines Alès), G. X. Andrade Miranda (laboratoire SyCoIA, IMT Mines Alès)',
    sections: [
      {
        title: 'Le problème',
        text: 'NoduLoCC 2026 est un challenge international organisé par le GT-I2MDP du GDR IASIS. Deux tâches sur des radiographies thoraciques : dire si l’image contient un nodule, puis donner le centre de chaque nodule. Dans le challenge, la localisation a été bien plus difficile que la détection : les équipes qui ont entraîné un localiseur sur ces données ont atteint au mieux 17 % d’images avec le bon nombre de nodules (rapport officiel, arXiv 2606.21290).',
        list: [
          'Peu d’annotations : 63\u00a0179 radiographies d’entraînement portent un label image, dont seulement 113 annotées en points (179 centres de nodules).',
          'Déséquilibre : 4,5 % de radiographies positives.',
          'Test externe : l’évaluation se fait sur un autre jeu, JSRT (247 radiographies, 154 avec nodule, 93 sans).',
        ],
      },
      {
        title: 'Pourquoi geler l’encodeur',
        text: 'L’encodeur est RAD-DINO, un ViT pré-entraîné sur des radiographies thoraciques. Il reste gelé pour deux raisons : la rareté des annotations et le coût. Les features sont calculées une seule fois et mises en cache : chaque entraînement ne réentraîne que les têtes.',
      },
      {
        title: 'L’architecture',
        text: 'Deux têtes légères, environ 5,4 M de paramètres entraînables au total.',
        list: [
          'Détection : un MLP sur le token CLS dit s’il y a un nodule.',
          'Localisation : un décodeur convolutif sur la grille 37 × 37 de patchs produit une carte de probabilité 224 × 224. Le maximum de la carte donne le centre.',
          'Perte : focal loss pour la détection, entropie croisée sur la heatmap pour les images positives, et une régularisation de lissage.',
        ],
      },
      {
        title: 'Trois ingrédients pour 113 images annotées',
        list: [
          'Des cibles en heatmaps gaussiennes, centrées sur chaque nodule annoté.',
          'Des augmentations géométriques et photométriques fortes, qui transforment aussi les coordonnées des nodules.',
          'Un échantillonnage stratifié : chaque pas d’optimisation associe un batch d’images à label simple et un batch d’images annotées en points.',
        ],
      },
      {
        title: 'Ce qui reste à démontrer',
        text: 'Le pipeline a été développé pendant le challenge, mais lancé seulement sur une partie des données : il ne figure pas dans le rapport officiel. Restent à mesurer la localisation, et les ablations, dont une variante qui dégèle les deux derniers blocs du transformer avec un faible learning rate.',
      },
    ],
    links: [
      { label: 'Site du challenge', href: 'https://gt-i2mdp.github.io/website/nodule_challenge.html' },
      { label: 'Rapport officiel (arXiv)', href: 'https://arxiv.org/abs/2606.21290' },
    ],
    cv: {
      fr:
        '**NoduLoCC 2026, challenge international d’IA médicale** (équipe de 3) — détection et localisation de nodules pulmonaires sur radiographies : encodeur RAD-DINO gelé + deux têtes légères (CLS, heatmap gaussienne), avec 113 images annotées en points sur 63\u00a0179.',
      en:
        '**NoduLoCC 2026, international medical-AI challenge** (team of 3) — lung nodule detection and localization on chest X-rays: frozen RAD-DINO encoder + two lightweight heads (CLS, Gaussian heatmap), with 113 point-annotated images out of 63,179.',
    },
  },
  {
    slug: 'adaptation-de-domaine',
    cat: 'Recherche · Vision',
    title: 'Mesurer le domain shift',
    goal: 'Guider le choix du dataset source en détection d’objets few-shot.',
    text: '13 jeux d’images comparés via des classifieurs few-shot sur embeddings ResNet-50 et des distances distributionnelles, agrégées en un Domain Shift Index interprétable.',
    tags: ['ResNet-50', 'Few-shot', 'MK-MMD', 'Detectron2'],
    fig: 'Les images source et cible passent par ResNet-50. Classifieurs few-shot et distances entre distributions se combinent en un Domain Shift Index.',
    code: 'https://github.com/cyyyp100/Domain_Shift_Study',
    paper: '/assets/reports/adaptation-de-domaine.pdf',
    credits: 'Travail académique, IMT Mines Alès · S. Sun, B. Delais, C. Vial · février 2026',
    sections: [
      { title: 'Le problème', text: 'Quand les données d’entraînement diffèrent des données cibles, la détection d’objets sur imagerie aérienne se dégrade. Le projet propose un cadre pour mesurer ce décalage et classer les datasets sources selon leur proximité avec la cible.' },
      { title: 'La méthode', text: 'Embeddings ResNet-50 en streaming. Pour chaque paire de domaines, des classifieurs légers apprennent à les séparer avec un nombre croissant d’exemples. Le tout est condensé en un Domain Shift Index (DSI) qui agrège courbes few-shot, convergence, stabilité et distances (Wasserstein-1, MK-MMD).' },
      {
        title: 'Les résultats',
        list: [
          'Les statistiques de fond dominent le shift : DIOR-BG_BLURRY obtient le DSI le plus faible (24,9).',
          'Les datasets aériens (DOTA, XVIEW, DIOR, CADOT) forment un cluster à faible shift.',
          'Classements stables entre cibles (r ≈ 0,96) et entre classifieurs.',
          'Transfert few-shot DOTA vers DIOR (10-shot, Detectron2) : AP 41,97 / AP50 63,98.',
        ],
      },
    ],
    cv: {
      fr: '**Mesurer le domain shift en détection d’objets few-shot** — 13 jeux d’images comparés (classifieurs few-shot sur embeddings ResNet-50, distances distributionnelles dont MK-MMD) agrégés en un Domain Shift Index interprétable ; Detectron2.',
      en: '**Measuring domain shift in few-shot object detection** — 13 image datasets compared (few-shot classifiers on ResNet-50 embeddings, distributional distances including MK-MMD), aggregated into an interpretable Domain Shift Index; Detectron2.',
    },
  },
  {
    slug: 'sgp4',
    cat: 'Aérospatial · Deep learning',
    title: 'Corriger le propagateur SGP4, puis auditer le résultat',
    goal: 'Apprendre l’erreur d’un propagateur orbital, puis vérifier ce que cette erreur mesurait vraiment.',
    text: 'Des modèles MLP, LSTM et Transformer entraînés sur le résidu d’erreur de SGP4 (ISS, Hubble). En reprenant le pipeline, j’ai trouvé un bug de synchronisation dans nos données : l’écart médian sur l’ISS passe de 4,1 km à 0,085 km. Les résultats du rapport ne valent donc pas correction de SGP4.',
    tags: ['PyTorch', 'LSTM', 'JPL Horizons', 'pytest'],
    fig: 'Le protocole de 2025 : un Transformer apprend l’erreur résiduelle de SGP4 sur une fenêtre glissante de positions, puis l’ajoute à la prédiction. L’audit de 2026 montre que ce résidu venait surtout de nos données.',
    code: 'https://github.com/bilaldls/IMT_DeepLearning_project',
    paper: '/assets/reports/sgp4.pdf',
    credits: 'Travail académique, IMT Mines Alès · B. Delais, L. Igoho Zephir, L. Vasseur, C. Vial · décembre 2025, pipeline repris en 2026',
    sections: [
      { title: 'Le problème', text: 'Le couple TLE + SGP4 est le standard pour prédire la position d’un satellite : rapide et robuste, mais avec des modèles de forces simplifiés. L’idée de départ : plutôt que de remplacer SGP4, apprendre son erreur résiduelle et l’ajouter à sa prédiction.' },
      { title: 'Le protocole de 2025', text: 'On apprend le résidu (dx, dy, dz) dans l’espace cartésien, par rapport aux éphémérides de JPL Horizons, pour l’ISS et Hubble. Benchmark MLP, LSTM/GRU et encodeur Transformer sur fenêtres temporelles glissantes. Dans le rapport de décembre 2025, le Transformer donnait les meilleurs résultats.' },
      {
        title: 'Ce que l’audit de 2026 a trouvé',
        list: [
          'Un bug de synchronisation : SGP4 était propagé à un instant tronqué à la seconde, alors que Horizons recevait l’instant exact. À environ 7,7 km/s pour l’ISS, cela crée un décalage artificiel le long de la trajectoire, jusqu’à 7,6 km environ.',
          'Une fois le bug corrigé, l’écart médian entre SGP4 et Horizons passe de 4,10 km à 0,085 km pour l’ISS, et de 3,32 km à 0,061 km pour Hubble.',
          'Le RMSE de l’ISS reste autour de 17 km : il est dominé par quelques pics (jusqu’à 264 km environ), très probablement des manœuvres, pas par la dérive du propagateur.',
          'Horizons n’est pas une référence indépendante pour ces objets : à l’époque du TLE, l’écart avec SGP4 est de l’ordre du mètre. L’« erreur » mesurée ressemble à la différence entre deux TLE successifs, pas à l’erreur physique de SGP4.',
        ],
      },
      { title: 'Ce que ça change', text: 'Les modèles du rapport, dont le Transformer, ont appris en grande partie cet artefact : leurs résultats ne se lisent pas comme une correction de SGP4. Pour poser le problème correctement, il faut une référence indépendante des TLE (par exemple les orbites précises de satellites suivis par GNSS) et un traitement explicite des manœuvres.' },
      { title: 'Ce que contient le dépôt', text: 'Le pipeline corrigé, les jeux de données ISS et Hubble corrigés, un script qui répare les anciens jeux, et des tests pytest : lecture des TLE, horodatage sous la seconde, cohérence des données. Le code du Transformer du rapport n’y figure pas.' },
    ],
    cv: {
      fr: '**Correction du propagateur orbital SGP4 par deep learning, puis audit du résultat** — benchmark MLP / LSTM / Transformer sur le résidu d’erreur (ISS, Hubble) ; en reprenant le pipeline, bug de synchronisation trouvé et corrigé dans les données (écart médian ISS : 4,1 km → 0,085 km), avec tests.',
      en: '**Learning to correct the SGP4 orbital propagator, then auditing the result** — MLP / LSTM / Transformer benchmark on the residual error (ISS, Hubble); revisiting the pipeline, found and fixed a time-synchronisation bug in the data (median ISS gap: 4.1 km → 0.085 km), with tests.',
    },
  },
  {
    slug: 'ariane',
    locked: true,
    cat: 'Industrie · Séries temporelles',
    title: 'Détection d’anomalies sur bancs d’essai',
    goal: 'ArianeGroup, stage de fin d’études.',
    text: 'Transformer-GAN, TranAD et LSTM Autoencoder sur ~300 essais moteurs. Étude de cas publiée seulement avec l’accord d’ArianeGroup.',
    fig: 'Un modèle apprend à reconstruire les signaux normaux du banc. Quand l’erreur de reconstruction dépasse un seuil, l’essai est signalé.',
  },
]);

// ───────── Parcours (frise du site, puis expériences et formation du CV) ─────────
// Intitulés, dates et lieux : écrits une fois ici, repris tels quels par le site et par les deux CV.

type Entry = {
  now?: boolean;
  title: L;
  org: string;
  titleNote?: Partial<L>; // précision après l'intitulé, hors gras, CV seulement
  orgNote?: L; // précision sur l'organisation, CV seulement
  dates: L;
  where?: L; // lieu, ou précision à droite des dates
  siteWhere?: string; // sur le site, remplace « where »
  sub?: L; // sous-ligne, CV seulement
  text?: string; // la phrase de la frise du site
  bullets?: { fr?: string[]; en: string[] }; // puces du CV ; sans « fr », la puce française est « text »
};

const charlie: Entry = {
  now: true,
  title: { fr: 'Ingénieur IA freelance', en: 'Freelance AI Engineer' },
  org: 'Charlie Finance',
  orgNote: { fr: 'start-up IA pour conseillers en gestion de patrimoine', en: 'AI start-up for wealth-management advisers' },
  dates: { fr: 'Depuis oct. 2026', en: 'Since Oct. 2026' },
  where: { fr: 'Remote', en: 'Remote' },
  siteWhere: 'Micro-entreprise',
  text: 'Infrastructure de données et agents IA pour cabinets de conseil en gestion de patrimoine ; à temps plein depuis novembre 2026 (mission confidentielle).',
  bullets: { en: ['Data infrastructure and AI agents for wealth-management advisory firms; full-time since November 2026 (confidential engagement).'] },
};

const ochralab: Entry = {
  title: { fr: 'Ingénieur IA, IA générative — stage', en: 'AI Engineer, Generative AI — internship' },
  org: 'Ochralab',
  orgNote: { fr: 'cabinet d’architecture', en: 'architecture firm' },
  dates: { fr: 'Sept. – nov. 2026', en: 'Sept. – Nov. 2026' },
  where: { fr: 'Marrakech', en: 'Marrakech' },
  text: 'Assistant IA 100 % local et application de comparaison de devis sur l’API Claude' + (DEVIS_DIVISE_PAR_DEUX ? ' : temps hebdomadaire de gestion des devis divisé par deux.' : '.'),
  bullets: {
    fr: [
      'Assistant IA 100 % local pour un cabinet de 3 personnes : LLM open source (Gemma via Ollama) sur poste GPU dédié (RTX 3060 12 Go), sources hétérogènes (plans et devis PDF, Excel, e-mails).',
      'Application de comparaison de devis sur l’API Claude (Anthropic), installée sur les postes du cabinet' + (DEVIS_DIVISE_PAR_DEUX ? ' : temps hebdomadaire de gestion des devis divisé par deux.' : '.'),
      'Recueil du besoin auprès de l’architecte en chef ; refonte et déploiement du site web du cabinet.',
    ],
    en: [
      '100% on-premise AI assistant for a 3-person firm: open-source LLM (Gemma via Ollama) on a dedicated GPU workstation (RTX 3060 12 GB), heterogeneous sources (PDF plans and quotes, Excel, emails).',
      'Quote-comparison application built on the Claude API (Anthropic), installed on the firm’s workstations' + (DEVIS_DIVISE_PAR_DEUX ? ': weekly time spent managing quotes cut in half.' : '.'),
      'Requirements gathered from the principal architect; redesign and deployment of the firm’s website.',
    ],
  },
};

const ariane: Entry = {
  title: { fr: 'Ingénieur IA / Data Science, systèmes propulsifs — stage de fin d’études', en: 'AI / Data Science Engineer, propulsion systems — final-year internship' },
  org: 'ArianeGroup',
  dates: { fr: 'Mars – juil. 2026', en: 'Mar. – Jul. 2026' },
  where: { fr: 'Vernon', en: 'Vernon' },
  text: 'Détection d’anomalies multivariées sur les bancs d’essai Vulcain, Vinci et Prometheus. Anomalies synthétiques et transfer learning pour compenser moins de 10 anomalies réelles.',
  bullets: {
    fr: [
      'Pipeline de détection d’anomalies multivariées sur les séries temporelles des bancs d’essai Vulcain, Vinci et Prometheus : Transformer-GAN, TranAD, LSTM Autoencoder (PyTorch).',
      'Rareté des données (~300 essais, moins de 10 anomalies réelles) traitée par génération d’anomalies synthétiques et transfer learning ; découpage train/test par essai, hyperparamètres optimisés avec Optuna.',
    ],
    en: [
      'Multivariate anomaly-detection pipeline on time series from the Vulcain, Vinci and Prometheus test benches: Transformer-GAN, TranAD, LSTM Autoencoder (PyTorch).',
      'Data scarcity (~300 test runs, fewer than 10 real anomalies) addressed with synthetic anomaly generation and transfer learning; train/test split by test run, hyperparameters tuned with Optuna.',
    ],
  },
};

const springlane: Entry = {
  title: { fr: 'Développeur machine learning (bénévole)', en: 'Machine Learning Developer (volunteer)' },
  org: 'SpringLane',
  orgNote: { fr: 'start-up retail', en: 'retail start-up' },
  dates: { fr: 'Juin 2025 – mars 2026', en: 'Jun. 2025 – Mar. 2026' },
  where: { fr: 'Paris, à distance', en: 'Paris, remote' },
  text: 'Algorithme de prédiction de stocks et de réassort automatique pour un retailer omnicanal.',
  bullets: { en: ['Stock-forecasting and automatic replenishment algorithm for an omnichannel retailer.'] },
};

const reserve: Entry = {
  title: { fr: 'Réserviste opérationnel', en: 'Operational reservist (French Army)' },
  org: '503ᵉ Régiment du Train',
  dates: { fr: '2023 – 2025', en: '2023 – 2025' },
  where: { fr: 'Nîmes-Garons', en: 'Nîmes-Garons' },
  text: 'Soutien logistique en parallèle des études. Habitude des environnements à exigence de confidentialité.',
};

const agena: Entry = {
  title: { fr: 'Stage R&D systèmes propulsifs', en: 'R&D Intern, propulsion systems' },
  org: 'Agena Space',
  dates: { fr: 'Août – déc. 2024', en: 'Aug. – Dec. 2024' },
  where: { fr: 'Talence', en: 'Talence' },
  text: 'Modèles 3D de composants propulsifs et pilotage de la campagne d’assemblage du banc d’essai.',
  bullets: { fr: [], en: [] },
};

const diploma: Entry = {
  title: { fr: 'Diplôme d’ingénieur — IA & Data Science (2IA-IASD)', en: 'Engineering degree (Diplôme d’ingénieur, Master’s level) — AI & Data Science (2IA-IASD)' },
  org: 'IMT Mines Alès',
  dates: { fr: '2022 – 2026', en: '2022 – 2026' },
  where: { fr: 'diplômé en nov. 2026', en: 'graduated Nov. 2026' },
  sub: { fr: 'Entré en mécatronique, réorienté vers l’IA (une année supplémentaire).', en: 'Started in mechatronics, switched to AI (one additional year).' },
  text: 'Deep learning, computer vision, NLP, séries temporelles. Entré en mécatronique, réorienté vers l’IA (une année supplémentaire). Avant : CPGE PSI au lycée Gustave Eiffel, Bordeaux.',
};

const prepa: Entry = {
  title: { fr: 'Classes préparatoires PSI', en: 'Classes préparatoires PSI' },
  titleNote: { en: '(two-year intensive program in mathematics, physics & engineering)' },
  org: 'Lycée Gustave Eiffel, Bordeaux',
  dates: { fr: '2020 – 2022', en: '2020 – 2022' },
};

// La frise du site, dans son ordre d'affichage
export const timeline: Entry[] = typo([charlie, ochralab, ariane, springlane, reserve, agena, diploma]);

// ───────── À propos, centres d'intérêt, « Travailler avec moi » ─────────

// Même liste sur le site (étiquettes) et sur les CV
export const interests: L[] = [
  { fr: 'marathon (Bordeaux 2026)', en: 'marathon (Bordeaux 2026)' },
  { fr: 'musculation', en: 'weight training' },
  { fr: 'basketball', en: 'basketball' },
  { fr: 'guitare', en: 'guitar' },
  { fr: 'Formule 1', en: 'Formula 1' },
  { fr: 'spatial', en: 'space' },
];

export const about = typo({
  paragraphs: [
    'Je m’entraîne avec la même régularité que je travaille : premier marathon bouclé à Bordeaux en novembre 2026, musculation quatre fois par semaine.',
    'Le reste du temps : le basketball, la guitare et la Formule 1.',
  ],
});

export const work = typo([
  { code: 'CDI', title: 'En poste', text: 'Ouvert aux CDI en IA appliquée, quel que soit le secteur : agents IA, LLM, deep learning. Bordeaux de préférence, Paris, Toulouse, Suisse, à l’international ou en remote.' },
  { code: 'Freelance', title: 'En mission', text: 'Agents IA et assistants LLM sur mesure, branchés sur les données d’une équipe, en local si besoin (données sensibles). Exemple : Ochralab.' },
]);

// ───────── CV (FR et EN) : ce que le site n'affiche pas ─────────

const cvOf = (slug: string) => projects.find((p) => p.slug === slug)!.cv!;

export const cv = typo({
  headline: { fr: 'Ingénieur IA — Machine Learning & IA générative', en: 'AI Engineer — Machine Learning & Generative AI' },
  // Mobilité : le bloc « En poste » du site (work) dit la même chose, à modifier ensemble.
  mobility: { fr: 'Bordeaux (préférence) · Paris · Toulouse · Suisse · international · remote', en: 'Bordeaux (preferred) · Paris · Toulouse · Switzerland · international · remote' },
  status: { fr: 'En mission freelance, ouvert aux opportunités CDI et missions', en: 'Currently freelancing, open to permanent roles and contract work' },
  profile: {
    fr: 'Ingénieur IA & Data Science (IMT Mines Alès, diplômé en novembre 2026). Trois terrains : le **deep learning sur séries temporelles industrielles** (détection d’anomalies sur bancs d’essai moteurs-fusées chez ArianeGroup), les **agents IA et LLM déployés chez des clients** (fintech, cabinet d’architecture) et l’**IA pour le spatial**. Je transforme un besoin métier flou en un outil que l’équipe utilise vraiment.',
    en: 'AI & Data Science engineer (IMT Mines Alès, graduated November 2026). Three areas: **deep learning on industrial time series** (anomaly detection on rocket-engine test benches at ArianeGroup), **AI agents and LLMs deployed for clients** (fintech, architecture firm) and **AI for space**. I turn a vague business need into a tool the team actually uses.',
  },
  experiences: [charlie, ochralab, ariane, springlane, agena],
  // Même sélection que le site, plus deux lignes. Seulement des projets déjà publics.
  projects: [
    cvOf('sgp4'),
    cvOf('nodulocc'),
    cvOf('adaptation-de-domaine'),
    {
      fr: '**Agents IA** — agent multi-outils codé sans framework sur l’API Anthropic ; RAG local hors ligne (Ollama, ChromaDB, LangChain).',
      en: '**AI agents** — framework-free multi-tool agent built on the Anthropic API; fully offline local RAG (Ollama, ChromaDB, LangChain).',
    },
    {
      // « Si la place le permet » : première ligne à retirer si le CV déborde
      fr: '**Vision par événements & auto-supervision** — DETR sur caméras événementielles (DSEC-MOD), SimCLR, CLIP, DANN.',
      en: '**Event-based vision & self-supervised learning** — DETR on event cameras (DSEC-MOD), SimCLR, CLIP, DANN.',
    },
  ] as L[],
  skills: [
    {
      fr: '**IA générative :** LLM (API Claude, Gemma / Ollama), RAG, agents et tool use, LangChain, ChromaDB, prompt engineering',
      en: '**Generative AI:** LLMs (Claude API, Gemma / Ollama), RAG, agents and tool use, LangChain, ChromaDB, prompt engineering',
    },
    {
      fr: '**ML / deep learning :** PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers, Optuna, SHAP — séries temporelles, vision, imagerie médicale, NLP',
      en: '**ML / deep learning:** PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers, Optuna, SHAP — time series, computer vision, medical imaging, NLP',
    },
    { fr: '**Data & langages :** Python, SQL, Pandas, NumPy', en: '**Data & languages:** Python, SQL, Pandas, NumPy' },
    { fr: '**Développement & déploiement :** Git, GitLab CI, Linux, Vercel, GitHub Pages', en: '**Development & deployment:** Git, GitLab CI, Linux, Vercel, GitHub Pages' },
    { fr: '**Ingénierie :** SolidWorks', en: '**Engineering:** SolidWorks' },
  ] as L[],
  education: [diploma, prepa],
  engagement: reserve,
  languages: { fr: '**Français** natif · **Anglais** C1', en: '**French** (native) · **English** (C1)' },
});
