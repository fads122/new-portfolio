"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

type Line = { kind: "cmd" | "out" | "accent"; text: string };

const LINES: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: profile.fullName },
  { kind: "cmd", text: "cat role.txt" },
  { kind: "accent", text: profile.title },
  { kind: "cmd", text: "ls ./stack" },
  { kind: "out", text: "next.js  angular  typescript  supabase" },
  { kind: "cmd", text: "git log --oneline career" },
  { kind: "out", text: "2026  Software Engineer 1 · Quanby" },
  { kind: "out", text: "2025  Junior Software Engineer · Quanby" },
  { kind: "out", text: "2025  BS Information Technology · DWCL" },
];

/** Small terminal window that types out a profile summary, then loops. */
export default function TerminalCard() {
  const [shown, setShown] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => {
        setShown(LINES);
        setDone(true);
      }, 0);
      return () => window.clearTimeout(id);
    }

    let cancelled = false;
    let timer = 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const run = async () => {
      while (!cancelled) {
        setShown([]);
        setDone(false);
        await wait(500);
        for (const line of LINES) {
          if (cancelled) return;
          if (line.kind === "cmd") {
            for (let i = 1; i <= line.text.length; i++) {
              if (cancelled) return;
              setTyping(line.text.slice(0, i));
              await wait(45);
            }
            await wait(220);
            setTyping("");
          } else {
            await wait(160);
          }
          setShown((prev) => [...prev, line]);
          await wait(line.kind === "cmd" ? 80 : 260);
        }
        setDone(true);
        await wait(7000);
      }
    };

    // Only animate while the card is on screen.
    let started = false;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !started) {
        started = true;
        void run();
      }
    });
    if (ref.current) observer.observe(ref.current);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-line bg-surface/85 text-left shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur-md dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]"
    >
      <div className="flex items-center justify-between border-b border-line bg-subtle/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="font-mono text-[11px] text-faint">chan@portfolio — zsh</span>
        <span className="w-10" aria-hidden="true" />
      </div>

      <div
        className="min-h-[236px] px-4 py-3.5 font-mono text-[12px] leading-[1.75] sm:text-[13px]"
        aria-label="Terminal summary of Christian Montesor's profile"
      >
        {shown.map((line, i) =>
          line.kind === "cmd" ? (
            <div key={i} className="text-ink">
              <span className="text-emerald-600 dark:text-emerald-400">➜</span>{" "}
              <span className="text-accent">~</span> {line.text}
            </div>
          ) : (
            <div
              key={i}
              className={line.kind === "accent" ? "font-medium text-accent" : "text-muted"}
            >
              {line.text}
            </div>
          ),
        )}
        {!done && (
          <div className="text-ink">
            <span className="text-emerald-600 dark:text-emerald-400">➜</span>{" "}
            <span className="text-accent">~</span> {typing}
            <span className="terminal-caret ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-accent" />
          </div>
        )}
        {done && (
          <div className="text-ink">
            <span className="text-emerald-600 dark:text-emerald-400">➜</span>{" "}
            <span className="text-accent">~</span>
            <span className="terminal-caret ml-1 inline-block h-[1em] w-[7px] translate-y-[2px] bg-accent" />
          </div>
        )}
      </div>
    </div>
  );
}
