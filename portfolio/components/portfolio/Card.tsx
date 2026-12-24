"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Download, Share2 } from "lucide-react";
import { Shell } from "@/components/portfolio/Chrome";
import { CopyButton } from "@/components/portfolio/Email";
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
  const { language, content, to } = useLanguage();
  const { card } = content;
  const { details, unlock, lock } = useContact();
  const [shared, setShared] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function toggle(event: MouseEvent) {
    if (!event.nativeEvent.isTrusted) return;
    if (details) lock();
    else unlock();
  }
  async function share() {
    const url = absoluteUrl(to("/card/"));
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
    <Shell className="is-card">
      <div className="card-stage" data-flipped={details ? true : undefined}>
        <article className="digital-card" aria-label={card.heading}>
          <div className="card-face card-front" inert={Boolean(details)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img
              className="card-portrait"
              src={`${basePath}/oussama.webp`}
              alt={person.name}
              width={794}
              height={693}
            />
            <div className="card-id">
              <h1>{person.name}</h1>
              <p>{card.role}</p>
            </div>
            <ul>
              {card.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card-face card-back" inert={!details}>
            {details && (
              <>
                <dl>
                  <div>
                    <dt>{card.email}</dt>
                    <dd className="card-email" dir="ltr">
                      <a href={`mailto:${details.email}`}>{details.email}</a>
                      <CopyButton text={details.email} />
                    </dd>
                  </div>
                  <div>
                    <dt>{card.city}</dt>
                    <dd>{details.city[language]}</dd>
                  </div>
                  <div>
                    <dt>{card.school}</dt>
                    <dd>{details.school[language]}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="pill-button"
                  onClick={() => saveContact(details, card.role)}
                >
                  <Download size={18} aria-hidden="true" />
                  {card.save}
                </button>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={`${basePath}/card-qr.svg`} alt={card.scan} width={29} height={29} />
                </figure>
              </>
            )}
          </div>
        </article>

        <button
          type="button"
          role="switch"
          aria-checked={Boolean(details)}
          className="flip-switch"
          onClick={toggle}
        >
          <span className="switch" aria-hidden="true" />
          {card.flip}
        </button>
        <p className="card-links">
          <Socials />
          <button type="button" onClick={share}>
            <Share2 size={18} aria-hidden="true" />
            <span role="status">{shared ? card.shared : card.share}</span>
          </button>
        </p>
      </div>
    </Shell>
  );
}
