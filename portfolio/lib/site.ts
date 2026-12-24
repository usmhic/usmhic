import type { Language } from '@/content/site';

export const primarySiteUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://oussama.hichou.me';

/** The address of a page in a language. English has no prefix. */
export const localPath = (language: Language, path = '/') =>
  language === 'en' ? path : `/${language}${path}`;

export const absoluteUrl = (path: string) => new URL(path, primarySiteUrl).toString();
