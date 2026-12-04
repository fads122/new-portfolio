"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { EASE, prefersReducedMotion, registerGsap } from "@/lib/animations";
import { markIntroDone } from "@/lib/intro";
import { startScroll, stopScroll } from "@/lib/scroll";

const SEEN_KEY = "museum-intro-seen";
const COLUMNS = 6;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#$%&*+=";

/** Name split onto fixed lines (surname last) so the scramble never reflows it. */
const NAME_WORDS = profile.fullName.split(" ");
const NAME_LINES =
  NAME_WORDS.length > 1 ? [NAME_WORDS.slice(0, -1).join(" "), NAME_WORDS.at(-1)!] : NAME_WORDS;

type Line = { kind: "cmd" | "ok" | "run"; text: string; detail?: string };

const LINES: Line[] = [
  { kind: "cmd", text: `npx create-portfolio --owner "${profile.fullName}"` },
  { kind: "ok", text: "resolving dependencies", detail: "next · react · gsap · lenis" },
  {
    kind: "ok",
    text: `compiling ${projects.length} exhibition rooms`,
    detail: projects.map((p) => p.title.toLowerCase()).join(" · "),
  },
  { kind: "ok", text: "calibrating the 3d camera", detail: "perspective 1000px" },
  { kind: "ok", text: "polishing every detail", detail: "0 errors · 0 warnings" },
  { kind: "run", text: "opening the museum" },
];

