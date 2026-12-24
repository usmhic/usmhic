import type { Text } from './site';

/**
 * Everything the home page shows, in the order of the profile README
 * (`README.md` at the repository root). Keep the two in step.
 *
 * Pictures are real screenshots in `public/projects/`: `<image>.webp` is the
 * desktop view and `<image>-phone.webp` the phone view when `phone` is set.
 * The portfolio README says where each one comes from.
 */

export type ProjectLink = { label: 'site' | 'demo' | 'docs' | 'source' | 'paper'; url: string };

export type Project = {
  id: string;
  name: string;
  text: Text;
  image: string;
  /** What the picture shows, for people who cannot see it. */
  alt: Text;
  phone?: boolean;
  /** An illustration or a figure: shown whole, without a window frame. */
  figure?: boolean;
  /** The project's own brand colour, and whether text on it is dark or light. */
  color: string;
  ink: 'light' | 'dark';
  tools: string[];
  license?: string;
  status?: 'testing' | 'building';
  links: ProjectLink[];
};

export const linkLabels: Record<ProjectLink['label'], Text> = {
  site: { en: 'Website', fr: 'Site web' },
  demo: { en: 'Live demo', fr: 'Démo en ligne' },
  docs: { en: 'Docs', fr: 'Documentation' },
  source: { en: 'Source', fr: 'Code source' },
  paper: { en: 'Slides', fr: 'Présentation' },
};

