import type { Text } from './site';

/**
 * Public pages that name Oussama, then Oussama's own articles, as short links on the home page.
 * Open the link first and check that it is about the right person: an athlete has the same name.
 */
export const mentions: { title: Text; source: string; date: string; url: string }[] = [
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
