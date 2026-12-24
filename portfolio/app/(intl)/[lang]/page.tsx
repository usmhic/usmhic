import { Home } from "@/components/portfolio/Home";
import { JsonLd } from "@/components/portfolio/JsonLd";
import type { Language } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Language, "home");
}

export default async function Page({ params }: Props) {
  const language = (await params).lang as Language;
  return (
    <>
      <JsonLd language={language} page="home" />
      <Home />
    </>
  );
}
