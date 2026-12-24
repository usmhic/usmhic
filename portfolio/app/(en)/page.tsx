import { Home } from "@/components/portfolio/Home";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return (
    <>
      <JsonLd language="en" page="home" />
      <Home />
    </>
  );
}
