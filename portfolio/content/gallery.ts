import type { Language } from '@/content/site';

/**
 * Gallery content.
 *
 * Every entry renders as generated "art" (a gradient + icon) until you give it
 * a photo: drop the file in `public/gallery/` and set `src: '/gallery/name.jpg'`.
 *
 * `locked: true` keeps a photo blurred and marked "On request". Visitors can
 * email a request, or unlock with the code whose SHA-256 hash is set in
 * NEXT_PUBLIC_GALLERY_ACCESS_HASH. The site is static, so anything you ship in
 * `public/` is still downloadable by a determined visitor: for truly private
 * photos, leave `src` empty and send them by link when someone asks.
 */

type Localized = Record<Language, string>;

export type GalleryIcon =
  | 'plane'
  | 'mountain'
  | 'city'
  | 'camera'
  | 'waves'
  | 'sun'
  | 'tree'
  | 'compass';

export type Art = {
  /** Two hues (0–360) blended into the placeholder artwork. */
  hues: [number, number];
  icon: GalleryIcon;
};

export type JourneyStop = {
  id: string;
  city: string;
  country: Localized;
  /** Airport code shown as the big stamp. */
  code: string;
  /** Free-form, e.g. "Apr 2024". */
  date: Localized;
  art: Art;
  src?: string;
  locked?: boolean;
};

export type GalleryCategory = 'cities' | 'aviation' | 'nature' | 'moments';

export type GalleryItem = {
  id: string;
  title: Localized;
  place: string;
  year: string;
  category: GalleryCategory;
  art: Art;
  src?: string;
  locked?: boolean;
};

// ── Placeholder entries: replace with your own trips and photos. ──────────────

export const journey: JourneyStop[] = [
  {
    id: 'lisbon',
    city: 'Lisbon',
    country: { en: 'Portugal', fr: 'Portugal' },
    code: 'LIS',
    date: { en: 'Spring', fr: 'Printemps' },
    art: { hues: [42, 12], icon: 'sun' },
  },
  {
    id: 'reykjavik',
    city: 'Reykjavík',
    country: { en: 'Iceland', fr: 'Islande' },
    code: 'KEF',
    date: { en: 'Winter', fr: 'Hiver' },
    art: { hues: [168, 210], icon: 'mountain' },
  },
  {
    id: 'istanbul',
    city: 'Istanbul',
    country: { en: 'Türkiye', fr: 'Turquie' },
    code: 'IST',
    date: { en: 'Autumn', fr: 'Automne' },
    art: { hues: [200, 330], icon: 'city' },
    locked: true,
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: { en: 'Japan', fr: 'Japon' },
    code: 'HND',
    date: { en: 'Summer', fr: 'Été' },
    art: { hues: [340, 280], icon: 'compass' },
  },
  {
    id: 'cape-town',
    city: 'Cape Town',
    country: { en: 'South Africa', fr: 'Afrique du Sud' },
    code: 'CPT',
    date: { en: 'Next', fr: 'Bientôt' },
    art: { hues: [95, 150], icon: 'waves' },
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'blue-hour',
    title: { en: 'Blue hour over the rooftops', fr: 'L’heure bleue sur les toits' },
    place: 'Lisbon',
    year: '2024',
    category: 'cities',
    art: { hues: [215, 260], icon: 'city' },
  },
  {
    id: 'final-approach',
    title: { en: 'Final approach', fr: 'Approche finale' },
    place: 'HND',
    year: '2024',
    category: 'aviation',
    art: { hues: [190, 85], icon: 'plane' },
  },
  {
    id: 'black-sand',
    title: { en: 'Black sand, white noise', fr: 'Sable noir, bruit blanc' },
    place: 'Vík',
    year: '2023',
    category: 'nature',
    art: { hues: [170, 230], icon: 'waves' },
  },
  {
    id: 'cockpit',
    title: { en: 'Cockpit at cruise', fr: 'Cockpit en croisière' },
    place: 'FL370',
    year: '2023',
    category: 'aviation',
    art: { hues: [80, 40], icon: 'compass' },
    locked: true,
  },
  {
    id: 'ridge',
    title: { en: 'The ridge before the storm', fr: 'La crête avant l’orage' },
    place: 'Atlas',
    year: '2022',
    category: 'nature',
    art: { hues: [100, 160], icon: 'mountain' },
  },
  {
    id: 'shipping-night',
    title: { en: 'Shipping night', fr: 'Nuit de mise en prod' },
    place: 'Home office',
    year: '2025',
    category: 'moments',
    art: { hues: [75, 130], icon: 'camera' },
  },
  {
    id: 'crossing',
    title: { en: 'Crossing at rush hour', fr: 'Le passage à l’heure de pointe' },
    place: 'Shibuya',
    year: '2024',
    category: 'cities',
    art: { hues: [320, 25], icon: 'city' },
  },
  {
    id: 'friends-table',
    title: { en: 'Long table, old friends', fr: 'Grande tablée, vieux amis' },
    place: '—',
    year: '2025',
    category: 'moments',
    art: { hues: [30, 350], icon: 'sun' },
    locked: true,
  },
  {
    id: 'forest-trail',
    title: { en: 'Morning trail', fr: 'Sentier du matin' },
    place: 'Sintra',
    year: '2024',
    category: 'nature',
    art: { hues: [120, 70], icon: 'tree' },
  },
];