export const openSource: Project[] = [
  {
    id: 'apikee',
    name: 'Apikee',
    text: {
      en: 'API key management and developer SDKs. Issue signed, scoped keys and check them in your own service, with no network call.',
      fr: 'Gestion de clés API et SDK pour développeurs. Émettez des clés signées et limitées, puis vérifiez-les dans votre service, sans appel réseau.',
    },
    image: 'apikee',
    alt: { en: 'the Apikee documentation home page', fr: 'l’accueil de la documentation d’Apikee' },
    phone: true,
    color: '#cfe5ff',
    ink: 'dark',
    tools: ['TypeScript', 'Python', 'Java', '.NET'],
    license: 'MIT',
    links: [
      { label: 'site', url: 'https://apikee.com' },
      { label: 'docs', url: 'https://apikee.com/docs' },
      { label: 'source', url: 'https://github.com/apikee-dev' },
    ],
  },
  {
    id: 'localm',
    name: 'LocalM',
    text: {
      en: 'A secure gateway for local LLM runtimes. One OpenAI-compatible API and one kind of key in front of Ollama, vLLM, llama.cpp and others.',
      fr: 'Une passerelle sécurisée pour les LLM locaux. Une API compatible OpenAI et un seul type de clé devant Ollama, vLLM, llama.cpp et d’autres.',
    },
    image: 'localm',
    alt: {
      en: 'a diagram of model servers connected to one API through LocalM',
      fr: 'un schéma de serveurs de modèles reliés à une seule API par LocalM',
    },
    figure: true,
    color: '#1c665e',
    ink: 'light',
    tools: ['Go', 'Docker'],
    license: 'MIT',
    links: [
      { label: 'source', url: 'https://github.com/usmhic/localm' },
      { label: 'docs', url: 'https://github.com/usmhic/localm/tree/main/docs' },
    ],
  },
  {
    id: 'skadoosh',
    name: 'Skadoosh',
    text: {
      en: 'A gaming platform for players and communities. Small games with a world leaderboard, and a gallery where people share and back original work.',
      fr: 'Une plateforme de jeux pour les joueurs et les communautés. De petits jeux avec un classement mondial, et une galerie pour partager et soutenir des créations.',
    },
    image: 'skadoosh',
    alt: { en: 'the Skadoosh games gallery', fr: 'la galerie de jeux de Skadoosh' },
    phone: true,
    color: '#4522b8',
    ink: 'light',
    tools: ['TypeScript', 'React', 'Next.js', 'PostgreSQL'],
    status: 'testing',
    links: [{ label: 'demo', url: 'https://skadoosh.osas.cloud' }],
  },
  {
    id: 'freesolo',
    name: 'FreeSolo',
    text: {
      en: 'Solo-travel discovery and community. It turns a city into a walk of short history missions, and helps you find company when you want it.',
      fr: 'Découverte et communauté pour voyager en solo. Une ville devient une promenade de missions d’histoire, et vous trouvez de la compagnie quand vous en avez envie.',
    },
    image: 'freesolo',
    alt: { en: 'choosing a city to play in FreeSolo', fr: 'le choix d’une ville à jouer dans FreeSolo' },
    phone: true,
    color: '#ff7a2f',
    ink: 'dark',
    tools: ['Java', 'Spring', 'Next.js', 'React', 'PostgreSQL'],
    license: 'MIT',
    status: 'building',
    links: [
      { label: 'demo', url: 'https://freesolo.osas.cloud' },
      { label: 'source', url: 'https://github.com/usmhic/freesolo' },
    ],
  },
  {
    id: 'moulballon',
    name: 'Moul Ballon',
    text: {
      en: 'Find pickup football games, book pitches, and play with your crew, across twelve Moroccan cities.',
      fr: 'Trouvez un match de foot, réservez un terrain et jouez avec votre équipe, dans douze villes marocaines.',
    },
    image: 'moulballon',
    alt: { en: 'the list of open games in Moul Ballon', fr: 'la liste des matchs ouverts dans Moul Ballon' },
    phone: true,
    color: '#0b6440',
    ink: 'light',
    tools: ['Go', 'TypeScript', 'PostgreSQL', 'Docker'],
    license: 'MIT',
    links: [
      { label: 'site', url: 'https://usmhic.github.io/moulballon/' },
      { label: 'source', url: 'https://github.com/usmhic/moulballon' },
    ],
  },
  {
    id: 'maalem',
    name: 'Maalem',
    text: {
      en: 'A marketplace to find, book and pay local service professionals, from plumbers to painters, with the payment held until the job is done.',
      fr: 'Une marketplace pour trouver, réserver et payer des professionnels près de chez vous, du plombier au peintre, avec un paiement gardé jusqu’à la fin des travaux.',
    },
    image: 'maalem',
    alt: { en: 'searching for a professional in Maalem', fr: 'la recherche d’un professionnel dans Maalem' },
    phone: true,
    color: '#223f94',
    ink: 'light',
    tools: ['Python', 'TypeScript', 'PostgreSQL', 'Docker'],
    license: 'AGPL-3.0',
    links: [
      { label: 'site', url: 'https://usmhic.github.io/maalem/' },
      { label: 'source', url: 'https://github.com/usmhic/maalem' },
    ],
  },
  {
    id: 'lbeldi',
    name: 'Lbeldi',
    text: {
      en: 'A marketplace helping Moroccan cooperatives share their stories and sell what they make.',
      fr: 'Une marketplace qui aide les coopératives marocaines à raconter leur histoire et à vendre ce qu’elles fabriquent.',
    },
    image: 'lbeldi',
    alt: { en: 'the Lbeldi shop', fr: 'la boutique Lbeldi' },
    phone: true,
    color: '#9c1f42',
    ink: 'light',
    tools: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Docker'],
    license: 'MIT',
    links: [
      { label: 'site', url: 'https://usmhic.github.io/lbeldi/' },
      { label: 'source', url: 'https://github.com/usmhic/lbeldi' },
    ],
  },
];

