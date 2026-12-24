import { Gallery } from "@/components/portfolio/Gallery";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { readAlbums, readMore } from "@/lib/albums";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "gallery");

export default function Page() {
  return (
    <>
      <JsonLd language="en" page="gallery" />
      <Gallery albums={readAlbums()} more={readMore()} />
    </>
  );
}
