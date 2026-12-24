import { Gallery } from "@/components/portfolio/Gallery";
import { JsonLd } from "@/components/portfolio/JsonLd";
import type { Language } from "@/content/site";
import { readAlbums, readMore } from "@/lib/albums";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Language, "gallery");
}

export default async function Page({ params }: Props) {
  const language = (await params).lang as Language;
  return (
    <>
      <JsonLd language={language} page="gallery" />
      <Gallery albums={readAlbums()} more={readMore()} />
    </>
  );
}
