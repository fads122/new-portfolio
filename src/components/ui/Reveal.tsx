"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { EASE, prefersReducedMotion, registerGsap } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "ul" | "ol" | "article";
  id?: string;
  stagger?: number;
  y?: number;
  start?: string;
};

/**
 * Fades + lifts every descendant marked with [data-fade] when the block
 * scrolls into view. Lets server-rendered sections animate without
 * becoming client components themselves.
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  id,
  stagger = 0.08,
  y = 28,
  start = "top 82%",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const targets = el.querySelectorAll<HTMLElement>("[data-fade]");
    if (!targets.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          ease: EASE.soft,
          stagger,
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [stagger, y, start]);

  return (
    <Tag ref={ref as never} id={id} className={cn(className)}>
      {children}
    </Tag>
  );
}
