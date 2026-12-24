"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Share2 } from "lucide-react";
import { Shell } from "@/components/portfolio/Chrome";
import { LockedEmail } from "@/components/portfolio/Email";
import { Socials } from "@/components/portfolio/Socials";
import { person } from "@/content/site";
import { useContact, type PrivateDetails } from "@/lib/contact";
import { useLanguage } from "@/lib/language";
import { absoluteUrl } from "@/lib/site";
import "./card.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Hands the visitor a contact file, made in their browser. */
function saveContact(details: PrivateDetails, role: string) {
  const [first, ...last] = person.name.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last.join(" ")};${first};;;`,
    `FN:${person.name}`,
    `TITLE:${role}`,
    `EMAIL;TYPE=INTERNET:${details.email}`,
    `URL:${absoluteUrl("/")}`,
    "END:VCARD",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/vcard" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${person.handle}.vcf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Card() {
  const { language, content } = useLanguage();
  const { card } = content;
  const { details } = useContact();
  const [shared, setShared] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // The address in the QR code. Shared links and scans open the same page.
  const url = absoluteUrl("/card/");
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: content.seo.card.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShared(false), 2400);
    } catch {
      /* The visitor closed the share sheet. */
    }
  }

  return (
    <Shell className="is-card" footer={false}>
      <article className="digital-card" aria-label={card.heading}>
        <header>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src={`${basePath}/oussama.webp`} alt="" width={1080} height={1440} />
          <div>
            <h1>{person.name}</h1>
            <p>
              {card.role}
              {details && <span>{details.city[language]}</span>}
            </p>
          </div>
        </header>

        <nav className="card-links" aria-label={card.links}>
          <Socials />
        </nav>

        <figure>
          <a href={url}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img src={`${basePath}/card-qr.svg`} alt={card.scan} width={29} height={29} />
          </a>
          <figcaption>
            <span>{card.scan}</span>
            <a href={url} dir="ltr">
              {url.replace(/^https?:\/\/|\/$/g, "")}
            </a>
            <button type="button" onClick={share}>
              <Share2 size={18} aria-hidden="true" />
              <span role="status">{shared ? card.shared : card.share}</span>
            </button>
          </figcaption>
        </figure>

        <div className="card-contact">
          <LockedEmail />
          {details && (
            <button
              type="button"
              className="pill-button"
              onClick={() => saveContact(details, card.role)}
            >
              <Download size={18} aria-hidden="true" />
              {card.save}
            </button>
          )}
        </div>
      </article>
    </Shell>
  );
}
