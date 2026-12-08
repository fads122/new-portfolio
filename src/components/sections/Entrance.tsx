"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/portfolio";
import { EASE, MEDIA, registerGsap } from "@/lib/animations";
import { onIntroDone } from "@/lib/intro";
import { scrollToTarget } from "@/lib/scroll";
import RevealText from "@/components/ui/RevealText";
import GlowField from "@/components/ui/GlowField";
import HeroSculpture from "./HeroSculpture";

/** Room 01 — the entrance hall. */
export default function Entrance() {
  const section = useRef<HTMLElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const sculptureWrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const el = section.current!;
    const mm = gsap.matchMedia(el);
    let offIntro = () => {};

    mm.add({ motionOk: MEDIA.motionOk, fine: MEDIA.finePointer, desktop: MEDIA.desktop }, (ctx) => {
      const { motionOk, fine, desktop } = ctx.conditions as Record<string, boolean>;
      if (!motionOk) return;

      // Entrance of the supporting pieces once the curtain lifts.
      const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", el);
      gsap.set(fades, { autoAlpha: 0, y: 20 });
      gsap.set(sculptureWrap.current, { autoAlpha: 0, scale: 0.92 });
      offIntro = onIntroDone(() => {
        gsap.to(fades, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.5, ease: EASE.soft });
        gsap.to(sculptureWrap.current, { autoAlpha: 1, scale: 1, duration: 2.2, delay: 0.2, ease: EASE.reveal, clearProps: "opacity,visibility" });
        gsap.fromTo(rig.current, { rotationY: -50 }, { rotationY: -16, duration: 2.6, delay: 0.2, ease: EASE.reveal });
      });

      // Idle drift of the orb.
      gsap.to("[data-orb]", { y: -18, duration: 3.2, yoyo: true, repeat: -1, ease: "sine.inOut" });

      // Scroll-out parallax: layers leave at different speeds.
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-depth='1']", { yPercent: -18, ease: "none", scrollTrigger: st });
      gsap.to("[data-depth='2']", { yPercent: -40, ease: "none", scrollTrigger: st });
      gsap.to(sculptureWrap.current, { yPercent: desktop ? 22 : 10, ease: "none", scrollTrigger: st });

      // Mouse-driven perspective on the sculpture.
      if (fine) {
        const ry = gsap.quickTo(rig.current, "rotationY", { duration: 1.4, ease: "power3" });
        const rx = gsap.quickTo(rig.current, "rotationX", { duration: 1.4, ease: "power3" });
        const tx = gsap.quickTo("[data-depth='2']", "x", { duration: 1.6, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          ry(-16 + nx * 18);
          rx(-6 - ny * 10);
          tx(nx * -14);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      }
    });

    return () => {
      offIntro();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={section}
      aria-label="Entrance"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper px-5 pb-8 pt-28 md:px-10 md:pb-10 md:pt-32"
    >
      <div aria-hidden className="arch-grid pointer-events-none absolute inset-0" />
      <GlowField
        glows={[
          { tone: "accent", x: "78%", y: "38%", size: "52rem", opacity: 0.2 },
          { tone: "violet", x: "96%", y: "78%", size: "40rem", opacity: 0.16 },
          { tone: "cyan", x: "58%", y: "92%", size: "34rem", opacity: 0.12 },
        ]}
      />

      {/* Personal portfolio framing */}
      <div data-hero-fade className="label-mono relative z-10 flex justify-between text-muted">
        <span>
          <span className="text-ink">Portfolio</span> — {profile.title}
        </span>
        <span>{profile.location}</span>
      </div>

      {/* Sculpture */}
      <div
        ref={sculptureWrap}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[6%] h-[48vh] translate-x-[22%] opacity-35 [perspective:1400px] md:translate-x-0 md:left-auto md:right-[-1%] md:top-[12%] md:h-[78vh] md:w-[58vw] md:opacity-100"
      >
        <div
          ref={rig}
          className="absolute inset-0 origin-center scale-[0.7] preserve-3d md:scale-[0.82] xl:scale-[0.92]"
          style={{ transform: "rotateX(-6deg) rotateY(-16deg)" }}
        >
          <HeroSculpture />
        </div>
      </div>

      {/* Name as the hero brand */}
      <div data-depth="1" className="relative z-10 mt-auto">
        <RevealText
          as="h1"
          trigger="intro"
          delay={0.15}
          stagger={0.12}
          lines={[profile.hero.headline[0], `_${profile.hero.headline[1]}_`]}
          lineClassNames={["", "pl-[6vw] md:pl-[10vw]"]}
          className="font-display text-[clamp(3.25rem,11vw,10.5rem)]"
        />
        <p data-hero-fade className="mt-5 max-w-xl font-display text-xl leading-snug text-ink/75 md:mt-7 md:text-2xl">
          {profile.hero.tagline}
        </p>
      </div>

      {/* Supporting row */}
      <div
        data-depth="2"
        className="relative z-10 mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:items-end"
      >
        <div data-hero-fade className="md:col-span-4">
          <p className="label-mono text-muted">Currently</p>
          <p className="mt-2 max-w-[16rem] text-[0.95rem] leading-snug text-ink/80">
            {profile.availability.label}
          </p>
        </div>
        <p data-hero-fade className="max-w-sm text-[0.95rem] leading-relaxed text-ink/70 md:col-span-5">
          {profile.hero.intro}
        </p>
        <div data-hero-fade className="md:col-span-3 md:justify-self-end">
          <button
            type="button"
            onClick={() => scrollToTarget("#works")}
            className="label-mono group flex items-center gap-4 text-ink"
          >
            <span className="relative block h-14 w-px overflow-hidden bg-ink/15">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_var(--ease-museum)_infinite] bg-ink" />
            </span>
            View my work
            <ArrowDown size={14} strokeWidth={1.25} className="transition-transform duration-500 group-hover:translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
