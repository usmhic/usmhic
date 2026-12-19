export type Language = 'en' | 'fr';

export type ProjectStatus = 'live' | 'testing' | 'building';

// Add mobile releases with:
// { label: 'App Store', url: 'https://apps.apple.com/...', kind: 'app-store' }
// { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=...', kind: 'play-store' }
export type ProjectLink = {
  label: string;
  url: string;
  kind: 'website' | 'source' | 'app-store' | 'play-store';
  comingSoon?: boolean;
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  status: ProjectStatus;
  progress: number;
  links: ProjectLink[];
};

export type SiteContent = {
  nav: {
    work: string;
    contact: string;
    about: string;
    languageLabel: string;
    switchToLight: string;
    switchToDark: string;
    switchToLanguage: string;
  };
  hero: {
    headline: string;
    headlineAccent: string;
    tagline: string;
    rotatingWords: string[];
    description: string;
    cta: string;
  };
  projects: {
    title: string;
    openSourceLabel: string;
    proprietaryLabel: string;
    statusLabels: Record<ProjectStatus, string>;
    progressLabel: string;
    comingSoonLabel: string;
    openSource: Project[];
    proprietary: Project[];
  };
  request: {
    titleLines: [string, string];
    description: string;
    cta: string;
    mailSubject: string;
    mailBody: string;
  };
  about: {
    label: string;
    button: string;
    intro: string;
    paragraphs: [string, string];
    facts: { label: string; value: string }[];
  };
  footer: {
    tagline: string;
    copyright: string;
  };
};

/**
 * Real project visuals in `public/projects/`, keyed by project name.
 * `screen`: a UI screenshot shown in a browser frame.
 * `diagram`: an illustration shown whole on its own background.
 * `icon`: an app icon centred on its brand colour.
 */
export type ProjectImage = {
  src: string;
  fit: 'screen' | 'diagram' | 'icon';
  /** Background behind diagrams and icons. */
  tint: string;
};

const qudoImage: ProjectImage = { src: '/projects/qudo.webp', fit: 'icon', tint: '#f6f3ec' };

export const projectImages: Record<string, ProjectImage> = {
  APIKee: { src: '/projects/apikee.webp', fit: 'diagram', tint: '#ffffff' },
  Skadoosh: { src: '/projects/skadoosh.webp', fit: 'screen', tint: '#fbf8f1' },
  Expenn: { src: '/projects/expenn.webp', fit: 'screen', tint: '#f3f5fb' },
  FreeSolo: { src: '/projects/freesolo.webp', fit: 'screen', tint: '#f3f6f4' },
  localm: { src: '/projects/localm.webp', fit: 'diagram', tint: '#f8f4ef' },
  Kubeuron: { src: '/projects/kubeuron.webp', fit: 'screen', tint: '#0f1115' },
  'Qudo Ink': qudoImage,
  Avycenna: { src: '/projects/avycenna.webp', fit: 'icon', tint: '#07120c' },
};

const tags = {
  apikee: ['Next.js', 'tRPC', 'Prisma', 'PostgreSQL', 'MinIO', 'Docker'],
  skadoosh: ['Gaming', 'Next.js', 'Expo', 'PostgreSQL'],
  expenn: ['Next.js', '.NET', 'PostgreSQL', 'Expo'],
  freesolo: ['Next.js', 'Java Spring Boot', 'PostgreSQL', 'Expo'],
  localm: ['Go', 'OpenAI API', 'Local AI', 'Docker'],
  kubeuron: ['AI', 'Next.js', 'PostgreSQL'],
  qudo: ['AI', 'Marketing', 'Planning', 'SaaS'],
  avycenna: ['Healthcare', 'Wearables', 'ECG', 'Health data'],
  osasCloud: ['Cloud', 'Containers', 'Developer platform', 'Infrastructure'],
  moulballon: ['Football', 'Go', 'SvelteKit', 'PostgreSQL'],
  maalem: ['Local services', 'Django', 'SvelteKit', 'PostgreSQL'],
  lbeldi: ['Cooperatives', 'Marketplace', 'Web', 'Mobile'],
  ecg: ['ECG', 'Machine learning', 'Research'],
};