export const research: Project[] = [
  {
    id: 'ecg-kan',
    name: 'ECG-KAN',
    text: {
      en: 'Can a heartbeat confirm who you are? A compact Kolmogorov–Arnold autoencoder learns one person’s beats from wavelet features. In exploratory tests on 30 people it reaches the same 0.977 AUROC as a comparable MLP, with 3,248 parameters instead of 8,422.',
      fr: 'Un battement de cœur peut-il confirmer votre identité ? Un autoencodeur de Kolmogorov–Arnold compact apprend les battements d’une seule personne à partir d’ondelettes. Dans des tests exploratoires sur 30 personnes, il atteint la même AUROC de 0,977 qu’un MLP comparable, avec 3 248 paramètres au lieu de 8 422.',
    },
    image: 'ecg-kan',
    alt: {
      en: 'from the paper: a recording, one 700 ms beat and its wavelet power',
      fr: 'extrait de l’article : un enregistrement, un battement de 700 ms et sa puissance en ondelettes',
    },
    figure: true,
    color: '#ffffff',
    ink: 'dark',
    tools: ['Python'],
    license: 'MIT',
    links: [{ label: 'source', url: 'https://github.com/usmhic/ecg-kan' }],
  },
  {
    id: 'ecg-classification',
    name: 'ECG Classification',
    text: {
      en: 'Normal beat or not? Four classic models compared on 44 recordings from the MIT-BIH Arrhythmia Database, using eight features per beat.',
      fr: 'Battement normal ou non ? Quatre modèles classiques comparés sur 44 enregistrements de la base MIT-BIH, avec huit mesures par battement.',
    },
    image: 'ecg-classification',
    alt: {
      en: 'a filtered ECG with one beat marked, and that beat extracted',
      fr: 'un ECG filtré avec un battement repéré, puis ce battement extrait',
    },
    figure: true,
    color: '#ffffff',
    ink: 'dark',
    tools: ['Python'],
    links: [
      { label: 'source', url: 'https://github.com/usmhic/ecg-classification' },
      { label: 'paper', url: 'https://github.com/usmhic/ecg-classification/blob/main/presentation.pdf' },
    ],
  },
  {
    id: 'ecg-thyroid',
    name: 'ECG-Thyroid',
    text: {
      en: 'The thyroid changes the rhythm of the heart. This project looks for that change in ECG signals with a model whose learned curves can be read. Submitted as a poster to J2DI 2026.',
      fr: 'La thyroïde change le rythme du cœur. Ce projet cherche ce changement dans des signaux ECG avec un modèle dont on peut lire les courbes apprises. Soumis comme poster aux J2DI 2026.',
    },
    image: 'ecg-thyroid',
    alt: {
      en: 'eight seconds of ECG for normal, overactive and underactive thyroid',
      fr: 'huit secondes d’ECG pour une thyroïde normale, hyperactive et hypoactive',
    },
    figure: true,
    color: '#ffffff',
    ink: 'dark',
    tools: ['Python'],
    links: [
      { label: 'source', url: 'https://github.com/usmhic/ecg-thyroid' },
      { label: 'paper', url: 'https://github.com/usmhic/ecg-thyroid/blob/main/presentation.pdf' },
    ],
  },
];

export const proprietary: Project[] = [
  {
    id: 'qudo',
    name: 'Qudo Ink',
    text: {
      en: 'An AI-powered planning and marketing workspace for small companies: people and AI agents, a few goals, one list of work.',
      fr: 'Un espace de planification et de marketing avec IA pour les petites entreprises : des personnes et des agents, quelques objectifs, une seule liste de travail.',
    },
    image: 'qudo',
    alt: { en: 'the Qudo Ink home page', fr: 'la page d’accueil de Qudo Ink' },
    color: '#f2c230',
    ink: 'dark',
    tools: ['TypeScript', 'Next.js', 'React', 'PostgreSQL'],
    links: [{ label: 'site', url: 'https://qudo.ink' }],
  },
  {
    id: 'avycenna',
    name: 'Avycenna',
    text: {
      en: 'A wearable and ECG health timeline for patients and clinicians, shared only when the patient chooses.',
      fr: 'Une chronologie de santé, des montres connectées à l’ECG, pour les patients et les cliniciens, partagée seulement si le patient le décide.',
    },
    image: 'avycenna',
    alt: { en: 'the Avycenna home page', fr: 'la page d’accueil d’Avycenna' },
    phone: true,
    color: '#0e6b56',
    ink: 'light',
    tools: [],
    status: 'building',
    links: [{ label: 'site', url: 'https://avycenna.osas.cloud' }],
  },
  {
    id: 'expenn',
    name: 'Expenn',
    text: {
      en: 'Predictive financial analysis for people and teams. Every forecast is first tested on your own history.',
      fr: 'Analyse financière prédictive pour les particuliers et les équipes. Chaque prévision est d’abord testée sur votre propre historique.',
    },
    image: 'expenn',
    alt: { en: 'the Expenn home page', fr: 'la page d’accueil d’Expenn' },
    phone: true,
    color: '#2340d8',
    ink: 'light',
    tools: ['C#', '.NET', 'Next.js', 'React', 'PostgreSQL', 'Docker'],
    status: 'building',
    links: [{ label: 'site', url: 'https://expenn.osas.cloud' }],
  },
];

