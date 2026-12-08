"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { useTheme } from "@/lib/theme";
import { galleryCopy } from "@/content/gallery";

const spySections = ["projects", "about", "gallery", "contact"] as const;

/** Tracks which home section is in view so the nav can highlight it. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of spySections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [enabled]);
  return active;
}

export function PortfolioNav() {
  const { language, content, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const fr = language === "fr";
  const onGallery = pathname?.startsWith("/gallery");
  const active = useActiveSection(!onGallery);
  const spy = (id: string) => (active === id ? "is-active" : undefined);
  const projectCount =
    content.projects.openSource.length + content.projects.proprietary.length;

  return (
    <header className="portfolio-nav">
      <Link className="wordmark" href="/" aria-label="Oussama Hichou — home">
        oh<span>.</span>
      </Link>
      <nav aria-label={fr ? "Navigation principale" : "Main navigation"}>
        <Link href="/#projects" className={spy("projects")}>
          {content.nav.work}
          <span>{String(projectCount).padStart(2, "0")}</span>
        </Link>
        <Link href="/#about" className={spy("about")}>
          {content.nav.about}
        </Link>
        <Link
          href="/gallery"
          aria-current={onGallery ? "page" : undefined}
          className={spy("gallery")}
        >
          {galleryCopy[language].navLabel}
        </Link>
        <Link href="/#contact" className={spy("contact")}>
          {content.nav.contact}
          <ArrowUpRight size={14} />
        </Link>
      </nav>
      <div className="nav-settings">
        <button onClick={toggleLanguage} aria-label={content.nav.switchToLanguage}>
          {fr ? "EN" : "FR"}
        </button>
        <button
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? content.nav.switchToLight : content.nav.switchToDark
          }
          suppressHydrationWarning
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}

export function PortfolioFooter() {
  const { language } = useLanguage();
  const fr = language === "fr";
  return (
    <footer className="portfolio-footer">
      <Link className="wordmark" href="/">
        oh<span>.</span>
      </Link>
      <span>© {new Date().getFullYear()} Oussama Hichou</span>
      <a href="#top">
        {fr ? "Tout en haut" : "Back to top"}
        <ArrowUpRight size={15} />
      </a>
    </footer>
  );
}

export function SkipLink() {
  const { language } = useLanguage();
  return (
    <a className="skip-link" href="#main">
      {language === "fr" ? "Aller au contenu" : "Skip to content"}
    </a>
  );
}
