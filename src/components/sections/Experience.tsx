"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import { timeline } from "@/data/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type Filter = "all" | "experience" | "education";

export default function Experience() {
  const [filter, setFilter] = useState<Filter>("all");
  const listRef = useRef<HTMLOListElement>(null);

  const filtered = timeline.filter((entry) => {
    if (filter === "all") return true;
    if (filter === "experience") return entry.type === "Experience" || entry.type === "Freelance";
    return entry.type === "Education" || entry.type === "Milestone" || entry.type === "Certification";
  });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-timeline-fill]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        },
      );
    }, list);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section id="experience" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                05 · Experience &amp; Education
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                Career timeline.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter timeline entries"
              className="inline-flex self-start rounded-full border border-line bg-surface/85 p-1 backdrop-blur-sm sm:self-auto"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "experience", label: "Experience" },
                  { id: "education", label: "Education & Honors" },
                ] as { id: Filter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5",
                    filter === tab.id
                      ? "bg-ink text-paper"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <ol ref={listRef} className="relative mt-12 space-y-4 pl-7 sm:pl-10">
          {/* Timeline rail that draws itself as you scroll */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-px bg-line sm:left-[11px]"
          >
            <div data-timeline-fill className="bg-gradient-brand h-full w-full origin-top" />
          </div>

          {filtered.map((entry, idx) => (
            <Reveal key={`${entry.title}-${entry.period}`} delay={Math.min(idx * 0.04, 0.2)}>
              <li className="group relative grid gap-4 rounded-2xl border border-line bg-surface/85 p-5 backdrop-blur-sm transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong sm:p-6 md:grid-cols-12 md:gap-6">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-7 -left-[27px] flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 bg-paper transition-colors sm:-left-[38px]",
                    entry.current ? "border-emerald-500" : "border-accent/70 group-hover:border-accent",
                  )}
                >
                  <span
                    className={cn(
                      "h-[5px] w-[5px] rounded-full",
                      entry.current ? "bg-emerald-500" : "bg-accent",
                    )}
                  />
                  {entry.current && (
                    <span className="status-ping absolute inset-0 rounded-full bg-emerald-500" />
                  )}
                </span>

                <div className="md:col-span-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-ink">{entry.period}</span>
                    {entry.current && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Current
                      </span>
                    )}
                  </div>

                  <div className="mt-2 inline-flex rounded-md border border-line bg-paper px-2 py-0.5 font-mono text-[10px] tracking-wider text-faint uppercase">
                    {entry.type}
                  </div>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {entry.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">{entry.organization}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{entry.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