export type Venture = { name: string; text: Text; url: string; image?: string };

export const ventures: Venture[] = [
  {
    name: 'Maersk',
    text: { en: 'Container shipping and logistics', fr: 'Transport maritime et logistique' },
    url: 'https://www.maersk.com',
  },
  {
    name: 'APM Terminals',
    text: { en: 'Port terminals', fr: 'Terminaux portuaires' },
    url: 'https://www.apmterminals.com',
  },
  {
    name: 'Taliware',
    text: { en: 'Digital copyright infrastructure', fr: 'Infrastructure de droits d’auteur numériques' },
    url: 'https://taliware.com',
    image: 'taliware',
  },
  {
    name: 'Kubeuron',
    text: { en: 'Reputation management for local businesses', fr: 'Gestion de la réputation des commerces locaux' },
    url: 'https://kubeuron.com',
    image: 'kubeuron',
  },
  {
    name: 'Osas Cloud',
    text: { en: 'APIs, web and mobile, built end to end', fr: 'API, web et mobile, de bout en bout' },
    url: 'https://osas.cloud',
    image: 'osascloud',
  },
];

/** The README's tool list. `file` is an icon in `public/stack/`. */
export const tools: { name: string; file: string }[] = [
  { name: 'TypeScript', file: 'typescript' },
  { name: 'Go', file: 'go' },
  { name: 'C#', file: 'csharp' },
  { name: 'Java', file: 'java' },
  { name: 'Python', file: 'python' },
  { name: 'React', file: 'react' },
  { name: 'Next.js', file: 'nextjs' },
  { name: '.NET', file: 'dotnet' },
  { name: 'Spring', file: 'spring' },
  { name: 'PostgreSQL', file: 'postgresql' },
  { name: 'Docker', file: 'docker' },
  { name: 'Kubernetes', file: 'kubernetes' },
  { name: 'Azure', file: 'azure' },
  { name: 'AWS', file: 'aws' },
  { name: 'Google Cloud', file: 'gcp' },
  { name: 'GitHub Actions', file: 'githubactions' },
  { name: 'Linux', file: 'linux' },
];

export type Contribution = { name: string; text: Text; url: string; year: string };

/** Merged work in repositories outside github.com/usmhic. */
export const contributions: Contribution[] = [
  {
    name: 'apikee-dev',
    text: {
      en: 'SDKs on npm, PyPI and NuGet, and the documentation site',
      fr: 'Des SDK sur npm, PyPI et NuGet, et le site de documentation',
    },
    url: 'https://github.com/apikee-dev/docs/pulls?q=is%3Apr+is%3Amerged',
    year: '2026',
  },
  {
    name: 'MoroccoAI GenAI Hackathon',
    text: {
      en: 'HyperSol, a team project that suggests open-source IT solutions',
      fr: 'HyperSol, un projet d’équipe qui propose des solutions informatiques open source',
    },
    url: 'https://github.com/MoroccoAI/2023-GenAI-Hackathon/pull/10',
    year: '2023',
  },
  {
    name: '3omla',
    text: {
      en: 'The API of a billing management system',
      fr: 'L’API d’un système de gestion de facturation',
    },
    url: 'https://github.com/abderrahimFizazi/3omla/pull/1',
    year: '2023',
  },
];

export const allPullRequests =
  'https://github.com/search?q=author%3Ausmhic+is%3Apr+is%3Amerged+is%3Apublic&type=pullrequests';

/** Repositories with a contributing guide and issue forms. */
export const welcoming = ['localm', 'freesolo', 'moulballon', 'maalem', 'lbeldi'];
