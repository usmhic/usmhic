import type { Language } from "@/content/site";
import { structuredData, type PageName } from "@/lib/seo";

export function JsonLd({ language, page }: { language: Language; page: PageName }) {
  const json = JSON.stringify(structuredData(language, page)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
