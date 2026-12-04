"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MEDIA, registerGsap } from "@/lib/animations";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Travel in % of the inner element's height across the scroll range. */
  speed?: number;
};

/**
 * Moves its content independently of the frame while scrolling
 * (image-inside-frame parallax). Halved on small screens, off for reduced motion.
 */
export default function Parallax({ children, className, innerClassName, speed = 12 }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const mm = gsap.matchMedia();
    mm.add(
      { desktop: MEDIA.desktop, motionOk: MEDIA.motionOk },
      (ctx) => {
        const { desktop, motionOk } = ctx.conditions as { desktop: boolean; motionOk: boolean };
        if (!motionOk) return;
        const s = desktop ? speed : speed / 2;
        gsap.fromTo(
          inner.current,
          { yPercent: -s },
          {
            yPercent: s,
            ease: "none",
            scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      },
    );
    return () => mm.revert();
  }, [speed]);

  return (
    <div ref={outer} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className={cn("absolute -inset-y-[14%] inset-x-0", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
