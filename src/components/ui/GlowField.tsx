import { cn } from "@/lib/utils";

type Tone = "accent" | "violet" | "cyan";

export type Glow = {
  tone: Tone;
  /** Centre position, as CSS lengths relative to the section (e.g. "80%"). */
  x: string;
  y: string;
  /** Diameter, e.g. "48rem" or "60vw". */
  size: string;
  opacity?: number;
};

/**
 * Soft brand-colour light behind a section. Static radial gradients only:
 * no blur filters or animation, so they cost nothing while scrolling.
 */
export default function GlowField({ glows, className }: { glows: Glow[]; className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {glows.map((g, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: g.x,
            top: g.y,
            width: g.size,
            height: g.size,
            translate: "-50% -50%",
            opacity: g.opacity ?? 0.16,
            background: `radial-gradient(circle, var(--color-${g.tone}) 0%, transparent 68%)`,
          }}
        />
      ))}
    </div>
  );
}
