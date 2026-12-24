import type { Text } from './site';

/**
 * Everything in the gallery.
 *
 * Mentions: public pages that name Oussama. Check that the page is about the right person (an
 * athlete has the same name) and that the link is public.
 *
 * Pictures: put files in `public/gallery/<album>/` and they appear at the next build, sorted by
 * name. An album without pictures shows as a placeholder. Everything in `public/` can be downloaded by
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
  /** A line from the page, used as the cover when there is no picture. */
  quote?: string;
};

const linkedin = 'https://www.linkedin.com/in/usmhic/';

/** In the order shown: what others published first, then Oussama's own articles. */
export const mentions: Mention[] = [
  {
    id: 'el-faro',
    image: 'el-faro',
    kind: 'press',
    source: 'El Faro de Ceuta',
    date: '2018',
    title: {
      en: 'A boy who wants to touch the stars',
      fr: 'Un garçon qui veut toucher les étoiles',
      es: 'Un chico que quiere tocar las estrellas',
      ar: 'فتى يريد أن يلمس النجوم',
    },
    text: {
      en: 'A portrait at 17, as a semi-finalist of Race 2 Space with a video on escaping Earth’s gravity.',
      fr: 'Un portrait à 17 ans, demi-finaliste de Race 2 Space avec une vidéo sur la gravité terrestre.',
      es: 'Un retrato a los 17 años, semifinalista de Race 2 Space con un vídeo sobre cómo escapar de la gravedad.',
      ar: 'في السابعة عشرة، حمله حلمُ الإفلات من جاذبية الأرض إلى نصف نهائي Race 2 Space.',
    },
    url: 'https://elfarodeceuta.es/marruecos/oussama-el-hichou-un-chico-de-castillejo-que-quiere-tocar-las-estrellas/',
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
      ar: 'الجائزة المحلية الأولى في تحدي ناسا بالمغرب، وترشيحٌ إلى العالمية',
    },
    text: {
      en: 'With team UT and Infinity, a web game that travels from the Big Bang to the birth of the Earth.',
      fr: 'Avec l’équipe UT et Infinity, un jeu web qui voyage du Big Bang à la naissance de la Terre.',
      es: 'Con el equipo UT e Infinity, un juego web que viaja del Big Bang al nacimiento de la Tierra.',
      ar: 'مع فريق UT ولعبة Infinity: رحلةٌ من الانفجار العظيم إلى مولد الأرض.',
    },
    url: 'https://2019.spaceappschallenge.org/challenges/living-our-world/1up-nasa-earth/teams/ut/project',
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
      ar: 'الجائزة الأولى في الدار البيضاء، ثم النهائيُّ العالميّ مع ناسا',
    },
    text: {
      en: 'October 2021, with The Climate Hackers and their project Warmning.',
      fr: 'Octobre 2021, avec The Climate Hackers et leur projet Warmning.',
      es: 'Octubre de 2021, con The Climate Hackers y su proyecto Warmning.',
      ar: 'أكتوبر 2021، مع رفاق The Climate Hackers ومشروع Warmning.',
    },
    url: linkedin,
  },
  {
    id: 'oujda-bootcamp',
    image: 'oujda-bootcamp',
    kind: 'talk',
    source: 'Space Apps Oujda',
    date: '2021',
    title: {
      en: 'Speaking at the Oujda bootcamp',
      fr: 'Intervenant au bootcamp d’Oujda',
      es: 'Ponente en el bootcamp de Uchda',
      ar: 'على منصّةٍ في وجدة',
    },
    text: {
      en: 'A session on the winners of the 2019 challenge, given with two teammates.',
      fr: 'Une session sur les lauréats de l’édition 2019, avec deux coéquipiers.',
      es: 'Una sesión sobre los ganadores de 2019, junto a dos compañeros de equipo.',
      ar: 'جلسةٌ عن فوز 2019، مع اثنين من رفاق الفريق.',
    },
    url: 'https://2021.spaceappschallenge.org/locations/oujda/event/',
  },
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
      ar: 'قائدُ البناء في سلسلة Cordoba',
    },
    text: {
      en: 'On the team page, as software engineer and solutions architect.',
      fr: 'Sur la page de l’équipe, comme ingénieur logiciel et architecte de solutions.',
      es: 'En la página del equipo, como ingeniero de software y arquitecto de soluciones.',
      ar: 'اسمي بين أهل الدار: مهندسُ برمجيات ومعماريُّ حلول.',
    },
    url: 'https://taliware.com/people',
  },
  {
    id: 'end-of-software',
    quote: 'AI can help me build, but I remain in control.',
    kind: 'article',
    source: 'Medium',
    date: '2026',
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
      ar: 'حين تكتب الآلةُ معنا، ماذا يبقى لنا؟',
    },
    url: 'https://medium.com/@usmhic/the-end-of-software-development-b295a097e201',
  },
  {
    id: 'skadoosh-lab',
    quote: 'The goal isn’t to use every trendy technology.',
    kind: 'article',
    source: 'Medium',
    date: '2026',
    title: {
      en: 'Skadoosh: A Modern Software Development Lab',
      fr: 'Skadoosh: A Modern Software Development Lab',
      es: 'Skadoosh: A Modern Software Development Lab',
      ar: 'Skadoosh: A Modern Software Development Lab',
    },
    text: {
      en: 'How I build and ship, from an empty folder to a live site.',
      fr: 'Comment je construis et je livre, du dossier vide au site en ligne.',
      es: 'Cómo construyo y publico, de una carpeta vacía a una web en marcha.',
      ar: 'من مجلدٍ فارغ إلى موقعٍ يتنفّس.',
    },
    url: 'https://medium.com/@usmhic/skadoosh-a-modern-software-development-lab-e7bc4680df8b',
  },
  {
    id: 'easyengine',
    quote: 'Feel free to skip any part you want if you feel like you got it!',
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
      ar: 'مواقعُ كثيرة يؤويها خادمٌ واحد، بأداة EasyEngine.',
    },
    url: 'https://medium.com/@usmhic/deploying-and-managing-your-websites-has-never-been-easier-e201ddb12869',
  },
];

