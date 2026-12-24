import type { MetadataRoute } from 'next';
import { languages } from '@/content/site';
import { pagePath, type PageName } from '@/lib/seo';
import { absoluteUrl, localPath } from '@/lib/site';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

const priority: Record<PageName, number> = { home: 1, gallery: 0.8, card: 0.6 };

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = (Object.keys(pagePath) as PageName[]).flatMap((page) => {
    const address = Object.fromEntries(
      languages.map((l) => [l.code, absoluteUrl(localPath(l.code, pagePath[page]))]),
    );
    return languages.map((l) => ({
      url: address[l.code],
      priority: priority[page],
      alternates: { languages: { ...address, 'x-default': address.en } },
    }));
  });
  const docs = source
    .getPages()
    .map((page) => ({ url: absoluteUrl(`${page.url}/`), priority: 0.3 }));
  return [...pages, ...docs];
}
