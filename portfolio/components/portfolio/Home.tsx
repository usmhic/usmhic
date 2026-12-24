"use client";

import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Shell } from "@/components/portfolio/Chrome";
import { LockedEmail } from "@/components/portfolio/Email";
import { ProjectCard, picture } from "@/components/portfolio/ProjectCard";
import { Socials } from "@/components/portfolio/Socials";
import { allPullRequests, career, openSource, research } from "@/content/projects";
import { mentions } from "@/content/mentions";
import { useLanguage } from "@/lib/language";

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

export function Home() {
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
            <a className="pill-button" href="#contact">
              <Mail size={18} aria-hidden="true" />
              {hero.email}
            </a>
            <Socials only={["github", "linkedin"]} />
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
          <ArrowUpRight className="flip" size={16} aria-hidden="true" />
        </a>
      </Section>

      <p className="about">{content.about}</p>

      <Section id="research" title={sections.research.title} lead={sections.research.lead}>
        <p className="research-scope">{sections.research.scope}</p>
        <div className="research">
          <ul className="short-links">
            {research.map((study) => (
              <li key={study.name}>
                <a href={study.url} target="_blank" rel="noreferrer">
                  {study.name}
                </a>
                <span>{study.text[language]}</span>
              </li>
            ))}
          </ul>
          <div className="writing" id="writing">
            <h3>{sections.research.medium}</h3>
            <ul className="short-links">
              {mentions.map((mention) => (
                <li key={mention.url}>
                  <a href={mention.url} target="_blank" rel="noreferrer">
                    <bdi>{mention.title[language]}</bdi>
                  </a>
                  <span>{mention.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="career" title={sections.career.title} lead={sections.career.lead}>
        <ul className="companies">
          {career.map(({ companies, text }) => (
            <li key={companies[0].name}>
              <p>
                {companies.map((company) => (
                  <a key={company.name} href={company.url} target="_blank" rel="noreferrer">
                    {company.name}
                  </a>
                ))}
              </p>
              <span>{text[language]}</span>
            </li>
          ))}
        </ul>
      </Section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{content.contact.title}</h2>
        <p>{content.contact.text}</p>
        <LockedEmail />
      </section>
    </Shell>
  );
}
