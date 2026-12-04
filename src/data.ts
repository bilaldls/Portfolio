// Contenu du site : un seul endroit à modifier.
// À valider avant publication : mention de Charlie Finance (accord d'Alex), adresse de contact.

export const site = {
  name: 'Bilal Delais',
  role: 'Ingénieur IA',
  title: 'L’IA pour les systèmes critiques',
  sub: 'Spatial, industrie, finance. Du banc d’essai moteur-fusée aux agents IA en production.',
  description: 'Bilal Delais, ingénieur IA. Deep learning industriel, agents IA en production, IA pour le spatial.',
  email: 'bilal.delais@mines-ales.org',
  linkedin: 'https://www.linkedin.com/in/bilal-delais-8903b518b/',
  github: 'https://github.com/bilaldls',
  cv: '/assets/CV_Bilal_Delais.pdf',
  cvEn: '/assets/CV_Bilal_Delais_EN.pdf',
};

// Bandes de texte du hero, calées sur la progression du hero (0 à 1)
export const heroBands = [
  { a: 0, b: 0.22, pos: 'left:8vw;top:16vh', kicker: `${site.name} · ${site.role}`, text: 'Je construis l’IA des systèmes qui n’ont pas droit à l’erreur.' },
  { a: 0.3, b: 0.52, pos: 'left:8vw;top:20vh', kicker: null, text: 'Des bancs d’essai moteurs-fusées aux orbites.' },
  { a: 0.6, b: 1, pos: 'left:8vw;top:16vh', kicker: `${site.name} · ${site.role}`, text: `${site.title}.` },
];

export const pillars = [
  { code: 'P-01', title: 'Deep learning industriel', text: 'Détection d’anomalies sur des séries temporelles de bancs d’essai moteurs-fusées, avec très peu d’exemples d’anomalies réelles.', tags: ['PyTorch', 'TranAD', 'LSTM-AE', 'SHAP'] },
  { code: 'P-02', title: 'Agents IA en production', text: 'Assistants LLM et agents branchés sur les vraies données d’une équipe, déployés et utilisés au quotidien.', tags: ['Claude API', 'RAG', 'Tool use', 'Ollama'] },
  { code: 'P-03', title: 'IA pour le spatial', text: 'Ma niche : l’IA au service des opérations et de l’autonomie des engins spatiaux, de l’orbite au banc d’essai.', tags: ['SGP4', 'Transformer', 'Données TLE'] },
];

export const metrics = [
  { n: 300, pre: '~', suf: '', label: 'essais moteurs analysés chez ArianeGroup' },
  { n: 13, pre: '', suf: '', label: 'jeux de données comparés pour mesurer le domain shift' },
  { n: 50, pre: '−', suf: ' %', label: 'de temps passé sur les devis, chez un client en production' },
  { n: 17, pre: '', suf: ' km', label: 'd’erreur SGP4 de référence sur l’ISS, à corriger par IA' },
];

export const projects = [
  {
    slug: 'sgp4',
    cat: 'Aérospatial · Deep learning',
    title: 'Corriger le propagateur orbital SGP4',
    goal: 'Améliorer la précision des prédictions de trajectoires orbitales.',
    text: 'Apprentissage du résidu d’erreur de SGP4 sur données TLE (ISS, Hubble). Seul l’encodeur Transformer corrige l’erreur de façon stable et physiquement cohérente.',
    tags: ['TensorFlow', 'Transformer', 'LSTM', 'TLE'],
    code: 'https://github.com/bilaldls/IMT_DeepL_project',
    paper: '/assets/reports/sgp4.pdf',
    credits: 'Travail académique, IMT Mines Alès · B. Delais, L. Igoho Zephir, L. Vasseur, C. Vial · décembre 2025',
    context: 'Le pipeline opérationnel TLE + SGP4 est rapide et robuste, mais ses modèles de forces simplifiés dérivent : pour l’ISS, l’erreur de position atteint plusieurs kilomètres après quelques heures de propagation.',
    method: 'Plutôt que de remplacer SGP4, on apprend une correction du résidu (dx, dy, dz) dans l’espace cartésien, par rapport aux éphémérides haute précision de JPL Horizons. Benchmark MLP, LSTM et encodeur Transformer sur fenêtres temporelles glissantes.',
    results: [
      'Erreur 3D de référence de SGP4 : environ 17 km pour l’ISS (médiane environ 4 km), 4,4 km pour Hubble.',
      'Les MLP sont instables et amplifient parfois l’erreur. Les LSTM n’apportent qu’un gain modeste.',
      'L’encodeur Transformer est le seul à corriger de façon stable et généralisable, surtout sur la composante along-track.',
    ],
  },
  {
    slug: 'adaptation-de-domaine',
    cat: 'Recherche · Vision',
    title: 'Mesurer le domain shift',
    goal: 'Guider le choix du dataset source en détection d’objets few-shot.',
    text: '13 jeux d’images comparés via des classifieurs few-shot sur embeddings ResNet-50 et des distances distributionnelles, agrégées en un Domain Shift Index interprétable.',
    tags: ['ResNet-50', 'Few-shot', 'MK-MMD', 'Detectron2'],
    code: 'https://github.com/cyyyp100/Domain_Shift_Study',
    paper: '/assets/reports/adaptation-de-domaine.pdf',
    credits: 'Travail académique, IMT Mines Alès · S. Sun, B. Delais, C. Vial · février 2026',
    context: 'Quand les données d’entraînement diffèrent des données cibles, la détection d’objets sur imagerie aérienne se dégrade. Le projet propose un cadre pour mesurer ce décalage et classer les datasets sources selon leur proximité avec la cible.',
    method: 'Embeddings ResNet-50 en streaming. Pour chaque paire de domaines, des classifieurs légers apprennent à les séparer avec un nombre croissant d’exemples. Le tout est condensé en un Domain Shift Index (DSI) qui agrège courbes few-shot, convergence, stabilité et distances (Wasserstein-1, MK-MMD).',
    results: [
      'Les statistiques de fond dominent le shift : DIOR-BG_BLURRY obtient le DSI le plus faible (24,9).',
      'Les datasets aériens (DOTA, XVIEW, DIOR, CADOT) forment un cluster à faible shift.',
      'Classements stables entre cibles (r ≈ 0,96) et entre classifieurs.',
      'Transfert few-shot DOTA vers DIOR (10-shot, Detectron2) : AP 41,97 / AP50 63,98.',
    ],
  },
];

