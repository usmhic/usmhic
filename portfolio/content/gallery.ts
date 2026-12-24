import type { Text } from './site';

/**
 * Everything in the gallery.
 *
 * Mentions: public pages that name Oussama. Check that the page is about the right person (an
 * athlete has the same name) and that the link is public.
 *
 * Pictures: put files in `public/gallery/<album>/` and they appear at the next build, sorted by
 * name. An album without pictures is not shown. Everything in `public/` can be downloaded by
 * anyone, so never put a private photo there.
 */

export type MentionKind =
  'award' | 'talk' | 'team' | 'article' | 'research' | 'press' | 'video' | 'post';

export type Mention = {
  id: string;
  kind: MentionKind;
  /** Where it was published. */
  source: string;
  /** The year, or empty when the page doesn't say. */
  date: string;
  title: Text;
  text: Text;
  url: string;
  /** `public/mentions/<image>.webp`, 1200 × 750. */
  image?: string;
};

const linkedin = 'https://www.linkedin.com/in/usmhic/';

/** Newest first. */
export const mentions: Mention[] = [
  {
    id: 'taliware',
    image: 'taliware',
    kind: 'team',
    source: 'Taliware',
    date: '',
    title: {
      en: 'Lead developer of the Cordoba blockchain',
      fr: 'Développeur principal de la blockchain Cordoba',
      es: 'Desarrollador principal de la blockchain Cordoba',
      ar: 'المطوّر الرئيسي لسلسلة كتل Cordoba',
    },
    text: {
      en: 'On the team page, as software engineer and solutions architect.',
      fr: 'Sur la page de l’équipe, comme ingénieur logiciel et architecte de solutions.',
      es: 'En la página del equipo, como ingeniero de software y arquitecto de soluciones.',
      ar: 'في صفحة الفريق، مهندسَ برمجيات ومعماريَّ حلول.',
    },
    url: 'https://taliware.com/people',
  },
  {
    id: 'end-of-software',
    kind: 'article',
    source: 'Medium',
    date: '',
    title: {
      en: 'The End of Software Development!?',
      fr: 'The End of Software Development!?',
      es: 'The End of Software Development!?',
      ar: 'The End of Software Development!?',
    },
    text: {
      en: 'On writing code with AI, and what is left for us.',
      fr: 'Écrire du code avec l’IA, et ce qu’il nous reste.',
      es: 'Sobre programar con IA y lo que nos queda a nosotros.',
      ar: 'عن كتابة الشيفرة مع الذكاء الاصطناعي، وما يبقى لنا.',
    },
    url: 'https://medium.com/@usmhic/the-end-of-software-development-b295a097e201',
  },
  {
    id: 'easyengine',
    kind: 'article',
    source: 'Medium',
    date: '2022',
    title: {
      en: 'Deploying and managing your websites has never been easier!',
      fr: 'Deploying and managing your websites has never been easier!',
      es: 'Deploying and managing your websites has never been easier!',
      ar: 'Deploying and managing your websites has never been easier!',
    },
    text: {
      en: 'Many websites on one cloud server, with EasyEngine.',
      fr: 'Plusieurs sites sur un seul serveur cloud, avec EasyEngine.',
      es: 'Muchas webs en un solo servidor en la nube, con EasyEngine.',
      ar: 'مواقع كثيرة على خادم سحابي واحد، بأداة EasyEngine.',
    },
    url: 'https://medium.com/@usmhic/deploying-and-managing-your-websites-has-never-been-easier-e201ddb12869',
  },
  {
    id: 'space-apps-2021',
    image: 'space-apps-2021',
    kind: 'award',
    source: 'LinkedIn',
    date: '2021',
    title: {
      en: 'NASA Space Apps Challenge, Casablanca: first local prize and global finalist',
      fr: 'NASA Space Apps Challenge, Casablanca : premier prix local et finaliste mondial',
      es: 'NASA Space Apps Challenge, Casablanca: primer premio local y finalista mundial',
      ar: 'تحدي ناسا لتطبيقات الفضاء، الدار البيضاء: الجائزة المحلية الأولى ونهائي عالمي',
    },
    text: {
      en: 'October 2021, with The Climate Hackers and their project Warmning.',
      fr: 'Octobre 2021, avec The Climate Hackers et leur projet Warmning.',
      es: 'Octubre de 2021, con The Climate Hackers y su proyecto Warmning.',
      ar: 'أكتوبر 2021، مع فريق The Climate Hackers ومشروع Warmning.',
    },
    url: linkedin,
  },
  {
    id: 'oujda-bootcamp',
    kind: 'talk',
    source: 'Space Apps Oujda',
    date: '2021',
    title: {
      en: 'Speaking at the Oujda bootcamp',
      fr: 'Intervenant au bootcamp d’Oujda',
      es: 'Ponente en el bootcamp de Uchda',
      ar: 'متحدثًا في معسكر وجدة',
    },
    text: {
      en: 'A session on the winners of the 2019 challenge, given with two teammates.',
      fr: 'Une session sur les lauréats de l’édition 2019, avec deux coéquipiers.',
      es: 'Una sesión sobre los ganadores de 2019, junto a dos compañeros de equipo.',
      ar: 'جلسة عن الفائزين بتحدي 2019، مع اثنين من رفاق الفريق.',
    },
    url: 'https://2021.spaceappschallenge.org/locations/oujda/event/',
  },
  {
    id: 'space-apps-2019',
    image: 'space-apps-2019',
    kind: 'award',
    source: 'NASA Space Apps',
    date: '2019',
    title: {
      en: 'NASA Space Apps Challenge, Morocco: first local prize and global nominee',
      fr: 'NASA Space Apps Challenge, Maroc : premier prix local et nommé au niveau mondial',
      es: 'NASA Space Apps Challenge, Marruecos: primer premio local y nominado mundial',
      ar: 'تحدي ناسا لتطبيقات الفضاء، المغرب: الجائزة المحلية الأولى وترشيح عالمي',
    },
    text: {
      en: 'With team UT and Infinity, a web game that travels from the Big Bang to the birth of the Earth.',
      fr: 'Avec l’équipe UT et Infinity, un jeu web qui voyage du Big Bang à la naissance de la Terre.',
      es: 'Con el equipo UT e Infinity, un juego web que viaja del Big Bang al nacimiento de la Tierra.',
      ar: 'مع فريق UT ولعبة Infinity، رحلة على الويب من الانفجار العظيم إلى مولد الأرض.',
    },
    url: 'https://2019.spaceappschallenge.org/challenges/living-our-world/1up-nasa-earth/teams/ut/members/',
  },
];

