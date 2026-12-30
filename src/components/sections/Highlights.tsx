"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Briefcase, FolderGit2, Layers } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { projects } from "@/data/projects";
import { skills, timeline } from "@/data/portfolio";

type Stat = {
  icon: typeof Award;
  value: number;
  suffix?: string;
  label: string;
  note: string;
};

// Every figure is derived from the content already in the portfolio data.
const stats: Stat[] = [
  {
    icon: FolderGit2,
    value: projects.length,
    label: "Featured projects",
    note: "Learning, inventory, games & notarization",
  },
  {
    icon: Briefcase,
    value: timeline.filter((t) => t.type === "Experience").length,
    label: "Roles at Quanby Solutions",
    note: "Trainee → Junior → Software Engineer 1",
  },
  {
    icon: Layers,
    value: new Set(skills.flatMap((s) => s.items)).size,
    label: "Tools in the stack",
    note: "Frontend, backend, mobile & workflow",
  },
  {
    icon: Award,
    value: 1,
    suffix: "",
    label: "Dean's Lister — Top 1",
    note: "3rd year, BS Information Technology",
  },
];

function Counter({ value, prefix }: { value: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * value));
          if (t < 1) raf = window.requestAnimationFrame(tick);
        };
        setDisplay(0);
        raf = window.requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
    </span>
  );
}

export default function Highlights() {
  return (
    <section aria-label="Highlights" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            const isTop = stat.label.startsWith("Dean");
            return (
              <Reveal key={stat.label} delay={idx * 0.06} className="h-full">
                <SpotlightCard
                  tilt={4}
                  className="flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur-sm sm:p-5"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    {isTop ? (
                      <>
                        Top <Counter value={1} />
                      </>
                    ) : (
                      <Counter value={stat.value} prefix={stat.value < 10 ? "0" : undefined} />
                    )}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-ink">{stat.label}</p>
                  <p className="mt-1 hidden text-xs leading-relaxed text-muted sm:block">{stat.note}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
