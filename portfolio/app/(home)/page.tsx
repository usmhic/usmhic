"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { Shell } from "@/components/portfolio/Chrome";
import { ProjectCard, ProjectLinks, picture } from "@/components/portfolio/ProjectCard";
import { allPullRequests, openSource, research } from "@/content/projects";
import { contact } from "@/content/site";
import { useLanguage } from "@/lib/language";
import "./portfolio.css";

/** Card widths, in the README's order: three rows of two and one full row. */
const spans = [7, 5, 5, 7, 12, 6, 6] as const;

/** The pictures inside the headline, by slot. */
const inHeadline = ["lbeldi", "maalem", "skadoosh", "freesolo"];

/** The headline, with projects sitting between its words. */
function Headline({ text }: { text: string }) {
  return text.split(/(\[\d\])/).map((part, i) => {
    const slot = part.match(/^\[(\d)\]$/);
    if (!slot) return part;
    const project = openSource.find((p) => p.id === inHeadline[Number(slot[1])]);
    if (!project) return null;
    return (
      <a
        key={i}
        className="word-picture"
        href={`#${project.id}`}
        aria-label={project.name}
        style={{ "--color": project.color, "--i": Number(slot[1]) } as CSSProperties}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src={picture(project.image)} alt="" width={1440} height={900} />
      </a>
    );
  });
}

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <header className="section-head">
        <h2 id={`${id}-title`}>
          <a href={`#${id}`}>{title}</a>
        </h2>
        <p>{lead}</p>
      </header>
      {children}
    </section>
  );
}

/** One heartbeat after another, drawn as the section scrolls into view. */
function Heartbeat() {
  const beat = "h34q6 -9 12 0h9l5 6 8 -58 9 74 6 -22h10q9 -20 20 0h31";
  return (
    <svg className="heartbeat" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 60${beat.repeat(9)}`} pathLength={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function CopyEmail() {
  const { content } = useLanguage();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  }
  return (
    <>
      <button className="copy" onClick={copy} aria-label={content.contact.copy}>
        {state === "copied" ? <Check size={20} /> : <Copy size={20} />}
      </button>
      <span className="copy-status" role="status">
        {state === "copied" && content.contact.copied}
        {state === "failed" && content.contact.copyFailed}
      </span>
    </>
  );
}

export default function Home() {
  const { language, content } = useLanguage();
  const { hero, sections } = content;

  return (
    <Shell>
      <section className="hero" aria-labelledby="hero-title">
        <p className="hero-name">{hero.hello}</p>
        <h1 id="hero-title">
          <Headline text={hero.headline} />
        </h1>
        <div className="hero-foot">
          <p>{hero.intro}</p>
          <p className="hero-links">
            <a className="pill-button" href={`mailto:${contact.email}`}>
              <Mail size={18} aria-hidden="true" />
              {hero.email}
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </a>
          </p>
        </div>
      </section>

      <Section id="open-source" {...sections.openSource}>
        <div className="project-grid">
          {openSource.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              language={language}
              size={spans[i] ?? 6}
            />
          ))}
        </div>
        <a className="text-link" href={allPullRequests} target="_blank" rel="noreferrer">
          {sections.openSource.all}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Section>

      <p className="about">{content.about}</p>

      <Section id="research" {...sections.research}>
        <Heartbeat />
        <div className="studies">
          {research.map((study) => (
            <article key={study.id} id={study.id}>
              <div className="study-figure">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img
                  src={picture(study.image)}
                  alt={`${study.name}: ${study.alt[language]}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>{study.name}</h3>
              <p>{study.text[language]}</p>
              <ProjectLinks project={study} language={language} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="company" {...sections.company}>
        <a className="text-link" href="https://osas.cloud" target="_blank" rel="noreferrer">
          {sections.company.link}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </Section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{content.contact.title}</h2>
        <p>{content.contact.text}</p>
        <div className="contact-email">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <CopyEmail />
        </div>
      </section>
    </Shell>
  );
}
