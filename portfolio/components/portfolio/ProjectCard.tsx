import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { linkLabels, type Project } from "@/content/projects";
import { siteContent, type Language } from "@/content/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const picture = (name: string) => `${basePath}/projects/${name}.webp`;

export function ProjectLinks({ project, language }: { project: Project; language: Language }) {
  return (
    <p className="project-links">
      {project.links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name}: ${linkLabels[link.label][language]}`}
        >
          {linkLabels[link.label][language]}
          <ArrowUpRight className="flip" size={16} aria-hidden="true" />
        </a>
      ))}
    </p>
  );
}

/** A project on its own brand colour, with its real screens. */
export function ProjectCard({
  project,
  language,
  size,
}: {
  project: Project;
  language: Language;
  /** Columns taken in the twelve-column grid on wide screens. */
  size: 5 | 6 | 7 | 12;
}) {
  const { card, status } = siteContent[language];
  const facts = [
    ...project.tools,
    project.license && `${project.license} ${card.license}`,
  ].filter(Boolean);
  const alt = `${project.name}: ${project.alt[language]}`;

  return (
    <article
      id={project.id}
      className={`project span-${size} on-${project.ink}${project.figure ? " has-figure" : ""}`}
      style={{ "--color": project.color } as CSSProperties}
    >
      <div className="project-text">
        <h3>
          {project.name}
          {project.status && <small>{status[project.status]}</small>}
        </h3>
        <p>{project.text[language]}</p>
        <ProjectLinks project={project} language={language} />
        {facts.length > 0 && (
          <ul className="project-facts">
            {facts.map((fact) => (
              <li key={fact as string}>{fact}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="project-screens">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          className="screen"
          src={picture(project.image)}
          alt={project.figure ? alt : `${alt} (${card.preview})`}
          width={1440}
          height={project.figure ? 960 : 900}
          loading="lazy"
          decoding="async"
        />
        {project.phone && (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img
            className="phone"
            src={picture(`${project.image}-phone`)}
            alt={`${project.name} ${card.phone}`}
            width={390}
            height={844}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </article>
  );
}
