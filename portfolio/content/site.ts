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
    company: 'Companies',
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
  about: 'My work spans open-source software, developer tools and scalable systems across web, mobile, cloud infrastructure and AI. I enjoy working where engineering meets product thinking, from shaping ideas and architecture to building and shipping.',
  sections: {
    openSource: { title: 'Open source', lead: 'Read the code, run it yourself, change it.', all: 'All my public pull requests' },
    research: { title: 'Research', lead: 'Signal processing and machine learning, applied to the ECG.', scope: 'I study what the electrical signal of the heart can tell us: classifying disease, recognising a person, and working with the short, noisy recordings that wearables make. Signals are cleaned and split into beats, then read by models small enough to explain.' },
    company: { title: 'Companies', lead: 'Where I work, and where I have worked.' },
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
    company: 'Entreprises',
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
  about: 'Mon travail va du logiciel open source aux outils pour développeurs et aux systèmes à grande échelle : web, mobile, infrastructure cloud et IA. J’aime l’endroit où l’ingénierie rencontre le produit, de l’idée et de l’architecture jusqu’à la mise en ligne.',
  sections: {
    openSource: { title: 'Open source', lead: 'Lisez le code, lancez-le chez vous, modifiez-le.', all: 'Toutes mes pull requests publiques' },
    research: { title: 'Recherche', lead: 'Traitement du signal et apprentissage automatique, appliqués à l’ECG.', scope: 'J’étudie ce que le signal électrique du cœur peut nous apprendre : classer des maladies, reconnaître une personne, et exploiter les enregistrements courts et bruités des montres et capteurs portés. Les signaux sont nettoyés et découpés en battements, puis lus par des modèles assez petits pour être expliqués.' },
    company: { title: 'Entreprises', lead: 'Où je travaille, et où j’ai travaillé.' },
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
