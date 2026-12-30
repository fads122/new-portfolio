"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Floating back-to-top button with a circular reading-progress ring.
 * Scroll updates write straight to the DOM (no React re-render per frame),
 * and the scrollable distance is cached instead of read on every scroll.
 */
export default function BackToTop() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const ring = ringRef.current;
    if (!btn || !ring) return;
    let raf = 0;
    let max = 1;
    let visible = false;

    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const p = Math.min(1, Math.max(0, y / max));
      ring.style.strokeDashoffset = (CIRCUMFERENCE * (1 - p)).toFixed(2);
      const next = y > 600;
      if (next !== visible) {
        visible = next;
        btn.classList.toggle("is-visible", visible);
        btn.tabIndex = visible ? 0 : -1;
      }
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      schedule();
    };

    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  const goTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={goTop}
      aria-label="Back to top"
      tabIndex={-1}
      className="back-to-top fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-[0_8px_24px_rgba(15,23,42,0.12)] hover:-translate-y-0.5 sm:right-6 sm:bottom-6 dark:shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="24" cy="24" r={RADIUS} fill="none" stroke="var(--border-line)" strokeWidth="2" />
        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="var(--brand-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
      <ArrowUp className="relative h-4 w-4" />
    </button>
  );
}
