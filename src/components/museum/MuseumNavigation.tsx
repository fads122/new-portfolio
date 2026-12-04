"use client";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type Props = {
  projects: Project[];
  active: number;
  onSelect: (index: number) => void;
};

/** Floor-plan style list of exhibits; jumps the camera to a room. */
export default function MuseumNavigation({ projects, active, onSelect }: Props) {
  return (
    <nav aria-label="Exhibits" className="pointer-events-auto">
      <p className="label-mono mb-4 text-right opacity-60">Floor plan</p>
      <ol className="flex flex-col items-end gap-1">
        {projects.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={active === i ? "step" : undefined}
              className={cn(
                "label-mono group flex items-center gap-3 py-1.5 transition-opacity duration-500",
                active === i ? "opacity-100" : "opacity-45 hover:opacity-90",
              )}
            >
              <span
                className={cn(
                  "max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-700 ease-[var(--ease-museum)] group-hover:max-w-[16rem]",
                  active === i && "max-w-[16rem]",
                )}
              >
                {p.title}
              </span>
              <span
                aria-hidden
                className={cn(
                  "h-px bg-current transition-[width] duration-700 ease-[var(--ease-museum)]",
                  active === i ? "w-10" : "w-4",
                )}
              />
              <span>{p.number}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
