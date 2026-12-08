"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { galleryCopy, journey } from "@/content/gallery";
import { Artwork } from "@/components/portfolio/Artwork";
import {
  PortfolioFooter,
  PortfolioNav,
  SkipLink,
} from "@/components/portfolio/Chrome";
import { projectImages } from "@/content/site";
import "./portfolio.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const showcase = ["FreeSolo", "Kubeuron", "Skadoosh"];

export default function Home() {
  const { language, content } = useLanguage();
  const gallery = galleryCopy[language];
  const [filter, setFilter] = useState("all");
  const [copyState, setCopyState] = useState("idle");
  const fr = language === "fr";
  const allProjects = [
    ...content.projects.openSource.map((p) => ({ ...p, category: "open" })),
    ...content.projects.proprietary.map((p) => ({ ...p, category: "private" })),
  ];
  const projects = allProjects.filter(
    (p) => filter === "all" || p.category === filter,
  );
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    },
    [],
  );
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("me@osas.cloud");
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), 2400);
  }
  return (
    <div className="portfolio" id="top">
      <SkipLink />
      <PortfolioNav />
      <main id="main">
        <section className="business-card" aria-labelledby="intro-title">
          <div className="card-topline">
            <span>
              {fr
                ? "INGÉNIEUR FULL-STACK & CRÉATEUR"
                : "FULL-STACK ENGINEER & BUILDER"}
            </span>
            <span className="availability">
              <i />
              {fr ? "Ouvert aux projets" : "Open to projects"}
            </span>
          </div>
          <div className="hero-grid">
            <div className="hero-intro">
              <p className="hello">{fr ? "Bonjour, je suis" : "Hey, I’m"}</p>
              <h1 id="intro-title">
                Oussama
                <br />
                Hichou<span>.</span>
              </h1>
              <p className="hero-description">
                {fr
                  ? "Des idées ambitieuses. Des logiciels bien pensés."
                  : "Big ideas. Thoughtfully built software."}
                <br />
                <span>
                  {fr
                    ? "Du premier « et si » à la mise en ligne."
                    : "From the first “what if” to out in the world."}
                </span>
              </p>
              <div className="hero-links">
                <a className="primary-link" href="mailto:me@osas.cloud">
                  {fr ? "Disons bonjour" : "Let’s talk"}
                  <ArrowUpRight size={18} />
                </a>
                <a
                  href="https://github.com/usmhic"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} />
                  GitHub
                  <ArrowUpRight size={13} />
                </a>
                <a
                  href="https://linkedin.com/in/usmhic"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17} />
                  LinkedIn
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
            <a
              className="orbit-art hero-showcase"
              href="#projects"
              aria-label={content.hero.cta}
            >
              <div className="orbit-grid" />
              <div className="showcase-stack" aria-hidden="true">
                {showcase.map((name) => (
                  // eslint-disable-next-line @next/next/no-img-element -- static export
                  <img
                    key={name}
                    src={basePath + projectImages[name].src}
                    alt=""
                  />
                ))}
              </div>
              <span className="art-coordinate">
                OH—{String(allProjects.length).padStart(3, "0")} /{" "}
                {fr ? "TOUJOURS CURIEUX" : "ALWAYS CURIOUS"}
              </span>
              <span className="art-caption">
                {fr ? "Voir les projets" : "See what I’ve shipped"}
                <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
          <div className="card-bottomline">
            <span>
              {fr
                ? "INDÉPENDANT D’ESPRIT. OUVERT PAR NATURE."
                : "INDEPENDENT MIND. OPEN-SOURCE SPIRIT."}
            </span>
            <a href="#projects">
              {fr ? "La suite, juste ici" : "A little more below"}
              <ArrowDown size={16} />
            </a>
          </div>
        </section>
        <section
          className="work-section"
          id="projects"
          aria-labelledby="work-title"
        >
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">01 / {fr ? "LES PROJETS" : "THE WORK"}</p>
              <h2 id="work-title">
                {fr ? "Des idées en action" : "Ideas, out in the wild"}
                <span>.</span>
              </h2>
            </div>
            <p>
              {fr
                ? "Des projets personnels aux plateformes ambitieuses."
                : "Side projects. Serious platforms."}
              <br />
              {fr
                ? "Toujours l’envie de construire."
                : "Same curiosity behind all of them."}
            </p>
          </div>
          <div className="project-toolbar">
            <div
              className="project-filters"
              role="group"
              aria-label={fr ? "Filtrer les projets" : "Filter projects"}
            >
              {["all", "open", "private"].map((value) => (
                <button
                  key={value}
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                >
                  {value === "all"
                    ? fr
                      ? "Tout"
                      : "All work"
                    : value === "open"
                      ? "Open source"
                      : fr
                        ? "Propriétaire"
                        : "Proprietary"}
                </button>
              ))}
            </div>
            <span className="project-count" aria-live="polite">
              {String(projects.length).padStart(2, "0")}{" "}
              {fr ? "PROJETS" : "PROJECTS"}
            </span>
          </div>
          <div className="project-grid" key={filter}>
            {projects.map((project, i) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={i}
                statusLabel={content.projects.statusLabels[project.status]}
                comingSoonLabel={content.projects.comingSoonLabel}
              />
            ))}
          </div>
          <a
            className="text-link"
            href="https://github.com/usmhic"
            target="_blank"
            rel="noreferrer"
          >
            {fr
              ? "Dans les coulisses, sur GitHub"
              : "More behind the scenes on GitHub"}
            <ArrowUpRight size={17} />
          </a>
        </section>
        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
          data-reveal
        >
          <div>
            <p className="eyebrow">02 / {fr ? "LA PERSONNE" : "THE PERSON"}</p>
            <h2 id="about-title">
              {fr ? "Sérieux dans le travail." : "Serious about the craft."}
              <br />
              <span>
                {fr ? "Curieux de tout." : "Curious about everything."}
              </span>
            </h2>
            <a
              className="text-link"
              href="https://linkedin.com/in/usmhic"
              target="_blank"
              rel="noreferrer"
            >
              {fr ? "Faisons connaissance" : "A little more about me"}
              <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="about-copy">
            <p>
              {fr
                ? "Je suis un ingénieur full-stack qui aime transformer les problèmes complexes en produits simples à utiliser. Des outils open source aux plateformes d’entreprise, j’aime construire des choses utiles et les voir vivre."
                : "I’m a full-stack engineer who likes turning complicated problems into things that feel simple. From open-source tools to enterprise platforms, I care about making useful things and getting them into people’s hands."}
            </p>
            <p>
              {fr
                ? "Loin du clavier : voyages, photographie, aviation et découverte de nouvelles villes. La curiosité ne s’arrête pas à l’écran."
                : "Away from the keyboard: travel, photography, aviation, and getting to know a new city. The curiosity doesn’t stop at the screen."}
            </p>
            <div className="interest-tags">
              <span>Engineering</span>
              <span>Open source</span>
              <span>Cloud & DevSecOps</span>
              <span>{fr ? "Photographie" : "Photography"}</span>
            </div>
          </div>
        </section>
        <section
          className="gallery-teaser"
          id="gallery"
          aria-labelledby="teaser-title"
          data-reveal
        >
          <div className="teaser-copy">
            <p className="eyebrow">03 / {gallery.teaserEyebrow}</p>
            <h2 id="teaser-title">
              {gallery.teaserTitle}
              <span>.</span>
            </h2>
            <p>{gallery.teaserBody}</p>
            <Link className="pill-button" href="/gallery">
              {gallery.teaserCta}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <Link
            className="postcard-stack"
            href="/gallery"
            aria-label={gallery.teaserCta}
          >
            {journey
              .filter((stop) => !stop.locked)
              .slice(0, 3)
              .map((stop) => (
              <span className="stack-card" key={stop.id}>
                <Artwork
                  art={stop.art}
                  src={stop.src}
                  alt=""
                  hidden={stop.locked}
                />
                <span className="stack-stamp">{stop.code}</span>
                <span className="stack-city">{stop.city}</span>
              </span>
            ))}
          </Link>
        </section>
        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
          data-reveal
        >
          <p className="eyebrow">
            04 / {fr ? "ET MAINTENANT ?" : "WHAT’S NEXT?"}
          </p>
          <div className="contact-heading">
            <h2 id="contact-title">
              {fr ? "Une bonne idée ?" : "Got a good idea?"}
              <br />
              <a href="mailto:me@osas.cloud">
                {fr ? "Parlons-en." : "Let’s make it real."}
                <ArrowUpRight />
              </a>
            </h2>
            <span className="contact-asterisk" aria-hidden="true">
              ✳
            </span>
          </div>
          <div className="contact-bottom">
            <p>
              {fr
                ? "Un projet, une collaboration, ou simplement un bonjour."
                : "A project, a collaboration, or just a hello."}
            </p>
            <div className="email-actions">
              <a href="mailto:me@osas.cloud">
                <Mail size={17} />
                me@osas.cloud
              </a>
              <button
                onClick={copyEmail}
                aria-label={
                  fr ? "Copier l’adresse e-mail" : "Copy email address"
                }
              >
                {copyState === "copied" ? (
                  <Check size={17} />
                ) : (
                  <Copy size={17} />
                )}
              </button>
              <span className="copy-feedback" role="status">
                {copyState === "copied"
                  ? fr
                    ? "Copié !"
                    : "Copied!"
                  : copyState === "error"
                    ? fr
                      ? "Copiez l’adresse ci-dessus."
                      : "Please copy the address above."
                    : ""}
              </span>
            </div>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </div>
  );
}
