"use client";

import { useEffect, useRef } from "react";
import TechIcon from "@/components/ui/TechIcon";
import { skills } from "@/data/portfolio";

const tools = Array.from(new Set(skills.flatMap((s) => s.items)));

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee">
      <div className={reverse ? "marquee-track marquee-track-reverse" : "marquee-track"}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee-group" aria-hidden={copy === 1 ? "true" : undefined}>
            {items.map((item) => (
              <li
                key={item}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink"
              >
                <TechIcon name={item} size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two infinite tech-logo tickers moving in opposite directions. */
export default function TechMarquee() {
  const reversed = [...tools].reverse();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.classList.toggle("is-offscreen", !entry.isIntersecting),
      { rootMargin: "80px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Technologies I work with"
      className="relative border-y border-line py-6 sm:py-8"
    >
      <div className="flex flex-col gap-3">
        <Row items={tools} />
        <Row items={reversed} reverse />
      </div>
    </section>
  );
}
