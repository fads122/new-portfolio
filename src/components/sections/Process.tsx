"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Code2, Layers, PenTool, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { processStages, type ProcessStage } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const ICONS: Record<ProcessStage["glyph"], typeof Compass> = {
  discover: Compass,
  architect: Layers,
  design: PenTool,
  develop: Code2,
  refine: Sparkles,
};

export default function Process() {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail.querySelectorAll("[data-process-fill]"),
        { scaleX: 0, scaleY: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rail,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        },
      );
    }, rail);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                04 · Process
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                How ideas become software.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Five deliberate stages from problem discovery to production polish — structured so
              every release stays predictable and maintainable.
            </p>
          </div>
        </Reveal>

        <div ref={railRef} className="relative mt-12">
          {/* Desktop connecting rail that fills as the section scrolls into view */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-8 left-8 hidden h-px bg-line lg:block"
          >
            <div data-process-fill className="bg-gradient-brand h-full w-full origin-left" />
          </div>
          {/* Mobile vertical rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[27px] w-px bg-line sm:hidden"
          >
            <div data-process-fill className="bg-gradient-brand h-full w-full origin-top" />
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processStages.map((stage, idx) => {
              const Icon = ICONS[stage.glyph];
              return (
                <Reveal key={stage.number} delay={idx * 0.06} className="h-full">
                  <li className="group relative flex h-full gap-4 rounded-2xl border border-line bg-surface/85 p-5 backdrop-blur-sm transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-line-strong sm:flex-col sm:gap-0">
                    <div className="flex shrink-0 items-center justify-between sm:w-full">
                      <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-accent transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent-soft">
                        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                      </span>
                      <span className="hidden font-mono text-xs font-medium text-faint sm:inline">
                        {stage.number}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2 sm:mt-5">
                        <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                          {stage.title}
                        </h3>
                        <span className="font-mono text-xs font-medium text-faint sm:hidden">
                          {stage.number}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {stage.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
