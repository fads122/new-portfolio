"use client";

import { useEffect, useRef } from "react";
import { processStages, type ProcessStage } from "@/data/portfolio";
import { MEDIA, registerGsap } from "@/lib/animations";
import GlowField from "@/components/ui/GlowField";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

/** Room 05 — the process, presented as a technical blueprint. */
export default function Process() {
  const track = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const el = track.current!;
    const mm = gsap.matchMedia(el);

    mm.add({ desktop: MEDIA.desktop, motionOk: MEDIA.motionOk }, (ctx) => {
      const { desktop, motionOk } = ctx.conditions as Record<string, boolean>;
      const stages = gsap.utils.toArray<HTMLElement>("[data-stage]");
      if (!motionOk) {
        gsap.set("[data-line]", { scaleX: 1, scaleY: 1 });
        gsap.set(stages, { "--lit": 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: desktop ? "top 70%" : "top 75%",
          end: desktop ? "bottom 55%" : "bottom 70%",
          scrub: 0.6,
        },
        defaults: { ease: "none" },
      });

      tl.fromTo(
        desktop ? "[data-line='h']" : "[data-line='v']",
        desktop ? { scaleX: 0 } : { scaleY: 0 },
        desktop ? { scaleX: 1, duration: 1 } : { scaleY: 1, duration: 1 },
        0,
      );
      stages.forEach((stage, i) => {
        const at = (i / Math.max(1, stages.length - 1)) * 0.92;
        tl.fromTo(stage, { "--lit": 0 }, { "--lit": 1, duration: 0.12 }, at);
        tl.fromTo(
          stage.querySelectorAll("[data-stage-in]"),
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.14, stagger: 0.02 },
          at,
        );
        tl.fromTo(
          stage.querySelectorAll("[data-glyph] *"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.18 },
          at,
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="relative overflow-hidden bg-paper-deep px-5 py-28 text-ink md:px-10 md:py-40"
    >
      <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0" />
      <GlowField
        glows={[
          { tone: "violet", x: "90%", y: "20%", size: "42rem", opacity: 0.14 },
          { tone: "cyan", x: "50%", y: "100%", size: "50rem", opacity: 0.12 },
        ]}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[20%] top-0 h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgb(54_87_255/0.12),transparent_60%)]"
      />

      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <ExhibitionLabel room="Room 05" title="Behind the creation" />
          <RevealText
            id="process-title"
            lines={["From thought", "_to execution._"]}
            lineClassNames={["", "pl-[6vw]"]}
            className="font-display mt-8 text-[clamp(2.75rem,7.5vw,7.5rem)]"
          />
        </Reveal>
        <Reveal className="flex items-end lg:col-span-3 lg:col-start-10">
          <p data-fade className="label-mono leading-loose text-ink/50">
            Drawing Nº 05-A
            <br />
            Method · Five phases
            <br />
            Scale — not to scale
          </p>
        </Reveal>
      </div>

      <ol
        ref={track}
        className="relative mt-20 grid grid-cols-1 gap-14 pl-10 md:mt-28 lg:grid-cols-5 lg:gap-6 lg:pl-0 lg:pt-16"
      >
        {/* Connecting lines (horizontal on desktop, vertical below) */}
        <span
          data-line="h"
          aria-hidden
          className="absolute left-0 right-0 top-8 hidden h-px origin-left bg-accent/70 lg:block"
        />
        <span aria-hidden className="absolute left-0 right-0 top-8 hidden h-px bg-ink/10 lg:block" />
        <span
          data-line="v"
          aria-hidden
          className="absolute bottom-0 left-[5.5px] top-0 w-px origin-top bg-accent/70 lg:hidden"
        />
        <span aria-hidden className="absolute bottom-0 left-[5.5px] top-0 w-px bg-ink/10 lg:hidden" />

        {processStages.map((stage) => (
          <Stage key={stage.number} stage={stage} />
        ))}
      </ol>
    </section>
  );
}

function Stage({ stage }: { stage: ProcessStage }) {
  return (
    <li data-stage className="relative" style={{ ["--lit" as string]: 1 }}>
      {/* Node */}
      <span
        aria-hidden
        className="absolute -left-10 top-1 h-3 w-3 rounded-full border border-accent bg-paper-deep lg:left-0 lg:top-[-2.375rem]"
        style={{
          background: "color-mix(in srgb, var(--color-accent) calc(var(--lit) * 100%), var(--color-paper-deep))",
          boxShadow: "0 0 calc(var(--lit) * 24px) rgb(54 87 255 / 0.45)",
        }}
      />
      <div className="lg:pr-6">
        <p data-stage-in className="label-mono text-accent">
          Phase {stage.number}
        </p>
        <div data-stage-in className="mt-6 lg:mt-8">
          <Glyph kind={stage.glyph} />
        </div>
        <h3 data-stage-in className="font-display mt-6 text-4xl md:text-5xl lg:text-[2.6vw]">
          {stage.title}
        </h3>
        <p data-stage-in className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-ink/60">
          {stage.description}
        </p>
      </div>
    </li>
  );
}

/** Small blueprint pictograms, drawn on as the line reaches each phase. */
function Glyph({ kind }: { kind: ProcessStage["glyph"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    pathLength: 1,
    strokeDasharray: 1,
    vectorEffect: "non-scaling-stroke" as const,
  };
  return (
    <svg data-glyph viewBox="0 0 64 64" className="h-14 w-14 text-ink/80" aria-hidden>
      {kind === "discover" && (
        <>
          <circle cx="28" cy="28" r="16" {...common} />
          <line x1="40" y1="40" x2="56" y2="56" {...common} />
          <line x1="28" y1="18" x2="28" y2="38" {...common} />
          <line x1="18" y1="28" x2="38" y2="28" {...common} />
        </>
      )}
      {kind === "architect" && (
        <>
          <rect x="8" y="8" width="48" height="48" {...common} />
          <rect x="20" y="20" width="24" height="24" {...common} />
          <line x1="8" y1="8" x2="20" y2="20" {...common} />
          <line x1="56" y1="56" x2="44" y2="44" {...common} />
        </>
      )}
      {kind === "design" && (
        <>
          <path d="M32 6 L58 54 L6 54 Z" {...common} />
          <circle cx="32" cy="38" r="9" {...common} />
        </>
      )}
      {kind === "develop" && (
        <>
          <path d="M22 16 L8 32 L22 48" {...common} />
          <path d="M42 16 L56 32 L42 48" {...common} />
          <line x1="36" y1="10" x2="28" y2="54" {...common} />
        </>
      )}
      {kind === "refine" && (
        <>
          <circle cx="32" cy="32" r="24" {...common} />
          <circle cx="32" cy="32" r="12" {...common} />
          <circle cx="32" cy="32" r="2" {...common} />
          <line x1="32" y1="2" x2="32" y2="14" {...common} />
          <line x1="32" y1="50" x2="32" y2="62" {...common} />
        </>
      )}
    </svg>
  );
}
