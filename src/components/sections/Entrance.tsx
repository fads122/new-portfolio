"use client";

import { Fragment, useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/portfolio";
import { EASE, MEDIA, registerGsap } from "@/lib/animations";
import { onIntroDone } from "@/lib/intro";
import { scrollToTarget } from "@/lib/scroll";

/** Room 01 — the entrance hall. */
export default function Entrance() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const el = section.current;
    if (!el) return;

    const mm = gsap.matchMedia(el);
    let offIntro = () => {};

    mm.add(MEDIA.motionOk, () => {
      const q = (selector: string) => Array.from(el.querySelectorAll<HTMLElement>(selector));
      const fade = (selector: string, at: number, duration = 1) => {
        tl.fromTo(
          q(selector),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration, ease: EASE.reveal },
          at,
        );
      };

      const tl = gsap.timeline({ paused: true });

      tl.fromTo(
        q(".editorial-grid > i"),
        { scaleY: 0 },
        { scaleY: 1, duration: 1.6, stagger: 0.08, ease: EASE.reveal, transformOrigin: "top center" },
        0,
      );
      tl.fromTo(
        q(".editorial-glow"),
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 2, ease: EASE.reveal },
        0,
      );

      fade(".editorial-eyebrow", 0, 0.9);

      tl.fromTo(
        q(".editorial-name-line > span"),
        { yPercent: 110, y: 0 },
        { yPercent: 0, y: 0, duration: 1.1, stagger: 0.1, ease: EASE.reveal },
        0.1,
      );

      fade(".editorial-tagline", 0.45);
      fade(".editorial-bio", 0.55);
      tl.fromTo(
        q(".editorial-stack-item"),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: EASE.reveal },
        0.7,
      );
      tl.fromTo(
        q(".editorial-stack-dot"),
        { opacity: 0 },
        { opacity: 0.7, duration: 0.8, ease: EASE.reveal },
        0.75,
      );
      tl.fromTo(
        q(".editorial-rule"),
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: EASE.reveal, transformOrigin: "left center" },
        0.75,
      );

      fade(".editorial-current", 0.95);
      fade(".editorial-location", 1.05);
      fade(".editorial-work", 1.1);

      const drift = gsap.fromTo(
        q(".editorial-glow-drift"),
        { xPercent: -4, yPercent: 2 },
        { xPercent: 5, yPercent: -3, duration: 9, delay: 2, ease: "sine.inOut", yoyo: true, repeat: -1, paused: true },
      );

      // Separate wrappers keep scroll parallax independent of the entrance.
      const scrollTrigger = { trigger: el, start: "top top", end: "bottom top", scrub: true } as const;
      gsap.to(q("[data-editorial-depth='1']"), { y: -40, ease: "none", scrollTrigger });
      gsap.to(q("[data-editorial-depth='2']"), { y: -16, ease: "none", scrollTrigger });

      offIntro = onIntroDone(() => {
        tl.play();
        drift.play();
      });

      return () => {
        offIntro();
        offIntro = () => {};
      };
    });

    return () => {
      offIntro();
      mm.revert();
    };
  }, []);

  const current = profile.availability.label.replace(/^Currently\s+/i, "");
  const [first, last] = profile.hero.headline;

  return (
    <section id="home" ref={section} aria-label="Entrance" className="editorial-hero bg-paper">
      <div aria-hidden className="editorial-grid">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div aria-hidden className="editorial-glow-position">
        <div className="editorial-glow-drift">
          <div className="editorial-glow" />
        </div>
      </div>

      <div className="editorial-wrap">
        <p className="editorial-eyebrow label-mono">
          <span aria-hidden className="editorial-eyebrow-rule" />
          <span>Portfolio — {profile.title}</span>
          <span aria-hidden className="editorial-eyebrow-rule" />
        </p>

        <div className="editorial-center" data-editorial-depth="1">
          <h1 className="editorial-name font-display" aria-label={`${first} ${last}`}>
            <span className="editorial-name-line">
              <span>{first}</span>
            </span>
            <span className="editorial-name-line">
              <span className="text-gradient">{last}</span>
            </span>
          </h1>
          <p className="editorial-tagline">{profile.hero.tagline}</p>
          <p className="editorial-bio">{profile.hero.intro}</p>
          <div className="editorial-stack label-mono">
            {profile.hero.stack.map((item, i) => (
              <Fragment key={item}>
                {i > 0 && <i aria-hidden className="editorial-stack-dot" />}
                <span className="editorial-stack-item">{item}</span>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="editorial-footer" data-editorial-depth="2">
          <span aria-hidden className="editorial-rule" />
          <div className="editorial-current">
            <p className="editorial-current-label label-mono">
              <span aria-hidden className="editorial-status" />
              Currently
            </p>
            <p className="editorial-current-text">{current}</p>
          </div>
          <p className="editorial-location label-mono">{profile.location}</p>
          <button
            type="button"
            onClick={() => scrollToTarget("#works")}
            className="editorial-work label-mono group"
          >
            View my work
            <ArrowDown
              size={14}
              strokeWidth={1.25}
              aria-hidden
              className="transition-transform duration-500 group-hover:translate-y-1 motion-reduce:transition-none"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
