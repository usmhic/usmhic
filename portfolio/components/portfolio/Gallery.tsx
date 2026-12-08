"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Lock, X } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { usePreference } from "@/lib/preference";
import {
  galleryCategories,
  galleryCopy,
  galleryItems,
  journey,
  type GalleryCategory,
  type GalleryCopy,
  type GalleryItem,
} from "@/content/gallery";
import { Artwork } from "./Artwork";
import { PortfolioFooter, PortfolioNav, SkipLink } from "./Chrome";

const accessHash = (process.env.NEXT_PUBLIC_GALLERY_ACCESS_HASH ?? "").trim().toLowerCase();
const contactEmail = "me@osas.cloud";
const pad = (n: number) => String(n).padStart(2, "0");

type Filter = "all" | GalleryCategory;

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function Gallery() {
  const { language } = useLanguage();
  const copy = galleryCopy[language];
  const [access, toggleAccess] = usePreference<"locked" | "open">(
    "osas-gallery-access",
    "locked",
    "open",
  );
  const unlocked = access === "open";
  const isLocked = (item: GalleryItem) => Boolean(item.locked) && !unlocked;

  const [filter, setFilter] = useState<Filter>("all");
  const [requestFor, setRequestFor] = useState<string | null>(null);
  const [viewing, setViewing] = useState<number | null>(null);

  const items = galleryItems.filter((item) => filter === "all" || item.category === filter);
  const viewable = items.filter((item) => !isLocked(item));

  return (
    <div className="portfolio gallery-page" id="top">
      <SkipLink />
      <PortfolioNav />
      <main id="main">
        <section className="gallery-hero" aria-labelledby="gallery-title">
          <Link className="back-link" href="/">
            <ArrowLeft size={15} />
            {copy.backHome}
          </Link>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 id="gallery-title">
            {copy.title}
            <span>.</span>
          </h1>
          <p className="gallery-intro">{copy.intro}</p>

          {/* The route reads like a boarding pass: one code per stop. */}
          <ol className="route" aria-label={copy.routeLabel}>
            {journey.map((stop, i) => {
              const next = i === journey.length - 1;
              return (
                <li key={stop.id} className={next ? "is-next" : undefined}>
                  <b>{stop.code}</b>
                  <span>{stop.city}</span>
                  <small>{next ? copy.nextStop : stop.date[language]}</small>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="sheet-section" aria-label={copy.navLabel}>
          <div className="sheet-toolbar">
            <div className="project-filters" role="group" aria-label={copy.filterLabel}>
              {(["all", ...galleryCategories] as Filter[]).map((value) => (
                <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
                  {value === "all" ? copy.all : copy.categories[value]}
                </button>
              ))}
            </div>
            <span className="sheet-count">
              {pad(items.length)} {copy.frames}
            </span>
          </div>

          <ol className="sheet" key={filter}>
            {items.map((item, i) => {
              const locked = isLocked(item);
              const title = item.title[language];
              return (
                <li
                  key={item.id}
                  className={locked ? "frame is-locked" : "frame"}
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <button
                    onClick={() =>
                      locked ? setRequestFor(title) : setViewing(viewable.indexOf(item))
                    }
                    aria-label={`${locked ? copy.requestAccess : copy.view}: ${title}`}
                  >
                    <span className="frame-photo">
                      <Artwork art={item.art} src={item.src} alt={title} hidden={locked} />
                      {locked && <Lock className="frame-lock" aria-hidden="true" />}
                    </span>
                    <span className="frame-caption">
                      <i>{pad(i + 1)}</i>
                      <strong>{title}</strong>
                      <small>{locked ? copy.onRequest : `${item.place} · ${item.year}`}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {!unlocked && (
          <p className="private-note">
            <Lock size={15} aria-hidden="true" />
            {copy.privateCta}
            <button onClick={() => setRequestFor(copy.navLabel)}>
              {copy.requestAccess}
              <ArrowRight size={15} />
            </button>
          </p>
        )}
      </main>
      <PortfolioFooter />

      <RequestDialog
        copy={copy}
        subject={requestFor}
        onClose={() => setRequestFor(null)}
        onUnlock={() => {
          if (!unlocked) toggleAccess();
        }}
      />
      <Lightbox copy={copy} items={viewable} index={viewing} onIndex={setViewing} />
    </div>
  );
}

function useModal(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}

function RequestDialog({
  copy,
  subject,
  onClose,
  onUnlock,
}: {
  copy: GalleryCopy;
  subject: string | null;
  onClose: () => void;
  onUnlock: () => void;
}) {
  const ref = useModal(subject !== null);
  const [codeState, setCodeState] = useState<"idle" | "wrong" | "ok">("idle");
  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `${copy.mailSubject}: ${subject ?? ""}`,
  )}&body=${encodeURIComponent(`Hi Oussama,\n\nI'd love to see: ${subject ?? ""}\n\n`)}`;

  async function tryCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code") ?? "").trim();
    if (!code) return;
    try {
      if ((await sha256(code)) === accessHash) {
        setCodeState("ok");
        onUnlock();
        setTimeout(onClose, 900);
        return;
      }
    } catch {
      /* crypto.subtle needs a secure context. */
    }
    setCodeState("wrong");
  }

  return (
    <dialog
      ref={ref}
      className="pf-dialog"
      onClose={() => {
        setCodeState("idle");
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="request-title"
    >
      <div className="dialog-card">
        <button className="dialog-close" onClick={onClose} aria-label={copy.close}>
          <X size={18} />
        </button>
        <Lock className="dialog-lock" aria-hidden="true" />
        <h2 id="request-title">{copy.requestTitle}</h2>
        <p className="dialog-subject">{subject}</p>
        <p className="dialog-body">{copy.requestBody}</p>
        <a className="pill-button" href={mailto} onClick={onClose}>
          {copy.emailMe}
          <ArrowRight size={17} />
        </a>
        {accessHash && (
          <form className="code-entry" onSubmit={tryCode}>
            <label htmlFor="gallery-code">{copy.haveCode}</label>
            <div>
              <input
                id="gallery-code"
                name="code"
                type="password"
                placeholder={copy.code}
                autoComplete="off"
                onChange={() => setCodeState("idle")}
              />
              <button type="submit">{copy.unlock}</button>
            </div>
            <p role="status" className={`code-status code-${codeState}`}>
              {codeState === "wrong" ? copy.wrongCode : codeState === "ok" ? copy.unlocked : ""}
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}

function Lightbox({
  copy,
  items,
  index,
  onIndex,
}: {
  copy: GalleryCopy;
  items: GalleryItem[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const { language } = useLanguage();
  const ref = useModal(index !== null);
  const item = index !== null ? items[index] : undefined;
  const step = (d: number) => {
    if (index !== null && items.length > 0) onIndex((index + d + items.length) % items.length);
  };

  return (
    <dialog
      ref={ref}
      className="pf-dialog lightbox"
      onClose={() => onIndex(null)}
      onClick={(e) => e.target === e.currentTarget && onIndex(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      aria-label={item?.title[language]}
    >
      {item && (
        <figure key={item.id}>
          <div className="lightbox-photo">
            <Artwork art={item.art} src={item.src} alt={item.title[language]} />
          </div>
          <figcaption>
            <strong>{item.title[language]}</strong>
            <small>
              {item.place} · {item.year} · {pad((index ?? 0) + 1)}/{pad(items.length)}
            </small>
          </figcaption>
        </figure>
      )}
      <button className="dialog-close" onClick={() => onIndex(null)} aria-label={copy.close}>
        <X size={20} />
      </button>
      {items.length > 1 && (
        <>
          <button className="lightbox-nav prev" onClick={() => step(-1)} aria-label={copy.previous}>
            <ChevronLeft size={24} />
          </button>
          <button className="lightbox-nav next" onClick={() => step(1)} aria-label={copy.nextItem}>
            <ChevronRight size={24} />
          </button>
        </>
      )}
    </dialog>
  );
}
