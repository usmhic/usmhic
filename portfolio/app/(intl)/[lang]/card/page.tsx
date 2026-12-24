import { Card } from "@/components/portfolio/Card";
import { JsonLd } from "@/components/portfolio/JsonLd";
import type { Language } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Language, "card");
}

export default async function Page({ params }: Props) {
  const language = (await params).lang as Language;
  return (
    <>
      <JsonLd language={language} page="card" />
      <Card />
    </>
  );
}
