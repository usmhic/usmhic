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
};

const linkedin = 'https://www.linkedin.com/in/usmhic/';

/** Newest first. */
export const mentions: Mention[] = [
  {
    id: 'j2di-2026',
    kind: 'research',
    source: 'J2DI 2026',
    date: '',
    title: {
      en: 'Reading the thyroid in a heartbeat',
      fr: 'Lire la thyroïde dans un battement',
      es: 'Leer la tiroides en un latido',
      ar: 'حين تبوح النبضة بسرّ الغدة',
    },
    text: {
      en: 'A poster submitted to the doctoral day on intelligent digital transformation, on finding hyperthyroidism in the ECG.',
      fr: 'Un poster soumis à la journée doctorale sur la transformation digitale intelligente : repérer l’hyperthyroïdie dans l’ECG.',
      es: 'Un póster presentado a la jornada doctoral sobre transformación digital inteligente: detectar el hipertiroidismo en el ECG.',
      ar: 'ملصق بحثي قُدّم إلى اليوم الدكتورالي حول التحول الرقمي الذكي، عن كشف فرط نشاط الغدة الدرقية في تخطيط القلب.',
    },
    url: 'https://github.com/usmhic/ecg-thyroid',
  },
  {
    id: 'taliware',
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
      en: 'October 2021.',
      fr: 'Octobre 2021.',
      es: 'Octubre de 2021.',
      ar: 'أكتوبر 2021.',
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
      en: 'With team UT, on the “1UP for NASA Earth” challenge.',
      fr: 'Avec l’équipe UT, sur le défi « 1UP for NASA Earth ».',
      es: 'Con el equipo UT, en el reto «1UP for NASA Earth».',
      ar: 'مع فريق UT، في تحدي «1UP for NASA Earth».',
    },
    url: 'https://2019.spaceappschallenge.org/challenges/living-our-world/1up-nasa-earth/teams/ut/members/',
  },
];

export type Album = {
  /** The folder's name in `public/gallery/`. */
  id: string;
  title: Text;
  lead: Text;
  /** Figures are shown whole; photos fill their frame. */
  figures?: boolean;
  /** File names without extension, for an order that isn't alphabetical. */
  order?: string[];
  captions?: Record<string, Text>;
};

const same = (name: string): Text => ({ en: name, fr: name, es: name, ar: name });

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
  {
    id: 'openings',
    title: { en: 'Opening lines', fr: 'Premières phrases', es: 'Primeras frases', ar: 'مطالع' },
    lead: {
      en: 'The first screen of each project’s website.',
      fr: 'Le premier écran du site de chaque projet.',
      es: 'La primera pantalla de la web de cada proyecto.',
      ar: 'أول ما تقع عليه العين في موقع كل مشروع.',
    },
    order: ['moulballon', 'lbeldi', 'skadoosh', 'maalem', 'freesolo', 'localm'],
    captions: {
      moulballon: same('Moul Ballon'),
      lbeldi: same('Lbeldi'),
      skadoosh: same('Skadoosh'),
      maalem: same('Maalem'),
      freesolo: same('FreeSolo'),
      localm: same('LocalM'),
    },
  },
  {
    id: 'heartbeats',
    figures: true,
    title: { en: 'Heartbeats', fr: 'Battements', es: 'Latidos', ar: 'نبضات' },
    lead: {
      en: 'Figures from my ECG research. Each person’s beat has its own shape.',
      fr: 'Figures de mes recherches sur l’ECG. Le battement de chacun a sa propre forme.',
      es: 'Figuras de mi investigación sobre el ECG. El latido de cada persona tiene su forma.',
      ar: 'رسوم من أبحاثي في تخطيط القلب. لكل إنسان نبضة لا تشبه سواها.',
    },
    order: ['beats', 'stages', 'tsne', 'heatmap'],
    captions: {
      beats: {
        en: 'Six people, six heartbeats',
        fr: 'Six personnes, six battements',
        es: 'Seis personas, seis latidos',
        ar: 'ستة أشخاص، وست نبضات',
      },
      stages: {
        en: 'From a recording to one beat',
        fr: 'D’un enregistrement à un battement',
        es: 'De una grabación a un latido',
        ar: 'من التسجيل إلى نبضة واحدة',
      },
      tsne: {
        en: '747 beats from 30 people',
        fr: '747 battements de 30 personnes',
        es: '747 latidos de 30 personas',
        ar: '747 نبضة من 30 شخصًا',
      },
      heatmap: {
        en: 'How well each model knows each person',
        fr: 'À quel point chaque modèle reconnaît chacun',
        es: 'Cuánto reconoce cada modelo a cada persona',
        ar: 'كم يعرف كل نموذج كل شخص',
      },
    },
  },
];
