"use client";

import { useEffect, useState, type CSSProperties as ReactCSSProperties } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TechIcon from "@/components/ui/TechIcon";
import ProjectVisual from "@/components/sections/ProjectVisual";
import { projects, type Project } from "@/data/projects";

export default function SelectedWork() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="works" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                01 · Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                Systems shipped &amp; relied on.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              From Supreme Court–accredited digital notarization to inventory platforms, learning
              management systems, and real-time web apps.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <SpotlightCard
                tilt={4}
                style={{ "--spot-color": project.accent } as ReactCSSProperties}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/90 backdrop-blur-sm transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_18px_40px_-18px_rgba(15,23,42,0.25)] dark:hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]"
              >
                {/* Visual schematic */}
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="aspect-[16/10] w-full cursor-pointer p-3 pb-0 text-left focus-visible:outline-none"
                >
                  <ProjectVisual kind={project.visual} />
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-faint">
                    <span>
                      {project.number} · {project.category}
                    </span>
                    <span className="shrink-0">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-ink">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="text-left transition-colors hover:text-accent"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] font-medium text-ink"
                      >
                        <TechIcon name={t} size={12} />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                    >
                      <span>Project dossier</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
                        >
                          <TechIcon name="GitHub" size={14} mono />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 font-mono text-xs font-medium text-paper transition-opacity hover:opacity-90"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible project detail modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent">
                  {selected.number} · {selected.category} · {selected.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project dossier"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] w-full">
              <ProjectVisual kind={selected.visual} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
              {selected.description}
            </p>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] tracking-widest text-faint uppercase">
                Key Highlights
              </h4>
              <ul className="mt-3 space-y-2">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] tracking-widest text-faint uppercase">
                Technologies
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink"
                  >
                    <TechIcon name={t} size={13} />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            {(selected.liveUrl || selected.githubUrl) && (
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                  >
                    <span>Visit live app</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {selected.githubUrl && (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-subtle"
                  >
                    <TechIcon name="GitHub" size={15} mono />
                    <span>View source on GitHub</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
