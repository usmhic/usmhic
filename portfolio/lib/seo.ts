import type { Metadata } from 'next';
import { languages, person, siteContent, socials, type Language } from '@/content/site';
import { openSource } from '@/content/projects';
import { videos } from '@/content/gallery';
import { mentions } from '@/content/mentions';
import { absoluteUrl, localPath } from './site';

export type PageName = 'home' | 'gallery' | 'card';
export const pagePath: Record<PageName, string> = { home: '/', gallery: '/gallery/', card: '/card/' };

const locale: Record<Language, string> = { en: 'en_US', fr: 'fr_FR', es: 'es_ES', ar: 'ar_MA' };

export function pageMetadata(language: Language, page: PageName): Metadata {
  const { title, description } = siteContent[language].seo[page];
  const url = absoluteUrl(localPath(language, pagePath[page]));
  const image = { url: absoluteUrl(`/og/${page}.jpg`), width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    applicationName: 'oussama.hichou.me',
    authors: [{ name: person.name, url: absoluteUrl('/') }],
    creator: person.name,
    icons: { icon: '/icon.png', apple: '/icon.png' },
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          languages.map((l) => [l.code, absoluteUrl(localPath(l.code, pagePath[page]))]),
        ),
        'x-default': absoluteUrl(pagePath[page]),
      },
    },
    openGraph: {
      type: page === 'home' ? 'website' : 'profile',
      url,
      siteName: person.name,
      title,
      description,
      locale: locale[language],
      alternateLocale: languages.filter((l) => l.code !== language).map((l) => locale[l.code]),
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    robots: {
      index: true,
      follow: true,
      googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
  };
}

/** Structured data for search engines. Public facts only: no address, city or phone, ever. */
export function structuredData(language: Language, page: PageName) {
  const c = siteContent[language];
  const url = absoluteUrl(localPath(language, pagePath[page]));
  const id = absoluteUrl('/#person');
  const common = { url, name: c.seo[page].title, description: c.seo[page].description, inLanguage: language };
  const person_ = {
    '@type': 'Person',
    '@id': id,
    name: person.name,
    alternateName: person.handle,
    url: absoluteUrl('/'),
    image: absoluteUrl('/oussama.webp'),
    jobTitle: c.card.role,
    description: c.seo.home.description,
    knowsAbout: person.topics,
    subjectOf: mentions.map((m) => ({ '@type': 'WebPage', name: m.title[language], url: m.url })),
    sameAs: socials.flatMap((s) => (s.url ? [s.url] : [])),
  };
  const main =
    page === 'home'
      ? {
          '@type': 'ProfilePage',
          ...common,
          mainEntity: { '@id': id },
          hasPart: openSource.map((p) => ({
            '@type': 'SoftwareSourceCode',
            name: p.name,
            description: p.text[language],
            url: p.links[0].url,
            codeRepository: p.links.find((l) => l.label === 'source')?.url,
            author: { '@id': id },
          })),
        }
      : page === 'gallery'
        ? {
            '@type': 'CollectionPage',
            ...common,
            about: { '@id': id },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: videos.map((video, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: video.title,
                url: `https://www.youtube.com/watch?v=${video.id}`,
              })),
            },
          }
        : { '@type': 'ProfilePage', ...common, mainEntity: { '@id': id } };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person_,
      main,
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: absoluteUrl('/'),
        name: person.name,
        alternateName: 'oussama.hichou.me',
        inLanguage: languages.map((l) => l.code),
        publisher: { '@id': id },
      },
      ...(page === 'home'
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: person.name, item: absoluteUrl(localPath(language)) },
                { '@type': 'ListItem', position: 2, name: common.name, item: url },
              ],
            },
          ]),
    ],
  };
}
