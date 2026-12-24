import { Card } from "@/components/portfolio/Card";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "card");

export default function Page() {
  return (
    <>
      <JsonLd language="en" page="card" />
      <Card />
    </>
  );
}
