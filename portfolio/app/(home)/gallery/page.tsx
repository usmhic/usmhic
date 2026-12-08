import type { Metadata } from "next";
import { Gallery } from "@/components/portfolio/Gallery";
import "../portfolio.css";
import "../gallery.css";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A travel journal, a camera roll and a few stories kept for people who ask: places, light and little moments from Oussama Hichou.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return <Gallery />;
}
