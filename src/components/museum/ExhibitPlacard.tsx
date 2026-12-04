import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
  total: number;
  className?: string;
  /** Use larger, page-flow typography (mobile/tablet gallery). */
  inline?: boolean;
};

/** Museum wall label for a project: number, title, description, tech and links. */
export default function ExhibitPlacard({ project, total, className, inline }: Props) {
  return (
    <article className={cn("text-ink", className)} aria-labelledby={`${project.id}-title`}>
      <div className="label-mono flex items-center justify-between gap-4 text-muted">
        <span>
          <span className="text-ink">Nº {project.number}</span> / {String(total).padStart(2, "0")}
        </span>
        <span>
          {project.category} · {project.year}
        </span>
      </div>

      <h3
        id={`${project.id}-title`}
        className={cn(
          "font-display mt-5",
          inline ? "text-[clamp(2.75rem,10vw,5.5rem)]" : "text-[clamp(2.5rem,3.6vw,3.75rem)]",
        )}
      >
        <span className="reveal-line">
          <span>{project.title}</span>
        </span>
      </h3>

      <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink/70">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1" aria-label="Technologies">
        {project.tech.map((t) => (
          <li key={t} className="label-mono text-ink/60">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-ink/10 pt-4">
        <PlacardLink href={project.liveUrl} label="Visit exhibit" />
        <PlacardLink href={project.githubUrl} label="Source code" />
        {project.placeholder && (
          <span className="label-mono ml-auto text-accent">Placeholder</span>
        )}
      </div>
    </article>
  );
}

function PlacardLink({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return (
      <span className="label-mono text-ink/35" title="Add a URL in src/data/projects.ts">
        {label} — n/a
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="label-mono group inline-flex items-center gap-1.5 text-ink"
    >
      <span className="link-underline">{label}</span>
      <ArrowUpRight
        size={14}
        strokeWidth={1.5}
        className="transition-transform duration-500 ease-[var(--ease-museum)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
