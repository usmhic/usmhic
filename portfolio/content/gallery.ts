import type { Text } from './site';

/**
 * Everything in the gallery.
 *
 * Pictures: put files in `public/ig/<album>/` and they appear at the next build, sorted by
 * name. Files in `public/ig/<album>/more/` stay out of the page until a press and hold. An album
 * without pictures shows as a placeholder. Everything in `public/` can be downloaded by anyone,
 * `more/` included, so never put a private photo there.
 */

export type Album = {
  /** The folder's name in `public/ig/`. */
  id: string;
  title: Text;
  /** File names without extension, for an order that isn't alphabetical. The first is the cover. */
  order?: string[];
  /** By file name without extension, in `more/` too. Name the city or the place. */
  captions?: Record<string, Text>;
};

/** Friends, events, travel and photography. A collection without pictures shows as a placeholder. */
export const albums: Album[] = [
  {
    id: 'stages',
    title: {
      en: 'Stages and teammates',
      fr: 'Scènes et coéquipiers',
      es: 'Escenarios y compañeros',
      ar: 'منصّاتٌ ورفاق',
    },
    captions: {
      'tangier-fitut': {
        en: 'Tangier, the international university theatre festival (FITUT)',
        fr: 'Tanger, festival international du théâtre universitaire (FITUT)',
        es: 'Tánger, festival internacional de teatro universitario (FITUT)',
        ar: 'طنجة، المهرجان الدولي للمسرح الجامعي',
      },
      'tangier-fitut-ensemble': {
        en: 'Tangier, the troupe at FITUT',
        fr: 'Tanger, la troupe au FITUT',
        es: 'Tánger, la compañía en el FITUT',
        ar: 'طنجة، الفرقة على خشبة المهرجان',
      },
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
    order: [
      'cordoba-guadalquivir',
      'salzburg-fortress',
      'seville-plaza-de-espana',
      'paris-seine-night',
      'vienna-karlskirche',
      'vienna-danube-canal',
      'zagreb-theatre',
      'paris-notre-dame',
      'cordoba-mezquita',
      'paris-eiffel',
      'museum-gallery',
      'tangier-rooftops',
      'seville-orange-trees',
    ],
    captions: {
      'cordoba-guadalquivir': {
        en: 'Córdoba, the Mezquita above the Guadalquivir at dusk',
        fr: 'Cordoue, la Mezquita au-dessus du Guadalquivir au crépuscule',
        es: 'Córdoba, la Mezquita sobre el Guadalquivir al atardecer',
        ar: 'قرطبة، المسجد الجامع فوق الوادي الكبير عند الغروب',
      },
      'salzburg-fortress': {
        en: 'Salzburg, the fortress under snow',
        fr: 'Salzbourg, la forteresse sous la neige',
        es: 'Salzburgo, la fortaleza bajo la nieve',
        ar: 'سالزبورغ، القلعة تحت الثلج',
      },
      'seville-plaza-de-espana': {
        en: 'Seville, Plaza de España',
        fr: 'Séville, la place d’Espagne',
        es: 'Sevilla, la Plaza de España',
        ar: 'إشبيلية، ساحة إسبانيا',
      },
      'paris-seine-night': {
        en: 'Paris, the Seine at night',
        fr: 'Paris, la Seine la nuit',
        es: 'París, el Sena de noche',
        ar: 'باريس، السين في الليل',
      },
      'vienna-karlskirche': {
        en: 'Vienna, the Karlskirche',
        fr: 'Vienne, la Karlskirche',
        es: 'Viena, la Karlskirche',
        ar: 'فيينا، كنيسة كارلسكيرشه',
      },
      'vienna-danube-canal': {
        en: 'Vienna, the Danube Canal at sunset',
        fr: 'Vienne, le canal du Danube au coucher du soleil',
        es: 'Viena, el canal del Danubio al atardecer',
        ar: 'فيينا، قناة الدانوب عند المغيب',
      },
      'museum-gallery': {
        en: 'Inside a museum gallery',
        fr: 'À l’intérieur d’une galerie de musée',
        es: 'Dentro de una galería de museo',
        ar: 'داخل رواقٍ من متحف',
      },
      'tangier-rooftops': {
        en: 'Tangier rooftops and the harbor',
        fr: 'Les toits de Tanger et le port',
        es: 'Los tejados de Tánger y el puerto',
        ar: 'أسطح طنجة وميناؤها',
      },
      'seville-orange-trees': {
        en: 'Seville, the cathedral above the orange trees',
        fr: 'Séville, la cathédrale au-dessus des orangers',
        es: 'Sevilla, la catedral sobre los naranjos',
        ar: 'إشبيلية، الكاتدرائية فوق أشجار البرتقال',
      },
      'zagreb-theatre': {
        en: 'Zagreb, the National Theatre on a rainy night',
        fr: 'Zagreb, le Théâtre national un soir de pluie',
        es: 'Zagreb, el Teatro Nacional en una noche de lluvia',
        ar: 'زغرب، المسرح الوطني في ليلةٍ ماطرة',
      },
      'paris-notre-dame': {
        en: 'Paris, the portal of Notre-Dame',
        fr: 'Paris, le portail de Notre-Dame',
        es: 'París, la portada de Notre-Dame',
        ar: 'باريس، بوّابة نوتردام',
      },
      'cordoba-mezquita': {
        en: 'Córdoba, the arches of the Mezquita',
        fr: 'Cordoue, les arcs de la Mezquita',
        es: 'Córdoba, los arcos de la Mezquita',
        ar: 'قرطبة، أقواس المسجد الجامع',
      },
      'paris-eiffel': {
        en: 'Paris, by the Eiffel Tower',
        fr: 'Paris, près de la tour Eiffel',
        es: 'París, junto a la torre Eiffel',
        ar: 'باريس، عند برج إيفل',
      },
    },
  },
  {
    id: 'coast',
    title: { en: 'By the sea', fr: 'Au bord de la mer', es: 'Junto al mar', ar: 'على كتف البحر' },
    order: [
      'fnideq-sunrise',
      'belyounech-leila',
      'tangier-merkala',
      'strait-rocks',
      'bay-at-low-tide',
    ],
    captions: {
      'fnideq-sunrise': {
        en: 'Fnideq, sunrise over the Mediterranean',
        fr: 'Fnideq, lever du soleil sur la Méditerranée',
        es: 'Castillejos, amanecer sobre el Mediterráneo',
        ar: 'الفنيدق، شروق الشمس على المتوسّط',
      },
      'belyounech-leila': {
        en: 'Belyounech, Leila Island on the Strait of Gibraltar',
        fr: 'Belyounech, l’îlot Leila sur le détroit de Gibraltar',
        es: 'Beliunes, el islote de Perejil en el estrecho de Gibraltar',
        ar: 'بليونش، جزيرة ليلى على مضيق جبل طارق',
      },
      'tangier-merkala': {
        en: 'Tangier, sunset at Merkala',
        fr: 'Tanger, coucher de soleil à Merkala',
        es: 'Tánger, atardecer en Merkala',
        ar: 'طنجة، الغروب في مرقالة',
      },
      'strait-rocks': {
        en: 'The Strait of Gibraltar from the rocks',
        fr: 'Le détroit de Gibraltar depuis les rochers',
        es: 'El estrecho de Gibraltar desde las rocas',
        ar: 'مضيق جبل طارق من بين الصخور',
      },
      'bay-at-low-tide': {
        en: 'A quiet bay at low tide',
        fr: 'Une baie tranquille à marée basse',
        es: 'Una bahía tranquila con la marea baja',
        ar: 'خليجٌ هادئ عند الجَزْر',
      },
    },
  },
  {
    id: 'mountains',
    title: { en: 'Up high', fr: 'Là-haut', es: 'Allá arriba', ar: 'في حضن الجبل' },
    order: [
      'above-the-clouds',
      'bni-salem-spring',
      'middle-atlas-cedars',
      'tetouan-from-above',
      'clouds-over-the-rif',
      'winter-ridge',
    ],
    captions: {
      'above-the-clouds': {
        en: 'Above the clouds, on a humanitarian caravan in the mountains',
        fr: 'Au-dessus des nuages, en caravane humanitaire dans les montagnes',
        es: 'Por encima de las nubes, en una caravana humanitaria en la montaña',
        ar: 'فوق الغيم، في قافلةٍ إنسانية بين الجبال',
      },
      'bni-salem-spring': {
        en: 'Beni Salem, near Tetouan, in spring',
        fr: 'Beni Salem, près de Tétouan, au printemps',
        es: 'Beni Salem, cerca de Tetuán, en primavera',
        ar: 'بني سالم قرب تطوان، في الربيع',
      },
      'middle-atlas-cedars': {
        en: 'Near Ifrane, snow on the cedars of the Middle Atlas',
        fr: 'Près d’Ifrane, la neige sur les cèdres du Moyen Atlas',
        es: 'Cerca de Ifrane, nieve sobre los cedros del Atlas Medio',
        ar: 'قرب إفران، الثلج على أرز الأطلس المتوسّط',
      },
      'tetouan-from-above': {
        en: 'Tetouan from the hills',
        fr: 'Tétouan depuis les collines',
        es: 'Tetuán desde las colinas',
        ar: 'تطوان من أعالي التلال',
      },
      'clouds-over-the-rif': {
        en: 'Clouds settling over the Rif Mountains',
        fr: 'Les nuages s’accrochent aux montagnes du Rif',
        es: 'Las nubes cubren las montañas del Rif',
        ar: 'غيومٌ تعانق جبال الريف',
      },
      'winter-ridge': {
        en: 'A snowy ridge in the Middle Atlas',
        fr: 'Une crête enneigée dans le Moyen Atlas',
        es: 'Una cresta nevada en el Atlas Medio',
        ar: 'قمةٌ ثلجية في الأطلس المتوسط',
      },
    },
  },
  {
    id: 'streets',
    title: {
      en: 'Faces of the street',
      fr: 'Visages de la rue',
      es: 'Rostros de la calle',
      ar: 'وجوه الأزقّة',
    },
    order: ['asilah-green-door', 'seville-patio', 'asilah-blue-alley', 'tangier-dusk'],
    captions: {
      'asilah-green-door': {
        en: 'Asilah, a green door in the medina',
        fr: 'Asilah, une porte verte dans la médina',
        es: 'Arcila, una puerta verde en la medina',
        ar: 'أصيلة، بابٌ أخضر في المدينة العتيقة',
      },
      'seville-patio': {
        en: 'Seville, a patio behind an iron gate',
        fr: 'Séville, un patio derrière une grille',
        es: 'Sevilla, un patio tras la cancela',
        ar: 'إشبيلية، فناءٌ خلف بوّابةٍ من حديد',
      },
      'asilah-blue-alley': {
        en: 'Asilah, blue and white alleys',
        fr: 'Asilah, ruelles bleues et blanches',
        es: 'Arcila, callejones azules y blancos',
        ar: 'أصيلة، أزقّةٌ بالأزرق والأبيض',
      },
      'tangier-dusk': {
        en: 'Tangier, the boulevard at dusk',
        fr: 'Tanger, le boulevard au crépuscule',
        es: 'Tánger, el bulevar al anochecer',
        ar: 'طنجة، الشارع عند الغسق',
      },
      'garden-gate': {
        en: 'A garden behind an ornate iron gate',
        fr: 'Un jardin derrière une grille ouvragée',
        es: 'Un jardín tras una verja de hierro ornamentada',
        ar: 'حديقةٌ خلف بوابةٍ حديدية مزخرفة',
      },
      'blue-medina-lane': {
        en: 'A blue-and-white lane in the medina',
        fr: 'Une ruelle bleue et blanche dans la médina',
        es: 'Un callejón azul y blanco en la medina',
        ar: 'زقاقٌ أزرق وأبيض في المدينة العتيقة',
      },
    },
  },
  {
    id: 'wildlife',
    title: { en: 'Wild neighbors', fr: 'Voisins sauvages', es: 'Vecinos salvajes', ar: 'جيرانٌ من البرية' },
    order: ['macaques-grooming', 'birds-in-flight', 'sparrow', 'peacock', 'geese'],
    captions: {
      'macaques-grooming': {
        en: 'Macaques grooming in the autumn leaves',
        fr: 'Des macaques se toilettent dans les feuilles d’automne',
        es: 'Macacos acicalándose entre hojas de otoño',
        ar: 'قردة المكاك تتنظّف بين أوراق الخريف',
      },
      'birds-in-flight': {
        en: 'Birds crossing a blue sky',
        fr: 'Des oiseaux traversent le ciel bleu',
        es: 'Aves cruzando el cielo azul',
        ar: 'طيورٌ تعبر سماءً زرقاء',
      },
      sparrow: {
        en: 'A sparrow at rest',
        fr: 'Un moineau au repos',
        es: 'Un gorrión en reposo',
        ar: 'عصفورٌ يستريح',
      },
      peacock: {
        en: 'A peacock in the garden',
        fr: 'Un paon dans le jardin',
        es: 'Un pavo real en el jardín',
        ar: 'طاووسٌ في الحديقة',
      },
      geese: {
        en: 'Geese in the evening light',
        fr: 'Des oies dans la lumière du soir',
        es: 'Gansos a la luz del atardecer',
        ar: 'إوزٌ في ضوء المساء',
      },
    },
  },
  {
    id: 'table',
    title: { en: 'At the table', fr: 'À table', es: 'A la mesa', ar: 'حول المائدة' },
    order: ['market-salad', 'seafood-pasta', 'fried-fish'],
    captions: {
      'market-salad': {
        en: 'A fresh salad at the market',
        fr: 'Une salade fraîche au marché',
        es: 'Una ensalada fresca en el mercado',
        ar: 'سلطةٌ طازجة في السوق',
      },
      'seafood-pasta': {
        en: 'Seafood pasta for a long dinner',
        fr: 'Des pâtes aux fruits de mer pour un long dîner',
        es: 'Pasta con marisco para una larga cena',
        ar: 'معكرونةٌ بالمأكولات البحرية لعشاءٍ طويل',
      },
      'fried-fish': {
        en: 'Fresh fish, simply fried',
        fr: 'Du poisson frais, simplement frit',
        es: 'Pescado fresco, simplemente frito',
        ar: 'سمكٌ طازج مقليّ ببساطة',
      },
    },
  },
  {
    id: 'friends',
    title: { en: 'Among friends', fr: 'Entre amis', es: 'Entre amigos', ar: 'لمّةُ الأصحاب' },
    captions: {
      'vienna-stephansdom': {
        en: 'Vienna, in front of St. Stephen’s Cathedral',
        fr: 'Vienne, devant la cathédrale Saint-Étienne',
        es: 'Viena, frente a la catedral de San Esteban',
        ar: 'فيينا، أمام كاتدرائية القدّيس اسطفان',
      },
      'dad_and_ceuta': {
        en: 'A view across the Strait of Gibraltar, near Ceuta',
        fr: 'Vue sur le détroit de Gibraltar, près de Ceuta',
        es: 'Vista del estrecho de Gibraltar, cerca de Ceuta',
        ar: 'منظرٌ عبر مضيق جبل طارق قرب سبتة',
      },
      'with_astronaut_daniel_tani': {
        en: 'With astronaut Daniel Tani',
        fr: 'Avec l’astronaute Daniel Tani',
        es: 'Con el astronauta Daniel Tani',
        ar: 'مع رائد الفضاء دانيال تاني',
      },
      'with_dogo': {
        en: 'A moment with Dogo by the Mediterranean',
        fr: 'Un moment avec Dogo au bord de la Méditerranée',
        es: 'Un momento con Dogo junto al Mediterráneo',
        ar: 'لحظةٌ مع دوغو على شاطئ البحر المتوسط',
      },
      'space-apps-team': {
        en: 'The Space Apps team together',
        fr: 'L’équipe Space Apps réunie',
        es: 'El equipo de Space Apps reunido',
        ar: 'فريق تطبيقات الفضاء مجتمعًا',
      },
      'team-lunch': {
        en: 'Lunch with the team after a long day',
        fr: 'Un déjeuner avec l’équipe après une longue journée',
        es: 'Almuerzo con el equipo después de un día largo',
        ar: 'غداءٌ مع الفريق بعد يومٍ طويل',
      },
      'artichoke-harvest': {
        en: 'A day in the fields with a friend',
        fr: 'Une journée aux champs avec un ami',
        es: 'Un día en el campo con un amigo',
        ar: 'يومٌ في الحقول مع صديق',
      },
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
];

/**
 * Early career, below the videos: press, prizes, talks and posts. The picture is
 * `public/early/<image>.webp`, 1200 × 750. Open each link first: an athlete has the same name.
 */
export type Early = {
  image: string;
  source: string;
  date: string;
  title: Text;
  text: Text;
  url: string;
};

export const early: Early[] = [
  {
    image: 'el-faro',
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
    image: 'space-apps-2019',
    source: 'NASA Space Apps',
    date: '2019',
    title: {
      en: 'Team UT and Infinity',
      fr: 'L’équipe UT et Infinity',
      es: 'El equipo UT e Infinity',
      ar: 'فريق UT ولعبة Infinity',
    },
    text: {
      en: 'First local prize in Morocco and a global nominee, with a web game that travels from the Big Bang to the birth of the Earth.',
      fr: 'Premier prix local au Maroc et nommé au niveau mondial, avec un jeu web qui voyage du Big Bang à la naissance de la Terre.',
      es: 'Primer premio local en Marruecos y nominado mundial, con un juego web que viaja del Big Bang al nacimiento de la Tierra.',
      ar: 'الجائزة المحلية الأولى في المغرب وترشيحٌ إلى العالمية، بلعبةٍ ترحل من الانفجار العظيم إلى مولد الأرض.',
    },
    url: 'https://2019.spaceappschallenge.org/challenges/living-our-world/1up-nasa-earth/teams/ut/project',
  },
  {
    image: 'oujda-bootcamp',
    source: 'Space Apps Oujda',
    date: '2021',
    title: {
      en: 'Speaking at the bootcamp',
      fr: 'Intervenant au bootcamp',
      es: 'Ponente en el bootcamp',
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
    image: 'space-apps-2021',
    source: 'LinkedIn',
    date: '2021',
    title: {
      en: 'First prize in Casablanca, then global finalist',
      fr: 'Premier prix à Casablanca, puis finaliste mondial',
      es: 'Primer premio en Casablanca y finalista mundial',
      ar: 'الجائزة الأولى في الدار البيضاء، ثم النهائيُّ العالميّ',
    },
    text: {
      en: 'NASA Space Apps, October 2021, with The Climate Hackers and their project Warmning.',
      fr: 'NASA Space Apps, octobre 2021, avec The Climate Hackers et leur projet Warmning.',
      es: 'NASA Space Apps, octubre de 2021, con The Climate Hackers y su proyecto Warmning.',
      ar: 'تحدّي ناسا، أكتوبر 2021، مع رفاق The Climate Hackers ومشروع Warmning.',
    },
    url: 'https://www.linkedin.com/in/usmhic/',
  },
];
