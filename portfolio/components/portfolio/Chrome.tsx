"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { useTheme } from "@/lib/theme";
import { mona } from "@/lib/font";
import { galleryCopy } from "@/content/gallery";

/** The sections of the profile README, in its order. */
const sections = [
  ["open-source", "openSource"],
  ["research", "research"],
  ["tools", "tools"],
  ["contributions", "contributions"],
  ["work", "ventures"],
  ["proprietary", "proprietary"],
] as const;

/** The id of the section in the middle of the screen. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((id) => (id === entry.target.id ? null : id));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const [id] of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [enabled]);
  return active;
}

function Nav() {
  const { language, content, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const onGallery = usePathname()?.startsWith("/gallery") ?? false;
  const active = useActiveSection(!onGallery);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const { nav } = content;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    // Past this width the links are always visible.
    const wide = window.matchMedia("(min-width: 1100px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="portfolio-nav" data-open={open || undefined}>
      <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
        Oussama Hichou
      </Link>
      <nav id="site-menu" aria-label={nav.label} onClick={() => setOpen(false)}>
        {sections.map(([id, key]) => (
          <Link key={id} href={`/#${id}`} className={active === id ? "is-active" : undefined}>
            {nav[key]}
          </Link>
        ))}
        <Link href="/gallery" aria-current={onGallery ? "page" : undefined}>
          {galleryCopy[language].navLabel}
        </Link>
        <Link href="/#contact">{nav.contact}</Link>
      </nav>
      <div className="nav-settings">
        <button
          onClick={toggleLanguage}
          aria-label={nav.switchToLanguage}
          lang={language === "fr" ? "en" : "fr"}
        >
          {language === "fr" ? "EN" : "FR"}
        </button>
        <button
          onClick={toggleTheme}
          aria-label={theme === "dark" ? nav.switchToLight : nav.switchToDark}
          suppressHydrationWarning
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          ref={button}
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? nav.close : nav.menu}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

/** Header, main and footer around every portfolio page. */
export function Shell({
  children,
  className = "",
  outside,
}: {
  children: ReactNode;
  className?: string;
  /** Dialogs and other parts that do not belong in `main`. */
  outside?: ReactNode;
}) {
  const { content } = useLanguage();
  return (
    <div className={`portfolio ${mona.variable} ${className}`} id="top">
      <a className="skip-link" href="#main">
        {content.nav.skip}
      </a>
      <Nav />
      <main id="main">{children}</main>
      <footer className="portfolio-footer">
        <p className="motto">
          {content.motto.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </p>
        <div>
          <span>© {new Date().getFullYear()} Oussama Hichou</span>
          <a href="#top">
            {content.nav.top}
            <ArrowUp size={16} />
          </a>
        </div>
      </footer>
      {outside}
    </div>
  );
}
