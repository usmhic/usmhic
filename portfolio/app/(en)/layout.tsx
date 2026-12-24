import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Document } from "@/components/portfolio/Document";
import { primarySiteUrl } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(primarySiteUrl) };

export default function Layout({ children }: { children: ReactNode }) {
  return <Document language="en">{children}</Document>;
}
