"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { EASE, prefersReducedMotion, registerGsap } from "@/lib/animations";
import { markIntroDone } from "@/lib/intro";
import { startScroll, stopScroll } from "@/lib/scroll";

const SEEN_KEY = "museum-intro-seen";

/**
 * Short opening sequence (~2.4s on first visit, ~0.6s afterwards in the same
 * session). The curtain lifts to reveal the hero.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const { gsap } = registerGsap();
    const el = root.current!;
    const seen = sessionStorage.getItem(SEEN_KEY) === "1";
    const reduced = prefersReducedMotion();

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    stopScroll();

    const finish = () => {
      sessionStorage.setItem(SEEN_KEY, "1");
      startScroll();
      setGone(true);
    };

    const ctx = gsap.context(() => {
      if (seen || reduced) {
        gsap.to(el, {
          autoAlpha: 0,
          duration: reduced ? 0.2 : 0.6,
          delay: 0.1,
          onStart: markIntroDone,
          onComplete: finish,
        });
        return;
      }

      const count = { v: 0 };
      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo("[data-pre-fade]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 })
        .fromTo(
          "[data-pre-title] > span",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, ease: EASE.reveal, stagger: 0.06 },
          0.15,
        )
        .to(
          count,
          {
            v: 100,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, "0");
            },
          },
          0.1,
        )
        .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.1)
        .to("[data-pre-content]", { autoAlpha: 0, y: -20, duration: 0.5, ease: "power2.in" }, 1.75)
        .add(markIntroDone, 2.0)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.0, ease: EASE.curtain }, 1.95);
    }, el);

    return () => {
      ctx.revert();
      startScroll();
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[80] flex flex-col justify-between bg-charcoal px-5 py-6 text-ivory [clip-path:inset(0_0_0_0)] md:px-10 md:py-8"
      role="status"
      aria-label="Loading the exhibition"
    >
      <div data-pre-content className="flex h-full flex-col justify-between">
        <div className="label-mono flex justify-between text-ivory/60">
          <span data-pre-fade>Digital Museum</span>
          <span data-pre-fade>Exhibition Nº 001</span>
        </div>

        <div className="flex flex-col items-start">
          <p data-pre-fade className="label-mono mb-6 text-ivory/50">
            Now opening —
          </p>
          <p
            data-pre-title
            className="font-display overflow-hidden pb-2 text-[clamp(3.5rem,12vw,11rem)] uppercase"
          >
            <span className="inline-block">{profile.shortName}</span>
          </p>
          <p data-pre-title className="label-mono overflow-hidden text-ivory/60">
            <span className="inline-block">{profile.title}</span>
          </p>
        </div>

        <div data-pre-fade className="flex items-end gap-6">
          <span ref={counter} className="font-mono text-sm tabular-nums">
            000
          </span>
          <div className="relative mb-1.5 h-px flex-1 bg-ivory/15">
            <div ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-ivory" />
          </div>
          <span className="label-mono text-ivory/50">Preparing the rooms</span>
        </div>
      </div>
      <noscript>
        <style>{".preloader{display:none!important}"}</style>
      </noscript>
    </div>
  );
}
