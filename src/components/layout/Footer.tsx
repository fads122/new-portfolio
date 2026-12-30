"use client";

import { ArrowUp } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import LocalClock from "@/components/ui/LocalClock";
import { profile, socials } from "@/data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line bg-paper/40 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <BrandMark size={32} />
          <div className="text-sm">
            <p className="font-display font-semibold text-ink">{profile.name}</p>
            <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-faint">
              <span>{profile.location}</span>
              <span aria-hidden="true">·</span>
              <LocalClock className="inline-flex items-center gap-1" />
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-ink"
          >
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-line-strong"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
