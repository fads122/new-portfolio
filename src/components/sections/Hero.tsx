"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import TechIcon from "@/components/ui/TechIcon";
import TerminalCard from "@/components/ui/TerminalCard";
import LocalClock from "@/components/ui/LocalClock";
import { profile, socials } from "@/data/portfolio";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-panel]",
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, clearProps: "transform,opacity" },
          0.3,
        )
        .fromTo(
          "[data-hero-badge]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" },
          0.08,
        )
        .fromTo(
          "[data-hero-line]",
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          0.14,
        )
        .fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          0.32,
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[min(100svh,880px)] flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Editorial centerpiece + terminal panel */}
      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <div
            data-hero-badge
            className="mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] leading-snug font-medium tracking-tight text-muted sm:text-xs">
              {profile.availability.label}
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.25rem,9vw,6.25rem)] leading-[0.94] font-bold tracking-[-0.04em] text-ink">
            <span data-hero-line className="block">
              {profile.hero.headline[0]}
            </span>
            <span data-hero-line className="text-gradient-brand block pb-1">
              {profile.hero.headline[1]}
            </span>
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-2xl font-display text-xl font-medium tracking-[-0.02em] text-balance text-ink sm:text-2xl"
          >
            {profile.hero.tagline}
          </p>

          <p
            data-hero-fade
            className="mt-3.5 max-w-xl text-sm leading-relaxed text-pretty text-muted sm:text-base"
          >
            {profile.hero.intro}
          </p>

          <div
            data-hero-fade
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#works"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>View selected work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/80 px-6 py-3 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:bg-subtle"
            >
              <span>Get in touch</span>
            </a>

            <div className="flex items-center gap-1.5 lg:pl-1">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface/80 px-3.5 py-2.5 font-mono text-xs text-muted backdrop-blur-sm transition-colors hover:border-line-strong hover:text-ink"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div data-hero-panel className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="hero-float">
            <TerminalCard />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-line bg-surface/80 px-4 py-3 text-left backdrop-blur-sm">
              <p className="font-mono text-[10px] tracking-widest text-faint uppercase">Now building</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-ink sm:text-sm">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-accent" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span>Digital Notarization</span>
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-surface/80 px-4 py-3 text-left backdrop-blur-sm">
              <p className="font-mono text-[10px] tracking-widest text-faint uppercase">Local time</p>
              <LocalClock className="mt-1 flex items-center gap-1.5 font-mono text-xs font-medium text-ink sm:text-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Architectural metadata rail */}
      <div
        data-hero-fade
        className="mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[11px] tracking-widest text-faint uppercase">
              Core Stack
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {profile.hero.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur-sm"
                >
                  <TechIcon name={tech} size={13} />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>
                {profile.location} · {profile.timezone}
              </span>
            </span>

            <a
              href="#works"
              aria-label="Scroll to selected work"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-faint transition-colors hover:text-ink"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
