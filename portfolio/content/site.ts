import { ar } from './text/ar';
import { en } from './text/en';
import { es } from './text/es';
import { fr } from './text/fr';

/** English is at /, the others under their code. Arabic is written in a literary voice. */
export const languages = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
] as const;

export type Language = (typeof languages)[number]['code'];

/** One text per interface language. */
export type Text = Record<Language, string>;

export type SiteContent = typeof en;
export const siteContent: Record<Language, SiteContent> = { en, fr, es, ar };

/** Public facts, used by the structured data. The email is sealed in `lib/contact.ts`. */
export const person = {
  name: 'Oussama Hichou',
  handle: 'usmhic',
  topics: [
    'Software engineering',
    'Open source',
    'Cloud infrastructure',
    'Developer tools',
    'Machine learning',
    'Biomedical signal processing',
    'Electrocardiography',
  ],
};

/** An account without an address yet is not shown. Fill it in and it appears everywhere. */
export const socials: { id: string; name: string; url: string | null }[] = [
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@OussamaHichou' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/usmhic/' },
  { id: 'x', name: 'X', url: 'https://x.com/usmhic' },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/usmhic/' },
  { id: 'github', name: 'GitHub', url: 'https://github.com/usmhic' },
  { id: 'medium', name: 'Medium', url: 'https://medium.com/@usmhic' },
];
