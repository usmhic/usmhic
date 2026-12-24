import type { Text } from './site';

/**
 * The projects on the home page, in the order of the profile README
 * (`README.md` at the repository root). Keep the two in step.
 *
 * Pictures are real screenshots in `public/projects/`: `<image>.webp` is the
 * desktop view and `<image>-phone.webp` the phone view when `phone` is set.
 * The portfolio README says where each one comes from.
 */

export type ProjectLink = { label: 'site' | 'docs' | 'source'; url: string };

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
  status?: 'building';
  links: ProjectLink[];
};

export const linkLabels: Record<ProjectLink['label'], Text> = {
  site: { en: 'Website', fr: 'Site web', es: 'Sitio web', ar: 'الموقع' },
  docs: { en: 'Docs', fr: 'Documentation', es: 'Documentación', ar: 'التوثيق' },
  source: { en: 'Source', fr: 'Code source', es: 'Código fuente', ar: 'الشيفرة' },
};

export const openSource: Project[] = [
  {
    id: 'apikee',
    name: 'Apikee',
    text: {
      en: 'API key management and developer SDKs. Issue signed, scoped keys and check them in your own service, with no network call.',
      fr: 'Gestion de clés API et SDK pour développeurs. Émettez des clés signées et limitées, puis vérifiez-les dans votre service, sans appel réseau.',
      es: 'Gestión de claves de API y SDK para desarrolladores. Emite claves firmadas y con permisos, y compruébalas en tu servicio, sin llamadas de red.',
      ar: 'مفاتيح الواجهات في يدٍ أمينة: أصدر مفتاحًا موقّعًا محدود الصلاحية، وتحقّق منه داخل خدمتك، دون أن تطرق باب الشبكة.',
    },
    image: 'apikee',
    alt: {
      en: 'the Apikee documentation home page',
      fr: 'l’accueil de la documentation d’Apikee',
      es: 'la portada de la documentación de Apikee',
      ar: 'الصفحة الأولى من توثيق Apikee',
    },
    phone: true,
    color: '#cfe5ff',
    ink: 'dark',
    tools: ['TypeScript', 'Python', 'Java', '.NET'],
    license: 'MIT',
    links: [
      { label: 'site', url: 'https://apikee-dev.github.io/docs/' },
      { label: 'docs', url: 'https://apikee-dev.github.io/docs/overview/' },
      { label: 'source', url: 'https://github.com/apikee-dev' },
    ],
  },
  {
    id: 'localm',
    name: 'LocalM',
    text: {
      en: 'A secure gateway for local LLM runtimes. One OpenAI-compatible API and one kind of key in front of Ollama, vLLM, llama.cpp and others.',
      fr: 'Une passerelle sécurisée pour les LLM locaux. Une API compatible OpenAI et un seul type de clé devant Ollama, vLLM, llama.cpp et d’autres.',
      es: 'Una pasarela segura para los LLM locales. Una API compatible con OpenAI y un solo tipo de clave delante de Ollama, vLLM, llama.cpp y otros.',
      ar: 'حارسٌ على باب نماذجك المحلية: واجهة واحدة متوافقة مع OpenAI، ومفتاح من نوع واحد، أمام Ollama وvLLM وllama.cpp وغيرها.',
    },
    image: 'localm',
    alt: {
      en: 'a diagram of model servers connected to one API through LocalM',
      fr: 'un schéma de serveurs de modèles reliés à une seule API par LocalM',
      es: 'un esquema de servidores de modelos unidos a una sola API por LocalM',
      ar: 'رسم لخوادم نماذج يجمعها LocalM في واجهة واحدة',
    },
    figure: true,
    color: '#1c665e',
    ink: 'light',
    tools: ['Go', 'Docker'],
    license: 'MIT',
    links: [
      { label: 'site', url: 'https://usmhic.github.io/localm/' },
      { label: 'docs', url: 'https://usmhic.github.io/localm/docs/' },
      { label: 'source', url: 'https://github.com/usmhic/localm' },
    ],
  },
  {
    id: 'skadoosh',
    name: 'Skadoosh',
    text: {
      en: 'Six small games that quietly teach how AI thinks. Play one in the browser, then see the real idea behind what you just did.',
      fr: 'Six petits jeux qui montrent, l’air de rien, comment pense une IA. Jouez dans le navigateur, puis découvrez l’idée derrière ce que vous venez de faire.',
      es: 'Seis juegos pequeños que enseñan, sin que se note, cómo piensa una IA. Juega en el navegador y descubre la idea que había detrás.',
      ar: 'ست ألعاب صغيرة تهمس لك كيف تفكّر الآلة. العب في المتصفح، ثم انظر إلى الفكرة التي كنت تلعب بها.',
    },
    image: 'skadoosh',
    alt: {
      en: 'the Skadoosh games gallery',
      fr: 'la galerie de jeux de Skadoosh',
      es: 'la galería de juegos de Skadoosh',
      ar: 'معرض ألعاب Skadoosh',
    },
    phone: true,
    color: '#4522b8',
    ink: 'light',
    tools: ['TypeScript', 'React', 'Vite', 'PostgreSQL'],
    license: 'MIT',
    links: [
      { label: 'site', url: 'https://usmhic.github.io/skadoosh/' },
      { label: 'source', url: 'https://github.com/usmhic/skadoosh' },
    ],
  },
  {
    id: 'freesolo',
    name: 'FreeSolo',
    text: {
      en: 'Solo-travel discovery and community. It turns a city into a walk of short history missions, and helps you find company when you want it.',
      fr: 'Découverte et communauté pour voyager en solo. Une ville devient une promenade de missions d’histoire, et vous trouvez de la compagnie quand vous en avez envie.',
      es: 'Descubrimiento y comunidad para viajar en solitario. Una ciudad se convierte en un paseo de misiones de historia, y encuentras compañía cuando te apetece.',
      ar: 'للمسافر وحده: تصير المدينة نزهةً من مهمات التاريخ، وتجد الرفقة متى اشتقت إليها.',
    },
    image: 'freesolo',
    alt: {
      en: 'choosing a city to play in FreeSolo',
      fr: 'le choix d’une ville à jouer dans FreeSolo',
      es: 'la elección de una ciudad en FreeSolo',
      ar: 'اختيار مدينة للعب في FreeSolo',
    },
    phone: true,
    color: '#ff7a2f',
    ink: 'dark',
    tools: ['Java', 'Spring', 'Next.js', 'React', 'PostgreSQL'],
    license: 'MIT',
    status: 'building',
    links: [
      { label: 'site', url: 'https://usmhic.github.io/freesolo/' },
      { label: 'source', url: 'https://github.com/usmhic/freesolo' },
    ],
  },
  {
    id: 'moulballon',
    name: 'Moul Ballon',
    text: {
      en: 'Find pickup football games, book pitches, and play with your crew, across twelve Moroccan cities.',
      fr: 'Trouvez un match de foot, réservez un terrain et jouez avec votre équipe, dans douze villes marocaines.',
      es: 'Encuentra partidos de fútbol, reserva campos y juega con tu gente, en doce ciudades marroquíes.',
      ar: 'ملعبٌ ينتظر ولاعبٌ ناقص: جِد مباراة، واحجز ملعبًا، والعب مع رفاقك في اثنتي عشرة مدينة مغربية.',
    },
    image: 'moulballon',
    alt: {
      en: 'the list of open games in Moul Ballon',
      fr: 'la liste des matchs ouverts dans Moul Ballon',
      es: 'la lista de partidos abiertos en Moul Ballon',
      ar: 'قائمة المباريات المفتوحة في مول البالون',
    },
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
      es: 'Un marketplace para encontrar, reservar y pagar a profesionales cercanos, del fontanero al pintor, con el pago retenido hasta que el trabajo está hecho.',
      ar: 'سوقٌ لأهل الصنعة، من السبّاك إلى الصبّاغ: تجد المعلّم وتحجزه، ويبقى أجره محفوظًا حتى يتمّ العمل.',
    },
    image: 'maalem',
    alt: {
      en: 'searching for a professional in Maalem',
      fr: 'la recherche d’un professionnel dans Maalem',
      es: 'la búsqueda de un profesional en Maalem',
      ar: 'البحث عن حِرفي في معلم',
    },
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
      es: 'Un marketplace que ayuda a las cooperativas marroquíes a contar su historia y vender lo que hacen.',
      ar: 'سوقٌ تحكي فيه التعاونيات المغربية حكاياتها، وتبيع ما نسجته أيديها.',
    },
    image: 'lbeldi',
    alt: {
      en: 'the Lbeldi shop',
      fr: 'la boutique Lbeldi',
      es: 'la tienda Lbeldi',
      ar: 'متجر لبلدي',
    },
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

