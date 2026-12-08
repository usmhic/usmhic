import type { CSSProperties } from "react";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { projectImages, type Project } from "@/content/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ProjectCard({
  project,
  index,
  statusLabel,
  comingSoonLabel,
}: {
  project: Project;
  index: number;
  statusLabel: string;
  comingSoonLabel: string;
}) {
  const image = projectImages[project.name];
  const primary =
    project.links.find((l) => !l.comingSoon && l.kind === "website") ??
    project.links.find((l) => !l.comingSoon);
  const host = primary ? new URL(primary.url).host.replace(/^www\./, "") : null;

  const visual = image && (
    <>
      {image.fit === "screen" && (
        <span className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          {host && <small>{host}</small>}
        </span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img
        src={basePath + image.src}
        alt={`${project.name} preview`}
        loading="lazy"
        decoding="async"
      />
    </>
  );
  const visualProps = {
    className: `project-visual fit-${image?.fit ?? "none"}`,
    style: { "--tint": image?.tint } as CSSProperties,
  };

  return (
    <article className="project-card" data-reveal>
      {primary ? (
        <a
          {...visualProps}
          href={primary.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} — ${primary.label}`}
        >
          {visual}
          <span className="visual-cta" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </a>
      ) : (
        <div {...visualProps}>{visual}</div>
      )}
      <div className="project-body">
        <div className="project-head">
          <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{project.name}</h3>
          <span className={`project-status status-${project.status}`}>
            <i />
            {statusLabel}
          </span>
        </div>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-destinations">
          {project.links.map((link) =>
            link.comingSoon ? (
              <span key={link.kind} className="coming-soon">
                {link.label} · {comingSoonLabel}
              </span>
            ) : (
              <a key={link.kind} href={link.url} target="_blank" rel="noreferrer">
                {link.kind === "source" ? <Github size={15} /> : link.kind === "website" ? <Globe size={15} /> : null}
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ),
          )}
          {project.links.length === 0 && <span className="coming-soon">{comingSoonLabel}</span>}
        </div>
      </div>
    </article>
  );
}