export const galleryCategories: GalleryCategory[] = ['cities', 'aviation', 'nature', 'moments'];

export const galleryCopy = {
  en: {
    navLabel: 'Gallery',
    eyebrow: 'GALLERY / OFF THE CLOCK',
    title: 'Places, light & little moments',
    intro:
      'Where the curiosity goes when the laptop closes. A travel journal, a camera roll, and a few frames kept for people who ask.',
    routeLabel: 'The route so far',
    nextStop: 'next',
    filterLabel: 'Filter photos',
    all: 'All',
    frames: 'frames',
    categories: { cities: 'Cities', aviation: 'Aviation', nature: 'Nature', moments: 'Moments' },
    onRequest: 'On request',
    requestAccess: 'Ask for a peek',
    view: 'View',
    close: 'Close',
    previous: 'Previous',
    nextItem: 'Next',
    requestTitle: 'Ask for a peek',
    requestBody:
      'Some photos are shared personally rather than published. Say hello and I’ll send them your way.',
    emailMe: 'Email me',
    haveCode: 'Have an access code?',
    code: 'Access code',
    unlock: 'Unlock',
    wrongCode: 'That code didn’t work. Double-check it?',
    unlocked: 'Unlocked. Enjoy the full gallery.',
    mailSubject: 'Gallery access request',
    privateCta: 'A few albums stay private.',
    teaserEyebrow: 'OFF THE CLOCK',
    teaserTitle: 'Notes from the road',
    teaserBody:
      'Travel, aviation and a camera that comes everywhere. A small gallery of places that shaped how I see and build.',
    teaserCta: 'Open the gallery',
    backHome: 'Back to work',
  },
  fr: {
    navLabel: 'Galerie',
    eyebrow: 'GALERIE / HORS DU BUREAU',
    title: 'Des lieux, de la lumière & des instants',
    intro:
      'Là où va la curiosité quand l’ordinateur se ferme. Un carnet de voyage, une pellicule, et quelques images gardées pour ceux qui demandent.',
    routeLabel: 'L’itinéraire jusqu’ici',
    nextStop: 'bientôt',
    filterLabel: 'Filtrer les photos',
    all: 'Tout',
    frames: 'images',
    categories: { cities: 'Villes', aviation: 'Aviation', nature: 'Nature', moments: 'Instants' },
    onRequest: 'Sur demande',
    requestAccess: 'Demander un aperçu',
    view: 'Voir',
    close: 'Fermer',
    previous: 'Précédent',
    nextItem: 'Suivant',
    requestTitle: 'Demander un aperçu',
    requestBody:
      'Certaines photos se partagent en personne plutôt qu’en ligne. Dites bonjour et je vous les envoie.',
    emailMe: 'M’écrire',
    haveCode: 'Vous avez un code d’accès ?',
    code: 'Code d’accès',
    unlock: 'Déverrouiller',
    wrongCode: 'Ce code ne fonctionne pas. Vous pouvez vérifier ?',
    unlocked: 'Déverrouillé. Bonne visite !',
    mailSubject: 'Demande d’accès à la galerie',
    privateCta: 'Quelques albums restent privés.',
    teaserEyebrow: 'HORS DU BUREAU',
    teaserTitle: 'Carnets de route',
    teaserBody:
      'Voyages, aviation et un appareil photo toujours dans le sac. Une petite galerie des lieux qui ont façonné ma façon de voir et de construire.',
    teaserCta: 'Ouvrir la galerie',
    backHome: 'Retour aux projets',
  },
} satisfies Record<Language, unknown>;

export type GalleryCopy = (typeof galleryCopy)['en'];
