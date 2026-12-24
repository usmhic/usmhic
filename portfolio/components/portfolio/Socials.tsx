import { Github, Instagram, Linkedin, NotebookPen, Youtube, type LucideIcon } from "lucide-react";
import { socials } from "@/content/site";

function XLogo({ size = 24 }: { size?: number | string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
    </svg>
  );
}

const icons: Record<string, LucideIcon | typeof XLogo> = {
  youtube: Youtube,
  instagram: Instagram,
  x: XLogo,
  linkedin: Linkedin,
  github: Github,
  medium: NotebookPen,
};

/** Every account that has an address in `content/site.ts`, or only the ones named. */
export function Socials({ only }: { only?: string[] }) {
  return socials
    .filter((s) => s.url && (!only || only.includes(s.id)))
    .map(({ id, name, url }) => {
      const Icon = icons[id];
      return (
        <a key={id} href={url!} target="_blank" rel="me noreferrer">
          <Icon size={18} aria-hidden="true" />
          {name}
        </a>
      );
    });
}