export type Album = {
  /** The folder's name in `public/gallery/`. */
  id: string;
  title: Text;
  lead: Text;
  /** File names without extension, for an order that isn't alphabetical. */
  order?: string[];
  captions?: Record<string, Text>;
};

export const albums: Album[] = [
  {
    id: 'photos',
    title: { en: 'Camera roll', fr: 'Pellicule', es: 'Carrete', ar: 'ما رأته العين' },
    lead: {
      en: 'Places, light and people.',
      fr: 'Des lieux, de la lumière et des gens.',
      es: 'Lugares, luz y gente.',
      ar: 'أمكنة، وضوء، ووجوه.',
    },
  },
];

/** Videos from the YouTube channel, in the order shown. The picture is `public/videos/<id>.webp`. */
export type Video = {
  /** The part after `watch?v=`. */
  id: string;
  title: string;
};

export const videos: Video[] = [
  { id: 'iCQ1AmaqM2s', title: 'How to escape Earth’s gravity?' },
  { id: '1fR8A4u52mI', title: 'Street Art in Tangier' },
  { id: 'Lm_ohbWX7n4', title: 'NASA International Space Apps Challenge, Casablanca' },
  { id: '-X3BSdgm6To', title: 'Our Cosmic Address' },
  { id: 'a-Kra1LWgE4', title: 'Inertia: A Force That Is Not A Force!?' },
  { id: 'yzPhw6HY0Ro', title: 'Jebel Musa' },
  { id: 'f_yCAY3U8A8', title: 'After Quarantine.' },
  { id: 'pDWceMZH_fw', title: 'From Earth To Mars' },
  { id: 'e0viOg1Ed-g', title: 'How to land on the MOON?' },
  { id: 'VJi2yWTuD6U', title: 'تمدد الزمن، جوائز المغرب العلمي' },
  { id: '5EuCYBgb5_U', title: 'Warmning, SpaceApps 2021' },
  { id: 'p5W8rLsyS_M', title: 'netcomdayz_2023' },
  { id: 'V3uzTaEehzI', title: 'The very first video I edited.' },
  { id: 'STZD7jXx4ac', title: 'combat' },
];