export const siteContent: Record<Language, SiteContent> = {
  en: {
    nav: {
      work: 'Work',
      contact: 'Contact',
      about: 'About',
      languageLabel: 'Français',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      switchToLanguage: 'Switch to French',
    },
    hero: {
      headline: 'Imagine it.',
      headlineAccent: "We'll build it.",
      tagline: 'Turning ideas into real',
      rotatingWords: ['products.', 'ideas.', 'platforms.', 'experiences.', 'solutions.'],
      description:
        'No ghost writers, no fluff — just someone who genuinely loves building things and ships them into the world. From solo projects to global platforms.',
      cta: 'See the work',
    },
    projects: {
      title: 'Selected Works',
      openSourceLabel: 'Open Source',
      proprietaryLabel: 'Proprietary',
      statusLabels: { live: 'Live', testing: 'Testing', building: 'Building' },
      progressLabel: 'Progress',
      comingSoonLabel: 'Coming soon',
      openSource: [
        {
          name: 'APIKee',
          description:
            'Open-source API key management ecosystem. Published on Docker Hub, designed to integrate with PyPI, npm, Maven, and NuGet.',
          tags: tags.apikee,
          status: 'live',
          progress: 100,
          links: [
            { label: 'Website', url: 'https://apikee.com', kind: 'website' },
            { label: 'Source', url: 'https://github.com/apikee-dev', kind: 'source' },
          ],
        },
        {
          name: 'Skadoosh',
          description: 'A gaming platform for players and communities.',
          tags: tags.skadoosh,
          status: 'testing',
          progress: 78,
          links: [
            { label: 'Website', url: 'https://skadoosh.osas.cloud', kind: 'website' },
            { label: 'Source', url: 'https://github.com/usmhic/skadoosh', kind: 'source' },
            { label: 'App Store', url: 'https://apps.apple.com/us/search?term=Skadoosh', kind: 'app-store' },
            {
              label: 'Play Store',
              url: 'https://play.google.com/store/search?q=Skadoosh&c=apps',
              kind: 'play-store',
              comingSoon: true,
            },
          ],
        },
        {
          name: 'FreeSolo',
          description:
            'Travel community for solo travelers to share experiences, discover cities and local history, connect with fellow travelers, and book local experiences.',
          tags: tags.freesolo,
          status: 'building',
          progress: 48,
          links: [
            { label: 'Website', url: 'https://freesolo.osas.cloud', kind: 'website' },
            { label: 'Source', url: 'https://github.com/usmhic/freesolo', kind: 'source' },
            { label: 'App Store', url: 'https://apps.apple.com/us/search?term=FreeSolo', kind: 'app-store' },
            {
              label: 'Play Store',
              url: 'https://play.google.com/store/search?q=FreeSolo&c=apps',
              kind: 'play-store',
              comingSoon: true,
            },
          ],
        },
        {
          name: 'localm',
          description:
            'Secure OpenAI-compatible gateway for Ollama, LM Studio, llama.cpp, LocalAI, and other local LLM runtimes.',
          tags: tags.localm,
          status: 'live',
          progress: 100,
          links: [{ label: 'Source', url: 'https://github.com/usmhic/localm', kind: 'source' }],
        },
        {
          name: 'Moul Ballon',
          description: 'Find pickup football games, book pitches, and play with your crew.',
          tags: tags.moulballon,
          status: 'live',
          progress: 100,
          links: [{ label: 'Source', url: 'https://github.com/usmhic/moulballon', kind: 'source' }],
        },
        {
          name: 'Maalem',
          description: 'A marketplace to find, book, and pay local service professionals.',
          tags: tags.maalem,
          status: 'live',
          progress: 100,
          links: [{ label: 'Source', url: 'https://github.com/usmhic/maalem', kind: 'source' }],
        },
        {
          name: 'Lbeldi',
          description: 'A marketplace helping Moroccan cooperatives share their stories and sell products.',
          tags: tags.lbeldi,
          status: 'live',
          progress: 100,
          links: [{ label: 'Source', url: 'https://github.com/usmhic/lbeldi', kind: 'source' }],
        },
        {
          name: 'ECG-KAN',
          description:
            'One-class ECG biometric verification using wavelet features and a compact Kolmogorov–Arnold autoencoder.',
          tags: tags.ecg,
          status: 'live',
          progress: 100,
          links: [{ label: 'Source', url: 'https://github.com/usmhic/ecg-kan', kind: 'source' }],
        },
        {
          name: 'ECG Classification',
          description: 'ECG classification research using machine learning.',
          tags: tags.ecg,
          status: 'live',
          progress: 100,
          links: [
            { label: 'Source', url: 'https://github.com/usmhic/ecg-classification', kind: 'source' },
          ],
        },
        {
          name: 'ECG-Thyroid',
          description: 'Research exploring ECG signals and machine learning for thyroid-related analysis.',
          tags: tags.ecg,
          status: 'live',
          progress: 100,
          links: [{ label: 'Source', url: 'https://github.com/usmhic/ecg-thyroid', kind: 'source' }],
        },
      ],
      proprietary: [
        {
          name: 'Kubeuron',
          description:
            'AI-powered review management platform that helps small businesses auto-respond to customer reviews and monitor online reputation.',
          tags: tags.kubeuron,
          status: 'live',
          progress: 100,
          links: [{ label: 'Website', url: 'https://kubeuron.com', kind: 'website' }],
        },
        {
          name: 'Qudo Ink',
          description:
            'An AI-powered planning and marketing workspace that helps small teams take a product from research to a 90-day rollout.',
          tags: tags.qudo,
          status: 'live',
          progress: 100,
          links: [{ label: 'Website', url: 'https://qudo.ink', kind: 'website' }],
        },
        {
          name: 'Avycenna',
          description:
            'Your health between appointments: wearable and ECG data in one timeline, shared with clinicians only when you choose.',
          tags: tags.avycenna,
          status: 'building',
          progress: 42,
          links: [{ label: 'Website', url: 'https://avycenna.osas.cloud', kind: 'website' }],
        },
        {
          name: 'Expenn',
          description: 'Predictive financial analysis for people and teams.',
          tags: tags.expenn,
          status: 'building',
          progress: 55,
          links: [{ label: 'Website', url: 'https://expenn.osas.cloud', kind: 'website' }],
        },
        {
          name: 'Osas Cloud',
          description: 'A developer platform for running applications on servers you control.',
          tags: tags.osasCloud,
          status: 'building',
          progress: 60,
          links: [{ label: 'Website', url: 'https://osas.cloud', kind: 'website' }],
        },
      ],
    },
    request: {
      titleLines: ['Have an idea?', "Let's build it."],
      description:
        "Currently accepting new projects. Let's discuss your technical requirements and turn your concept into a reality.",
      cta: 'Start the conversation',
      mailSubject: 'Project Request',
      mailBody:
        "Hi, I'd like to discuss a project idea with you.\n\nProject name: \nDescription: \nTimeline: \nBudget: ",
    },
    about: {
      label: 'The person',
      button: 'linkedin.com/in/usmhic',
      intro: 'Builder, tinkerer, occasional overthinker — but always someone who ships.',
      paragraphs: [
        "Behind oussama.hichou.me is a full-stack engineer who's been building real things for real people — from global enterprise platforms to solo open-source projects. Passionate about clean code, bold ideas, and the satisfying click of a feature finally working at 2am.",
        'Interests stretch across DevSecOps, blockchain, cloud infra, healthcare tech, and satellite data — plus a healthy obsession with travel, photography, aviation, and exploring cities. The kind of person who has too many side projects and not enough regrets about it.',
      ],
      facts: [
        { label: 'Based', value: 'Planet Earth (mostly)' },
        { label: 'Speaks', value: 'Code, cloud, and occasionally human' },
        { label: 'Driven by', value: 'Curiosity + a good problem to solve' },
        { label: 'Happiest when', value: 'Shipping something real' },
      ],
    },
    footer: {
      tagline: 'Shipped more than promised.',
      copyright: 'All rights reserved.',
    },
  },
  fr: {
    nav: {
      work: 'Projets',
      contact: 'Contact',
      about: 'À propos',
      languageLabel: 'English',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
      switchToLanguage: 'Passer en anglais',
    },
    hero: {
      headline: 'Imaginez-le.',
      headlineAccent: 'On le construit.',
      tagline: 'Des idées à de vrais',
      rotatingWords: ['produits.', 'idées.', 'plateformes.', 'expériences.', 'solutions.'],
      description:
        "Pas de discours tout fait, pas de blabla — juste quelqu'un qui aime vraiment construire des choses et les faire vivre dans le monde réel. Des projets personnels aux plateformes internationales.",
      cta: 'Voir les projets',
    },
    projects: {
      title: 'Projets sélectionnés',
      openSourceLabel: 'Open Source',
      proprietaryLabel: 'Propriétaire',
      statusLabels: { live: 'En ligne', testing: 'En test', building: 'En construction' },
      progressLabel: 'Progression',
      comingSoonLabel: 'Bientôt disponible',
      openSource: [
        {
          name: 'APIKee',
          description:
            "Écosystème open source de gestion des clés API. Publié sur Docker Hub, conçu pour s'intégrer à PyPI, npm, Maven et NuGet.",
          tags: tags.apikee,
          status: 'live',
          progress: 100,
          links: [
            { label: 'Site web', url: 'https://apikee.com', kind: 'website' },
            { label: 'Code source', url: 'https://github.com/apikee-dev', kind: 'source' },
          ],
        },
        {
          name: 'Skadoosh',
          description:
            'Une plateforme de jeux pour les joueurs et les communautés.',
          tags: tags.skadoosh,
          status: 'testing',
          progress: 78,
          links: [
            { label: 'Site web', url: 'https://skadoosh.osas.cloud', kind: 'website' },
            { label: 'Code source', url: 'https://github.com/usmhic/skadoosh', kind: 'source' },
            { label: 'App Store', url: 'https://apps.apple.com/us/search?term=Skadoosh', kind: 'app-store' },
            {
              label: 'Play Store',
              url: 'https://play.google.com/store/search?q=Skadoosh&c=apps',
              kind: 'play-store',
              comingSoon: true,
            },
          ],
        },
        {
          name: 'FreeSolo',
          description:
            "Communauté de voyage pour les voyageurs solo : partager des expériences, découvrir des villes et leur histoire locale, rencontrer d'autres voyageurs et réserver des expériences locales.",
          tags: tags.freesolo,
          status: 'building',
          progress: 48,
          links: [
            { label: 'Site web', url: 'https://freesolo.osas.cloud', kind: 'website' },
            { label: 'Code source', url: 'https://github.com/usmhic/freesolo', kind: 'source' },
            { label: 'App Store', url: 'https://apps.apple.com/us/search?term=FreeSolo', kind: 'app-store' },
            {
              label: 'Play Store',
              url: 'https://play.google.com/store/search?q=FreeSolo&c=apps',
              kind: 'play-store',
              comingSoon: true,
            },
          ],
        },
        {
          name: 'localm',
          description:
            "Passerelle sécurisée compatible OpenAI pour Ollama, LM Studio, llama.cpp, LocalAI et d'autres runtimes de LLM locaux.",
          tags: tags.localm,
          status: 'live',
          progress: 100,
          links: [{ label: 'Code source', url: 'https://github.com/usmhic/localm', kind: 'source' }],
        },
        {
          name: 'Moul Ballon',
          description: 'Trouver des matchs de foot, réserver un terrain et jouer avec son équipe.',
          tags: tags.moulballon,
          status: 'live',
          progress: 100,
          links: [{ label: 'Code source', url: 'https://github.com/usmhic/moulballon', kind: 'source' }],
        },
        {
          name: 'Maalem',
          description: 'Une marketplace pour trouver, réserver et payer des professionnels locaux.',
          tags: tags.maalem,
          status: 'live',
          progress: 100,
          links: [{ label: 'Code source', url: 'https://github.com/usmhic/maalem', kind: 'source' }],
        },
        {
          name: 'Lbeldi',
          description: 'Une marketplace qui aide les coopératives marocaines à raconter leur histoire et vendre leurs produits.',
          tags: tags.lbeldi,
          status: 'live',
          progress: 100,
          links: [{ label: 'Code source', url: 'https://github.com/usmhic/lbeldi', kind: 'source' }],
        },
        {
          name: 'ECG-KAN',
          description:
            'Vérification biométrique ECG à classe unique avec des ondelettes et un autoencodeur compact de Kolmogorov–Arnold.',
          tags: tags.ecg,
          status: 'live',
          progress: 100,
          links: [{ label: 'Code source', url: 'https://github.com/usmhic/ecg-kan', kind: 'source' }],
        },
        {
          name: 'ECG Classification',
          description: 'Recherche sur la classification des ECG par apprentissage automatique.',
          tags: tags.ecg,
          status: 'live',
          progress: 100,
          links: [
            { label: 'Code source', url: 'https://github.com/usmhic/ecg-classification', kind: 'source' },
          ],
        },
        {
          name: 'ECG-Thyroid',
          description: 'Recherche explorant les signaux ECG et l’apprentissage automatique liés à la thyroïde.',
          tags: tags.ecg,
          status: 'live',
          progress: 100,
          links: [{ label: 'Code source', url: 'https://github.com/usmhic/ecg-thyroid', kind: 'source' }],
        },
      ],
      proprietary: [
        {
          name: 'Kubeuron',
          description:
            "Plateforme de gestion des avis propulsée par l'IA qui aide les petites entreprises à répondre automatiquement aux avis clients et à surveiller leur réputation en ligne.",
          tags: tags.kubeuron,
          status: 'live',
          progress: 100,
          links: [{ label: 'Site web', url: 'https://kubeuron.com', kind: 'website' }],
        },
        {
          name: 'Qudo Ink',
          description:
            'Un espace de planification et de marketing propulsé par l’IA, qui aide les petites équipes à passer de la recherche au lancement en 90 jours.',
          tags: tags.qudo,
          status: 'live',
          progress: 100,
          links: [{ label: 'Site web', url: 'https://qudo.ink', kind: 'website' }],
        },
        {
          name: 'Avycenna',
          description:
            'Votre santé entre deux rendez-vous : les données des objets connectés et ECG réunies dans une chronologie, partagée avec les cliniciens selon votre choix.',
          tags: tags.avycenna,
          status: 'building',
          progress: 42,
          links: [{ label: 'Site web', url: 'https://avycenna.osas.cloud', kind: 'website' }],
        },
        {
          name: 'Expenn',
          description: 'Analyse financière prédictive pour les particuliers et les équipes.',
          tags: tags.expenn,
          status: 'building',
          progress: 55,
          links: [{ label: 'Site web', url: 'https://expenn.osas.cloud', kind: 'website' }],
        },
        {
          name: 'Osas Cloud',
          description: 'Une plateforme développeur pour exécuter des applications sur vos propres serveurs.',
          tags: tags.osasCloud,
          status: 'building',
          progress: 60,
          links: [{ label: 'Site web', url: 'https://osas.cloud', kind: 'website' }],
        },
      ],
    },
    request: {
      titleLines: ['Une idée ?', 'Construisons-la.'],
      description:
        'Nouveaux projets actuellement acceptés. Discutons de vos besoins techniques et transformons votre concept en réalité.',
      cta: 'Démarrer la conversation',
      mailSubject: 'Demande de projet',
      mailBody:
        "Bonjour, j'aimerais discuter d'une idée de projet avec vous.\n\nNom du projet : \nDescription : \nDélai : \nBudget : ",
    },
    about: {
      label: 'La personne',
      button: 'linkedin.com/in/usmhic',
      intro: 'Bâtisseur, bricoleur, parfois un peu trop perfectionniste — mais toujours quelqu\'un qui livre.',
      paragraphs: [
        "Derrière oussama.hichou.me se trouve un ingénieur full-stack qui construit des choses concrètes pour de vraies personnes — des plateformes d'entreprise mondiales aux projets open source en solo. Passionné par le code propre, les idées audacieuses et la satisfaction d'une fonctionnalité qui fonctionne enfin à 2h du matin.",
        "Ses centres d'intérêt vont du DevSecOps à la blockchain, en passant par l'infrastructure cloud, la santé numérique et les données satellites — sans oublier une vraie passion pour les voyages, la photographie, l'aviation et la découverte de nouvelles villes. Le genre de personne qui a trop de projets personnels et pas assez de regrets à ce sujet.",
      ],
      facts: [
        { label: 'Basé', value: 'Planète Terre (principalement)' },
        { label: 'Parle', value: 'Code, cloud et parfois humain' },
        { label: 'Motivé par', value: 'La curiosité + un bon problème à résoudre' },
        { label: 'Le plus heureux quand', value: 'Quelque chose de réel est mis en ligne' },
      ],
    },
    footer: {
      tagline: "On livre plus qu'on ne promet.",
      copyright: 'Tous droits réservés.',
    },
  },
};
