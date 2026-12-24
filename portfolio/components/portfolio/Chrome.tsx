"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, BriefcaseBusiness, IdCard, Languages, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { useTheme } from "@/lib/theme";
import { localPath } from "@/lib/site";
import { languages } from "@/content/site";
import { HoldButton } from "./Hold";

/** The sections of the home page, in order. */
const sections = [
  ["open-source", "openSource"],
  ["research", "research"],
  ["career", "career"],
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

/** The page's address without its language, such as `/gallery/`. */
function usePage() {
  const path = usePathname() ?? "/";
  const page = path.replace(/^\/(fr|es|ar)(?=\/|$)/, "").replace(/\/?$/, "/");
  return page.startsWith("/") ? page : `/${page}`;
}

/** The same page in the other languages. */
function LanguageLinks() {
  const { language } = useLanguage();
  const page = usePage();
  return languages.map(({ code, name, dir }) => (
    <Link
      key={code}
      href={localPath(code, page)}
      prefetch={false}
      lang={code}
      dir={dir}
      hrefLang={code}
      aria-current={code === language ? "true" : undefined}
    >
      {name}
    </Link>
  ));
}

function LanguagePicker() {
  const { content } = useLanguage();
  const picker = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      const el = picker.current;
      if (!el?.open) return;
      if (event instanceof KeyboardEvent) {
        if (event.key !== "Escape") return;
        el.querySelector("summary")?.focus();
      } else if (el.contains(event.target as Node)) return;
      el.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <details className="language-picker" ref={picker}>
      <summary aria-label={content.nav.language}>
        <Languages size={18} />
      </summary>
      <div>
        <LanguageLinks />
      </div>
    </details>
  );
}

/** The way to the other side, and back. */
function GalleryButton({ onGallery }: { onGallery: boolean }) {
  const { content, to } = useLanguage();
  const router = useRouter();
  const target = to(onGallery ? "/" : "/gallery/");
  useEffect(() => router.prefetch(target), [router, target]);
  const text = onGallery ? content.gallery.backHome : content.nav.gallery;
  const Icon = onGallery ? BriefcaseBusiness : Sparkles;
  return (
    <HoldButton className="gallery-button" label={text} onHold={() => router.push(target)} flood>
      <Icon size={18} aria-hidden="true" />
      <span className="gallery-label">{text}</span>
    </HoldButton>
  );
}

function Nav() {
  const { content, to } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const page = usePage();
  const active = useActiveSection(page === "/");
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
      <Link className="wordmark" href={to("/")} onClick={() => setOpen(false)}>
        Oussama Hichou
      </Link>
      <nav id="site-menu" aria-label={nav.label} onClick={() => setOpen(false)}>
        {sections.map(([id, key]) => (
          <Link key={id} href={to(`/#${id}`)} className={active === id ? "is-active" : undefined}>
            {nav[key]}
          </Link>
        ))}
        <Link href={to("/#contact")}>{nav.contact}</Link>
        <div className="menu-languages">
          <LanguageLinks />
        </div>
      </nav>
      <div className="nav-settings">
        <LanguagePicker />
        <button
          onClick={toggleTheme}
          aria-label={theme === "dark" ? nav.switchToLight : nav.switchToDark}
          suppressHydrationWarning
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Link
          className="card-button"
          href={to("/card/")}
          aria-label={nav.card}
          title={nav.card}
          aria-current={page === "/card/" ? "page" : undefined}
        >
          <IdCard size={20} />
        </Link>
        <GalleryButton onGallery={page === "/gallery/"} />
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
  footer = true,
}: {
  children: ReactNode;
  className?: string;
  /** Dialogs and other parts that do not belong in `main`. */
  outside?: ReactNode;
  /** Leave out the footer on a page that fits the screen. */
  footer?: boolean;
}) {
  const { content, to } = useLanguage();
  return (
    <div className={`portfolio ${className}`} id="top">
      <a className="skip-link" href="#main">
        {content.nav.skip}
      </a>
      <Nav />
      <main id="main">{children}</main>
      {footer && (
        <footer className="portfolio-footer">
          <p className="motto">
            {content.motto.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </p>
          <div>
            <span>© {new Date().getFullYear()} Oussama Hichou</span>
            <Link href={to("/gallery/")}>{content.nav.gallery}</Link>
            <Link href={to("/card/")}>{content.nav.card}</Link>
            <a href="#top">
              {content.nav.top}
              <ArrowUp size={16} />
            </a>
          </div>
        </footer>
      )}
      {outside}
    </div>
  );
}