/** Research repositories: a plain list, the scope is described in `site.ts`. */
export const research: { name: string; text: Text; url: string }[] = [
  {
    name: 'ECG-KAN',
    text: {
      en: 'Biometrics: confirming a person from one heartbeat',
      fr: 'Biométrie : confirmer une personne à partir d’un battement',
      es: 'Biometría: confirmar a una persona a partir de un latido',
      ar: 'القياسات الحيوية: نبضة واحدة تكفي ليُعرف صاحبها',
    },
    url: 'https://github.com/usmhic/ecg-kan',
  },
  {
    name: 'ECG Classification',
    text: {
      en: 'Telling normal heartbeats from abnormal ones',
      fr: 'Distinguer les battements normaux des anormaux',
      es: 'Distinguir los latidos normales de los anormales',
      ar: 'تمييز النبض السليم من النبض العليل',
    },
    url: 'https://github.com/usmhic/ecg-classification',
  },
  {
    name: 'ECG-Thyroid',
    text: {
      en: 'Signs of thyroid disease in the ECG',
      fr: 'Signes de maladie de la thyroïde dans l’ECG',
      es: 'Señales de enfermedad tiroidea en el ECG',
      ar: 'آثار مرض الغدة الدرقية في تخطيط القلب',
    },
    url: 'https://github.com/usmhic/ecg-thyroid',
  },
];

