"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTarget } from "@/lib/scroll";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0, { duration: 2.2 })}
      className="label-mono group flex items-center gap-3 self-start text-ivory/80 transition-colors hover:text-ivory md:self-auto"
    >
      Return to entrance
      <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-ivory/30 transition-colors duration-500 group-hover:border-ivory">
        <ArrowUp
          size={15}
          strokeWidth={1.25}
          className="transition-transform duration-500 ease-[var(--ease-museum)] group-hover:-translate-y-1"
        />
      </span>
    </button>
  );
}
