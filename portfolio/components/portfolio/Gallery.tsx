"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Eye, EyeOff, Lock, Play, X } from "lucide-react";
import { Shell } from "@/components/portfolio/Chrome";
import { HoldButton } from "@/components/portfolio/Hold";
import { Socials } from "@/components/portfolio/Socials";
import { albums as albumList, early, videos, type Video } from "@/content/gallery";
import { socials } from "@/content/site";
import { useLanguage } from "@/lib/language";
import type { AlbumPhotos } from "@/lib/albums";
import { unseal } from "@/lib/seal";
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

/** A picture until it is played, so YouTube loads nothing before that. */
function VideoCard({ video, play }: { video: Video; play: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <li>
      <div className="video">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`${play}: ${video.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img src={`${basePath}/videos/${video.id}.webp`} alt="" loading="lazy" decoding="async" />
            <Play size={28} aria-hidden="true" />
          </button>
        )}
      </div>
      <h3 dir="auto">{video.title}</h3>
    </li>
  );
}

/** `more` is sealed by readMore: those pictures join the albums after a press and hold. */
export function Gallery({ albums, more }: { albums: AlbumPhotos[]; more: string }) {
  const { language, content } = useLanguage();
  const { gallery } = content;
  const [open, setOpen] = useState<{ album: string; index: number } | null>(null);
  const [extra, setExtra] = useState<AlbumPhotos[] | null>(null);
  const travel = useRef<HTMLElement>(null);
  const hidden = more !== "";

  const instagram = socials.find((s) => s.id === "instagram")?.url;
  const channel = socials.find((s) => s.id === "youtube")?.url;
  const shown = albums.map(({ id, files }) => {
    const album = albumList.find((a) => a.id === id)!;
    const all = [...files, ...(extra?.find((e) => e.id === id)?.files ?? [])];
    const pictures = all.map((file) => ({
      src: `${basePath}/ig/${id}/${file.split("/").map(encodeURIComponent).join("/")}`,
      caption: album.captions?.[file.replace(/^.*\//, "").replace(/\.\w+$/, "")]?.[language] ?? "",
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
              <Socials only={["youtube", "instagram", "x"]} />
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

      <section id="travel" ref={travel} tabIndex={-1} aria-labelledby="travel-title">
        <header className="section-head">
          <h2 id="travel-title">{gallery.travel.title}</h2>
          <p>{gallery.travel.lead}</p>
        </header>
        <ul className="albums">
          {shown.map(({ id, title, pictures }) => (
            <li key={id}>
              {pictures.length > 0 ? (
                <button type="button" onClick={() => setOpen({ album: id, index: 0 })}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={pictures[0].src} alt="" loading="lazy" decoding="async" />
                  <strong>{title[language]}</strong>
                  <span>
                    {pictures.length === 1
                      ? gallery.travel.one
                      : gallery.travel.many.replace("{n}", String(pictures.length))}
                  </span>
                </button>
              ) : (
                <div className="album-empty">
                  {hidden && !extra ? (
                    <Lock size={36} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <Camera size={36} strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <strong>{title[language]}</strong>
                  <span>{hidden && !extra ? gallery.travel.locked : gallery.travel.soon}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
        {hidden && (
          <div className="more-photos">
            {extra ? (
              <button type="button" className="text-link" onClick={() => setExtra(null)}>
                <EyeOff size={18} aria-hidden="true" />
                {gallery.travel.hide}
              </button>
            ) : (
              <HoldButton
                className="hold-pill"
                onHold={() => {
                  setExtra(unseal<AlbumPhotos[]>(more));
                  travel.current?.focus({ preventScroll: true });
                }}
              >
                <Eye size={24} aria-hidden="true" />
                {gallery.travel.hold}
              </HoldButton>
            )}
          </div>
        )}
        {instagram && (
          <a className="text-link" href={instagram} target="_blank" rel="noreferrer">
            {gallery.moreOnInstagram}
            <ArrowUpRight className="flip" size={16} aria-hidden="true" />
          </a>
        )}
      </section>

      {videos.length > 0 && (
        <section id="videos" aria-labelledby="videos-title">
          <header className="section-head">
            <h2 id="videos-title">{gallery.videos.title}</h2>
            <p>{gallery.videos.lead}</p>
          </header>
          <ul className="videos">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} play={gallery.videos.play} />
            ))}
          </ul>
          {channel && (
            <a className="text-link" href={channel} target="_blank" rel="noreferrer">
              {gallery.videos.all}
              <ArrowUpRight className="flip" size={16} aria-hidden="true" />
            </a>
          )}
        </section>
      )}

      {early.length > 0 && (
        <section id="early" aria-labelledby="early-title">
          <header className="section-head">
            <h2 id="early-title">{gallery.early.title}</h2>
            <p>{gallery.early.lead}</p>
          </header>
          <ul className="early">
            {early.map((item) => (
              <li key={item.image}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img
                  src={`${basePath}/early/${item.image}.webp`}
                  alt=""
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
                <p className="early-source">
                  <strong>{item.source}</strong>
                  <span>{item.date}</span>
                </p>
                <h3>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    <bdi>{item.title[language]}</bdi>
                  </a>
                </h3>
                <p>{item.text[language]}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Shell>
  );
}
