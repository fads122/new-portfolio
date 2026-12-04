import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Registers GSAP plugins once (client only) and returns the instances. */
export function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: "power3.out", duration: 1 });
    registered = true;
    // Dev-only handle for inspecting timelines from the console.
    if (process.env.NODE_ENV !== "production") Object.assign(window, { __gsap: gsap });
  }
  return { gsap, ScrollTrigger };
}

export const EASE = {
  reveal: "expo.out",
  soft: "power3.out",
  travel: "power2.inOut",
  curtain: "expo.inOut",
} as const;

export const MEDIA = {
  desktop: "(min-width: 1024px)",
  tablet: "(min-width: 768px) and (max-width: 1023px)",
  mobile: "(max-width: 767px)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(MEDIA.reduced).matches;
}