/**
 * Opening sequence, first visit only (~4.5s, skippable with any key or click):
 *  1. a terminal "builds" the portfolio, line by line, with a live counter
 *  2. the full name decodes out of scrambled characters
 *  3. two layers of columns wipe upwards to reveal the hero
 * Repeat visits in the same session get a short fade instead.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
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

    let skip = () => {};
    const ctx = gsap.context(() => {
      if (seen || reduced) {
        gsap.set("[data-pre-content]", { autoAlpha: 0 });
        gsap.to(el, {
          autoAlpha: 0,
          duration: reduced ? 0.2 : 0.6,
          delay: 0.1,
          onStart: markIntroDone,
          onComplete: finish,
        });
        return;
      }

      const tl = gsap.timeline({ onComplete: finish });

      // 0 — chrome and terminal window
      tl.fromTo("[data-pre-fade]", { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06 }, 0)
        .fromTo(
          "[data-terminal]",
          { autoAlpha: 0, y: 30, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: EASE.reveal },
          0.1,
        );

      // 1 — type each line, then stamp its status
      let t = 0.45;
      const rows = gsap.utils.toArray<HTMLElement>("[data-line]");
      rows.forEach((row) => {
        const textEl = row.querySelector<HTMLElement>("[data-text]")!;
        const full = textEl.dataset.text ?? "";
        textEl.textContent = "";
        const typed = { n: 0 };
        const dur = Math.max(0.22, full.length * 0.011);
        tl.set(row, { autoAlpha: 1 }, t)
          .to(
            typed,
            {
              n: full.length,
              duration: dur,
              ease: "none",
              onUpdate: () => {
                textEl.textContent = full.slice(0, Math.round(typed.n));
              },
            },
            t,
          )
          .fromTo(
            row.querySelectorAll("[data-after]"),
            { autoAlpha: 0, scale: 0.6 },
            { autoAlpha: 1, scale: 1, duration: 0.2, ease: "back.out(3)" },
            t + dur,
          );
        t += dur + 0.09;
      });
      const built = t;

      // Counter + progress bar run alongside the build.
      const count = { v: 0 };
      tl.to(
        count,
        {
          v: 100,
          duration: built - 0.3,
          ease: "power1.inOut",
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, "0");
          },
        },
        0.3,
      ).fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: built - 0.3, ease: "power1.inOut" }, 0.3);

      // 2 — terminal steps aside, the name decodes
      const nameLines = Array.from(nameRef.current!.querySelectorAll<HTMLElement>("[data-name-line]"));
      const total = NAME_LINES.join("").length;
      const writeName = (shown: number) => {
        let offset = 0;
        NAME_LINES.forEach((line, li) => {
          let out = "";
          for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            out += offset + i < shown || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
          offset += line.length;
          if (nameLines[li]) nameLines[li].textContent = out;
        });
      };
      const decode = { p: 0 };
      tl.to("[data-terminal]", { autoAlpha: 0, y: -40, scale: 0.98, duration: 0.45, ease: "power2.in" }, built + 0.1)
        .set("[data-name-stage]", { autoAlpha: 1 }, built + 0.35)
        .to(
          decode,
          {
            p: 1,
            duration: 1.15,
            ease: "power2.out",
            onUpdate: () => writeName(Math.floor(decode.p * total)),
          },
          built + 0.35,
        )
        .fromTo(
          "[data-name-sub]",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease: EASE.soft },
          built + 1.0,
        )
        .fromTo("[data-name-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: EASE.reveal }, built + 0.4);

      // 3 — exit: the content lifts away, then two layers of columns wipe up
      const exit = built + 1.8;
      tl.addLabel("exit", exit)
        .set("[data-col-back-layer]", { autoAlpha: 1 }, "exit")
        .to("[data-pre-content]", { autoAlpha: 0, y: -30, duration: 0.4, ease: "power2.in" }, "exit")
        .add(markIntroDone, "exit+=0.35")
        .to("[data-col='front']", { yPercent: -100, duration: 0.85, ease: EASE.curtain, stagger: 0.05 }, "exit+=0.2")
        .to("[data-col='back']", { yPercent: -100, duration: 0.85, ease: EASE.curtain, stagger: 0.05 }, "exit+=0.34");

      // Any key or click jumps straight to the exit.
      skip = () => {
        if (tl.time() < exit) {
          writeName(total);
          tl.seek("exit");
        }
      };
      window.addEventListener("keydown", skip);
      el.addEventListener("pointerdown", skip);
    }, el);

    return () => {
      window.removeEventListener("keydown", skip);
      el.removeEventListener("pointerdown", skip);
      ctx.revert();
      startScroll();
    };
  }, []);

  if (gone) return null;

  const cols = Array.from({ length: COLUMNS }, (_, i) => i);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[80] overflow-hidden"
      role="status"
      aria-label="Loading the exhibition"
    >
      {/* Wipe columns: accent layer behind, paper layer in front */}
      {/* Hidden until the exit, or it shows through sub-pixel gaps between the front columns. */}
      <div aria-hidden data-col-back-layer className="invisible absolute inset-0 flex">
        {cols.map((i) => (
          <div key={i} data-col="back" className="h-full flex-1 bg-accent" />
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 flex">
        {cols.map((i) => (
          <div key={i} data-col="front" className="relative h-full flex-1 bg-paper">
            {i > 0 && <span className="absolute inset-y-0 left-0 w-px bg-ink/[0.06]" />}
          </div>
        ))}
      </div>

      <div
        data-pre-content
        className="relative flex h-full flex-col justify-between px-5 py-6 text-ink md:px-10 md:py-8"
      >
        <div aria-hidden className="blueprint-grid pointer-events-none absolute inset-0 opacity-70" />

        {/* Top bar */}
        <div className="label-mono relative flex justify-between text-muted">
          <span data-pre-fade>
            <span className="text-ink">{profile.shortName}</span> — Portfolio
          </span>
          <span data-pre-fade className="hidden sm:block">
            Build Nº 001 · {profile.title}
          </span>
        </div>

        {/* Centre stage */}
        <div className="relative grid flex-1 place-items-center py-10">
          {/* Terminal */}
          <div
            data-terminal
            className="invisible col-start-1 row-start-1 w-full max-w-2xl overflow-hidden rounded-xl border border-ink/10 bg-white/90 shadow-[0_30px_80px_-40px_rgb(15_23_42/0.45)]"
          >
            <div className="flex items-center gap-2 border-b border-ink/[0.07] bg-paper-deep/60 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="label-mono ml-3 text-muted">~/portfolio — zsh</span>
            </div>
            <div className="space-y-2 px-5 py-5 font-mono text-[12.5px] leading-relaxed md:text-[13.5px]">
              {LINES.map((line, i) => (
                <div key={i} data-line className="invisible flex items-baseline gap-3">
                  <span className={line.kind === "ok" ? "text-emerald-600" : "text-accent"}>
                    {line.kind === "cmd" ? "$" : line.kind === "ok" ? "✓" : "→"}
                  </span>
                  <span className="shrink-0">
                    <span data-text={line.text} className={line.kind === "cmd" ? "text-ink" : "text-ink/80"}>
                      {line.text}
                    </span>
                    {line.kind === "run" && (
                      <span
                        data-after
                        className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-accent"
                      />
                    )}
                  </span>
                  {line.detail && (
                    <span data-after className="ml-auto hidden min-w-0 truncate pl-4 text-right text-muted sm:inline">
                      {line.detail}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Name */}
          <div data-name-stage className="invisible col-start-1 row-start-1 w-full text-center">
            <p data-name-sub className="label-mono mb-6 text-accent">
              Hello, world — I&apos;m
            </p>
            <p ref={nameRef} className="font-display text-[clamp(2.5rem,7.5vw,7rem)]">
              <span className="sr-only">{profile.fullName}</span>
              {NAME_LINES.map((line, i) => (
                <span
                  key={line}
                  data-name-line
                  aria-hidden
                  className={`block whitespace-nowrap pb-[0.08em] ${i === NAME_LINES.length - 1 && i > 0 ? "text-gradient" : ""}`}
                >
                  {line}
                </span>
              ))}
            </p>
            <div data-name-rule className="mx-auto mt-8 h-px w-[min(24rem,60vw)] origin-center bg-ink/25" />
            <p data-name-sub className="label-mono mt-6 text-muted">
              {profile.title}
            </p>
          </div>
        </div>

        {/* Bottom bar: counter, progress, skip hint */}
        <div data-pre-fade className="relative flex items-end gap-6">
          <span ref={counter} className="font-display text-[clamp(3rem,7vw,6rem)] leading-none tabular-nums">
            000
          </span>
          <div className="mb-3 flex flex-1 flex-col gap-2">
            <div className="relative h-px bg-ink/15">
              <div ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
            </div>
            <div className="label-mono flex justify-between text-muted">
              <span>Building the exhibition</span>
              <span className="hidden sm:block">Press any key to skip</span>
            </div>
          </div>
        </div>
      </div>
      <noscript>
        <style>{".preloader{display:none!important}"}</style>
      </noscript>
    </div>
  );
}
