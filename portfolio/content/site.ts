export type Language = 'en' | 'fr';

/** One text per interface language. */
export type Text = Record<Language, string>;

export const contact = {
  email: 'me@osas.cloud',
  github: 'https://github.com/usmhic',
  linkedin: 'https://linkedin.com/in/usmhic',
};

/** Interface and introduction texts. Projects live in `projects.ts`. */
const en = {
  nav: {
    label: 'Main navigation',
    menu: 'Menu',
    close: 'Close',
    openSource: 'Open source',
    research: 'Research',
    tools: 'Tools',
    contributions: 'Contributions',
    ventures: 'Work',
    proprietary: 'Proprietary',
    contact: 'Contact',
    skip: 'Skip to content',
    top: 'Back to top',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    switchToLanguage: 'Passer en français',
  },
  hero: {
    hello: 'Tech lead, open source and applied research',
    // `[…]` marks where a project picture sits inside the sentence.
    headline: 'I turn messy problems [0] [1] into simple products [2] [3]',
    intro:
      'I’m a tech lead, problem solver, and someone who gets way too excited about turning messy problems into simple products.',
    email: 'Write to me',
  },
  about: [
    'My work spans open-source software, developer tools and scalable systems across web, mobile, cloud infrastructure and AI. I enjoy working where engineering meets product thinking, from shaping ideas and architecture to building and shipping.',
    'Alongside software engineering, I explore biomedical signal processing and machine learning through applied research.',
  ],
  sections: {
    openSource: { title: 'Open source', lead: 'Read the code, run it yourself, change it.' },
    research: { title: 'Research', lead: 'What a heartbeat can tell a small, readable model.' },
    tools: { title: 'Frameworks and tools', lead: 'And where each one is at work on this page.' },
    contributions: {
      title: 'Contributions',
      lead: 'Work in shared repositories, and ways into mine.',
      given: 'Where I contributed',
      welcome: 'Contribute to a project',
      welcomeText:
        'Each guide covers setup, checks and how to open a pull request.',
      all: 'All my public pull requests',
      guide: 'Contributing guide',
      issues: 'Issues',
    },
    ventures: { title: 'Work and ventures', lead: 'From container terminals to my own products.' },
    proprietary: { title: 'Proprietary work', lead: 'Closed source, open to try.' },
  },
  card: { license: 'licence', preview: 'screenshot', phone: 'on a phone' },
  status: { testing: 'In testing', building: 'In development' },
  contact: {
    title: 'Got a messy problem?',
    text: 'A project, a collaboration, or just a hello.',
    copy: 'Copy email address',
    copied: 'Copied',
    copyFailed: 'Select the address to copy it',
  },
  motto: ['Build.', 'Ship.', 'Repeat.'],
};

export type SiteContent = typeof en;

const fr: SiteContent = {
  nav: {
    label: 'Navigation principale',
    menu: 'Menu',
    close: 'Fermer',
    openSource: 'Open source',
    research: 'Recherche',
    tools: 'Outils',
    contributions: 'Contributions',
    ventures: 'Travail',
    proprietary: 'Propriétaire',
    contact: 'Contact',
    skip: 'Aller au contenu',
    top: 'Haut de page',
    switchToLight: 'Passer en mode clair',
    switchToDark: 'Passer en mode sombre',
    switchToLanguage: 'Switch to English',
  },
  hero: {
    hello: 'Tech lead, open source et recherche appliquée',
    headline: 'Je transforme les casse‑têtes [0] [1] en produits [2] [3] simples',
    intro:
      'Je suis tech lead, j’aime résoudre des problèmes, et je m’enthousiasme beaucoup trop quand un casse-tête devient un produit simple.',
    email: 'M’écrire',
  },
  about: [
    'Mon travail va du logiciel open source aux outils pour développeurs et aux systèmes à grande échelle : web, mobile, infrastructure cloud et IA. J’aime l’endroit où l’ingénierie rencontre le produit, de l’idée et de l’architecture jusqu’à la mise en ligne.',
    'En parallèle, j’explore le traitement des signaux biomédicaux et l’apprentissage automatique en recherche appliquée.',
  ],
  sections: {
    openSource: { title: 'Open source', lead: 'Lisez le code, lancez-le chez vous, modifiez-le.' },
    research: { title: 'Recherche', lead: 'Ce qu’un battement de cœur dit à un petit modèle lisible.' },
    tools: { title: 'Frameworks et outils', lead: 'Et où chacun travaille sur cette page.' },
    contributions: {
      title: 'Contributions',
      lead: 'Du travail dans des dépôts partagés, et comment entrer dans les miens.',
      given: 'Là où j’ai contribué',
      welcome: 'Contribuer à un projet',
      welcomeText:
        'Chaque guide explique l’installation, les vérifications et comment ouvrir une pull request.',
      all: 'Toutes mes pull requests publiques',
      guide: 'Guide de contribution',
      issues: 'Tickets',
    },
    ventures: {
      title: 'Travail et entreprises',
      lead: 'Des terminaux portuaires à mes propres produits.',
    },
    proprietary: { title: 'Projets propriétaires', lead: 'Code fermé, essai ouvert.' },
  },
  card: { license: 'licence', preview: 'capture d’écran', phone: 'sur téléphone' },
  status: { testing: 'En test', building: 'En développement' },
  contact: {
    title: 'Un problème compliqué ?',
    text: 'Un projet, une collaboration, ou simplement un bonjour.',
    copy: 'Copier l’adresse e-mail',
    copied: 'Copié',
    copyFailed: 'Sélectionnez l’adresse pour la copier',
  },
  motto: ['Construire.', 'Livrer.', 'Recommencer.'],
};

export const siteContent: Record<Language, SiteContent> = { en, fr };
