import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Document } from "@/components/portfolio/Document";
import { languages, type Language } from "@/content/site";
import { primarySiteUrl } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(primarySiteUrl) };
export const dynamicParams = false;

export const generateStaticParams = () =>
  languages.filter((l) => l.code !== "en").map((l) => ({ lang: l.code }));

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <Document language={lang as Language}>{children}</Document>;
}