/** Companies Oussama works or has worked for. Client projects belong on osas.cloud, not here. */
export const companies: { name: string; url: string; text: Text }[] = [
  {
    name: 'Maersk',
    url: 'https://www.maersk.com',
    text: {
      en: 'Shipping and logistics',
      fr: 'Transport maritime et logistique',
      es: 'Transporte marítimo y logística',
      ar: 'حيث تسافر البضائع بحرًا وبرًا',
    },
  },
  {
    name: 'APM Terminals',
    url: 'https://www.apmterminals.com',
    text: {
      en: 'Software engineering for container ports',
      fr: 'Ingénierie logicielle pour les ports à conteneurs',
      es: 'Ingeniería de software para puertos de contenedores',
      ar: 'برمجياتٌ لموانئ الحاويات',
    },
  },
  {
    name: 'Taliware',
    url: 'https://taliware.com',
    text: {
      en: 'Software engineer and solutions architect, lead developer of the Cordoba blockchain',
      fr: 'Ingénieur logiciel et architecte de solutions, développeur principal de la blockchain Cordoba',
      es: 'Ingeniero de software y arquitecto de soluciones, desarrollador principal de la blockchain Cordoba',
      ar: 'مهندس برمجيات ومعماريّ حلول، والمطوّر الرئيسي لسلسلة كتل Cordoba',
    },
  },
  {
    name: 'Kubeuron',
    url: 'https://kubeuron.com',
    text: {
      en: 'Reputation management for local businesses',
      fr: 'Gestion de réputation pour les commerces de proximité',
      es: 'Gestión de reputación para negocios locales',
      ar: 'سمعةٌ تُصان للمحلات القريبة منك',
    },
  },
  {
    name: 'Osas Cloud',
    url: 'https://osas.cloud',
    text: {
      en: 'My company: APIs, web and mobile products for businesses',
      fr: 'Mon entreprise : API, web et mobile pour les entreprises',
      es: 'Mi empresa: API, web y móvil para negocios',
      ar: 'شركتي: واجهات وتطبيقات ويب وهاتف للشركات',
    },
  },
];

export const allPullRequests =
  'https://github.com/search?q=author%3Ausmhic+is%3Apr+is%3Amerged+is%3Apublic&type=pullrequests';
