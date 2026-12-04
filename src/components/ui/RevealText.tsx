"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { EASE, prefersReducedMotion, registerGsap } from "@/lib/animations";
import { onIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p" | "div";

type Props = {
  lines: string[];
  as?: Tag;
  id?: string;
  className?: string;
  /** Per-line classes, e.g. indents: ["", "md:pl-[12vw]", ""] */
  lineClassNames?: string[];
  /** "scroll" reveals on enter; "intro" waits for the preloader to finish. */
  trigger?: "scroll" | "intro";
  delay?: number;
  stagger?: number;
};

/** Wrap words in _underscores_ to set them in the brand gradient. */
function renderLine(line: string): ReactNode {
  const parts = line.split(/(_[^_]+_)/g).filter(Boolean);
  return parts.map((part, i) =>
    part.startsWith("_") && part.endsWith("_") ? (
      <em key={i} className="text-gradient">
        {part.slice(1, -1)}
      </em>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

/** Editorial line-by-line mask reveal. */
export default function RevealText({
  lines,
  as: Tag = "h2",
  id,
  className,
  lineClassNames = [],
  trigger = "scroll",
  delay = 0,
  stagger = 0.09,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const targets = el.querySelectorAll<HTMLElement>(".reveal-line > span");
    let tween: gsap.core.Tween | undefined;

    const run = () => {
      tween = gsap.fromTo(
        targets,
        { yPercent: 110, y: 0, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.4,
          ease: EASE.reveal,
          stagger,
          delay,
          scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 85%", once: true } : undefined,
        },
      );
    };

    const off = trigger === "intro" ? onIntroDone(run) : (run(), () => {});
    return () => {
      off();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [trigger, delay, stagger]);

  return (
    <Tag ref={ref as never} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={cn("reveal-line", lineClassNames[i])} data-reveal>
          <span>{renderLine(line)}</span>
        </span>
      ))}
    </Tag>
  );
}