export type Album = {
  /** The folder's name in `public/gallery/`. */
  id: string;
  title: Text;
  /** File names without extension, for an order that isn't alphabetical. The first is the cover. */
  order?: string[];
  captions?: Record<string, Text>;
};

/** Friends, events, travel and photography. A collection without pictures shows as a placeholder. */
export const albums: Album[] = [
  {
    id: 'friends',
    title: { en: 'Among friends', fr: 'Entre amis', es: 'Entre amigos', ar: 'لمّةُ الأصحاب' },
  },
  {
    id: 'stages',
    title: {
      en: 'Stages and teammates',
      fr: 'Scènes et coéquipiers',
      es: 'Escenarios y compañeros',
      ar: 'منصّاتٌ ورفاق',
    },
  },
  {
    id: 'cities',
    title: {
      en: 'Cities to get lost in',
      fr: 'Villes où se perdre',
      es: 'Ciudades donde perderse',
      ar: 'مدنٌ للتِّيه',
    },
  },
  {
    id: 'coast',
    title: { en: 'By the sea', fr: 'Au bord de la mer', es: 'Junto al mar', ar: 'على كتف البحر' },
  },
  {
    id: 'mountains',
    title: { en: 'Up high', fr: 'Là-haut', es: 'Allá arriba', ar: 'في حضن الجبل' },
  },
  {
    id: 'streets',
    title: {
      en: 'Faces of the street',
      fr: 'Visages de la rue',
      es: 'Rostros de la calle',
      ar: 'وجوه الأزقّة',
    },
  },
];

/** Videos from the YouTube channel, in the order shown: only NASA Space Apps and NetComDays. The picture is `public/videos/<id>.webp`. */
export type Video = {
  /** The part after `watch?v=`. */
  id: string;
  title: string;
};

export const videos: Video[] = [
  { id: 'Lm_ohbWX7n4', title: 'NASA International Space Apps Challenge, Casablanca' },
  { id: 'p5W8rLsyS_M', title: 'NetComDays 2023' },
  { id: '5EuCYBgb5_U', title: 'Warmning, Climate Hackers, SpaceApps 2021' },
];
