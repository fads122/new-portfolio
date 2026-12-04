import type Lenis from "lenis";
import { prefersReducedMotion } from "./animations";

/**
 * Tiny bridge so any component can scroll smoothly without prop drilling.
 * Falls back to native scrolling when Lenis is not running
 * (reduced motion, or before it has mounted).
 */
let lenis: Lenis | null = null;
let stopped = false;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
  if (lenis && stopped) lenis.stop();
}

export function stopScroll() {
  stopped = true;
  lenis?.stop();
  document.documentElement.classList.add("scroll-locked");
}

export function startScroll() {
  stopped = false;
  lenis?.start();
  document.documentElement.classList.remove("scroll-locked");
}

type Target = string | number | HTMLElement;

export function scrollToTarget(target: Target, opts: { offset?: number; duration?: number } = {}) {
  const offset = opts.offset ?? 0;
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: opts.duration ?? 1.6 });
    return;
  }
  let top: number;
  if (typeof target === "number") top = target;
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY;
  }
  window.scrollTo({ top: top + offset, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}
