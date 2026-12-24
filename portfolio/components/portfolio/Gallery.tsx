"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Shell } from "@/components/portfolio/Chrome";
import { Socials } from "@/components/portfolio/Socials";
import { albums as albumList, mentions } from "@/content/gallery";
import { useLanguage } from "@/lib/language";
import type { AlbumPhotos } from "@/lib/albums";
import "./gallery.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Picture = { src: string; caption: string };

function Viewer({
  pictures,
  index,
  onMove,
  onClose,
}: {
  pictures: Picture[];
  index: number;
  onMove: (index: number) => void;
  onClose: () => void;
}) {
  const { language, content } = useLanguage();
  const { gallery } = content;
  const dialog = useRef<HTMLDialogElement>(null);
  const many = pictures.length > 1;
  const step = (by: number) => onMove((index + by + pictures.length) % pictures.length);
  useEffect(() => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);
  const { src, caption } = pictures[index];
  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={caption || gallery.title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      onKeyDown={(e) => {
        const forward = language === "ar" ? "ArrowLeft" : "ArrowRight";
        const back = language === "ar" ? "ArrowRight" : "ArrowLeft";
        if (many && e.key === forward) step(1);
        if (many && e.key === back) step(-1);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img src={src} alt={caption} />
      <div className="viewer-bar">
        <p aria-live="polite">{caption}</p>
        {many && (
          <>
            <button type="button" className="round" onClick={() => step(-1)} aria-label={gallery.previous}>
              <ArrowLeft className="flip" size={20} />
            </button>
            <button type="button" className="round" onClick={() => step(1)} aria-label={gallery.next}>
              <ArrowRight className="flip" size={20} />
            </button>
          </>
        )}
        <button
          type="button"
          className="round"
          onClick={() => dialog.current?.close()}
          aria-label={gallery.close}
        >
          <X size={20} />
        </button>
      </div>
    </dialog>
  );
}

export function Gallery({ albums }: { albums: AlbumPhotos[] }) {
  const { language, content } = useLanguage();
  const { gallery } = content;
  const [open, setOpen] = useState<{ album: string; index: number } | null>(null);

  const shown = albums.map(({ id, files }) => {
    const album = albumList.find((a) => a.id === id)!;
    const pictures = files.map((file) => ({
      src: `${basePath}/gallery/${id}/${encodeURIComponent(file)}`,
      caption: album.captions?.[file.replace(/\.\w+$/, "")]?.[language] ?? "",
    }));
    return { ...album, pictures };
  });
  const viewed = open && shown.find((album) => album.id === open.album);

  return (
    <Shell
      className="is-gallery"
      outside={
        viewed && (
          <Viewer
            pictures={viewed.pictures}
            index={open.index}
            onMove={(index) => setOpen({ album: viewed.id, index })}
            onClose={() => setOpen(null)}
          />
        )
      }
    >
      <section className="other-side" aria-labelledby="gallery-title">
        <div>
          <h1 id="gallery-title">{gallery.title}</h1>
          <p>{gallery.intro}</p>
          <div className="follow">
            <h2>{gallery.follow}</h2>
            <p>
              <Socials />
            </p>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          src={`${basePath}/oussama-outdoors.webp`}
          alt={gallery.portrait}
          width={460}
          height={460}
        />
      </section>

      <section id="mentions" aria-labelledby="mentions-title">
        <header className="section-head">
          <h2 id="mentions-title">{gallery.mentions.title}</h2>
          <p>{gallery.mentions.lead}</p>
        </header>
        <ul className="mentions">
          {mentions.map((mention) => (
            <li key={mention.id}>
              <p className="mention-kind">
                <strong>{gallery.kinds[mention.kind]}</strong>
                <span>{[mention.source, mention.date].filter(Boolean).join(", ")}</span>
              </p>
              <div>
                <h3>
                  <a href={mention.url} target="_blank" rel="noreferrer">
                    <bdi>{mention.title[language]}</bdi>
                  </a>
                </h3>
                <p>{mention.text[language]}</p>
              </div>
              <ArrowUpRight className="flip" size={24} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      {shown.map((album) => (
        <section id={album.id} key={album.id} aria-labelledby={`${album.id}-title`}>
          <header className="section-head">
            <h2 id={`${album.id}-title`}>{album.title[language]}</h2>
            <p>{album.lead[language]}</p>
          </header>
          <ul className={`album${album.figures ? " has-figures" : ""}`}>
            {album.pictures.map((picture, index) => (
              <li key={picture.src}>
                <button
                  type="button"
                  onClick={() => setOpen({ album: album.id, index })}
                  aria-label={`${gallery.open}: ${picture.caption || `${album.title[language]} ${index + 1}`}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={picture.src} alt="" loading="lazy" decoding="async" />
                </button>
                {picture.caption && <p>{picture.caption}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