export const lockedProject = {
  cat: 'Industrie · Séries temporelles',
  title: 'Détection d’anomalies sur bancs d’essai',
  goal: 'ArianeGroup, stage de fin d’études.',
  text: 'Transformer-GAN, TranAD et LSTM Autoencoder sur ~300 essais moteurs. Étude de cas publiée seulement avec l’accord d’ArianeGroup.',
};

export const timeline = [
  { now: true, title: 'Ingénieur IA freelance', org: 'Charlie Finance', meta: 'Depuis oct. 2026 · Micro-entreprise', text: 'Infrastructure de données et agents IA pour cabinets de conseil en gestion de patrimoine.' },
  { now: false, title: 'Ingénieur IA, IA générative', org: 'Ochralab', meta: 'Sept. à nov. 2026 · Marrakech', text: 'Assistant IA 100 % local et application de comparaison de devis sur l’API Claude : temps de gestion des devis divisé par deux.' },
  { now: false, title: 'Ingénieur IA / Data Science, système propulsif', org: 'ArianeGroup', meta: 'Mars à juil. 2026 · Vernon · Stage de fin d’études', text: 'Détection d’anomalies multivariées sur les bancs d’essai Vulcain, Vinci et Prometheus. Anomalies synthétiques et transfer learning pour compenser moins de 10 anomalies réelles.' },
  { now: false, title: 'Développeur machine learning (bénévole)', org: 'SpringLane', meta: 'Juin 2025 à mars 2026 · Paris, à distance', text: 'Algorithme prédictif de stocks et réassort automatique pour un retailer omnicanal.' },
  { now: false, title: 'Réserviste opérationnel', org: '503ᵉ Régiment du Train', meta: 'Janv. 2023 à janv. 2025 · Nîmes-Garons', text: 'Soutien logistique en parallèle des études. Habitude des environnements à exigence de confidentialité.' },
  { now: false, title: 'Stage R&D, systèmes propulsifs', org: 'Agena Space', meta: 'Août à déc. 2024 · Talence', text: 'Modèles 3D de composants propulsifs et pilotage de la campagne d’assemblage du banc d’essai.' },
  { now: false, title: 'Diplôme d’ingénieur, IA & Data Science', org: 'IMT Mines Alès', meta: '2023 à 2026 · Diplômé le 15 nov. 2026', text: 'Deep learning, computer vision, NLP, séries temporelles. Avant : CPGE PSI au lycée Gustave Eiffel, Bordeaux.' },
];

export const about = {
  paragraphs: [
    'Je vise l’orbite. En attendant, je construis l’IA qui aidera les engins spatiaux à s’opérer eux-mêmes, et je m’entraîne comme pour une mission : premier marathon bouclé à Bordeaux en novembre 2026, musculation quatre fois par semaine.',
    'Le reste du temps : la guitare, la Formule 1, et des vidéos pour les étudiants ingénieurs qui visent haut.',
  ],
  tags: ['Spatial', 'Marathon · 4h21', 'Guitare', 'F1'],
};
