import {
  siAngular,
  siClaude,
  siDart,
  siDrizzle,
  siFlutter,
  siGit,
  siGithub,
  siMysql,
  siNextdotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

/**
 * Brand marks from simple-icons, keyed by the skill names in portfolio.ts.
 * `color` overrides brand colours that would be unreadable on the light theme.
 */
const ICONS: Record<string, { icon: SimpleIcon; color?: string }> = {
  "Next.js": { icon: siNextdotjs },
  "React.js": { icon: siReact, color: "#149eca" },
  React: { icon: siReact, color: "#149eca" },
  Angular: { icon: siAngular, color: "#dd0031" },
  TypeScript: { icon: siTypescript },
  "Tailwind CSS": { icon: siTailwindcss },
  Supabase: { icon: siSupabase, color: "#1fa971" },
  PostgreSQL: { icon: siPostgresql },
  MySQL: { icon: siMysql },
  Drizzle: { icon: siDrizzle, color: "#7a9a12" },
  Prisma: { icon: siPrisma },
  Flutter: { icon: siFlutter },
  Dart: { icon: siDart },
  Git: { icon: siGit },
  GitHub: { icon: siGithub },
  "Claude Code": { icon: siClaude },
};

/** Near-black brand colours read better as the theme's ink. */
function displayColor(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 40 ? "var(--color-ink)" : `#${hex}`;
}

export function techColor(name: string) {
  const entry = ICONS[name];
  if (!entry) return "var(--color-accent)";
  return entry.color ?? displayColor(entry.icon.hex);
}

/** Logo for a technology; tools without a brand mark get a monogram tile. */
export default function TechIcon({
  name,
  size = 24,
  mono = false,
  className,
}: {
  name: string;
  size?: number;
  /** Draw in currentColor instead of the brand colour. */
  mono?: boolean;
  className?: string;
}) {
  const entry = ICONS[name];
  if (!entry) {
    return (
      <span
        aria-hidden
        className={cn(
          "grid place-items-center rounded-md font-mono font-medium text-white bg-gradient-brand",
          className,
        )}
        style={{ width: size, height: size, fontSize: size * 0.42 }}
      >
        {name
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)}
      </span>
    );
  }
  return (
    <svg
      aria-hidden
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={mono ? "currentColor" : techColor(name)}
    >
      <path d={entry.icon.path} />
    </svg>
  );
}
