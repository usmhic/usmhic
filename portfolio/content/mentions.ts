import type { Text } from './site';

/**
 * Public pages that name Oussama, then Oussama's own articles, as short links on the home page.
 * Open the link first and check that it is about the right person: an athlete has the same name.
 */
export const mentions: { title: Text; source: string; date: string; url: string }[] = [
  {
    title: {
      en: 'A boy who wants to touch the stars',
      fr: 'Un garçon qui veut toucher les étoiles',
      es: 'Un chico que quiere tocar las estrellas',
      ar: 'فتى يريد أن يلمس النجوم',
    },
    source: 'El Faro de Ceuta',
    date: '2018',
    url: 'https://elfarodeceuta.es/marruecos/oussama-el-hichou-un-chico-de-castillejo-que-quiere-tocar-las-estrellas/',
  },
  {
    title: {
      en: 'Team UT and Infinity',
      fr: 'L’équipe UT et Infinity',
      es: 'El equipo UT e Infinity',
      ar: 'فريق UT ولعبة Infinity',
    },
    source: 'NASA Space Apps',
    date: '2019',
    url: 'https://2019.spaceappschallenge.org/challenges/living-our-world/1up-nasa-earth/teams/ut/project',
  },
  {
    title: {
      en: 'Speaking at the bootcamp',
      fr: 'Intervenant au bootcamp',
      es: 'Ponente en el bootcamp',
      ar: 'على منصّةٍ في وجدة',
    },
    source: 'Space Apps Oujda',
    date: '2021',
    url: 'https://2021.spaceappschallenge.org/locations/oujda/event/',
  },
  {
    title: {
      en: 'The End of Software Development!?',
      fr: 'The End of Software Development!?',
      es: 'The End of Software Development!?',
      ar: 'The End of Software Development!?',
    },
    source: 'Medium',
    date: '2026',
    url: 'https://medium.com/@usmhic/the-end-of-software-development-b295a097e201',
  },
  {
    title: {
      en: 'Skadoosh: A Modern Software Development Lab',
      fr: 'Skadoosh: A Modern Software Development Lab',
      es: 'Skadoosh: A Modern Software Development Lab',
      ar: 'Skadoosh: A Modern Software Development Lab',
    },
    source: 'Medium',
    date: '2026',
    url: 'https://medium.com/@usmhic/skadoosh-a-modern-software-development-lab-e7bc4680df8b',
  },
  {
    title: {
      en: 'Deploying and managing your websites has never been easier!',
      fr: 'Deploying and managing your websites has never been easier!',
      es: 'Deploying and managing your websites has never been easier!',
      ar: 'Deploying and managing your websites has never been easier!',
    },
    source: 'Medium',
    date: '2022',
    url: 'https://medium.com/@usmhic/deploying-and-managing-your-websites-has-never-been-easier-e201ddb12869',
  },
];
