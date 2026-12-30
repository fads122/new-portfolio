import type { SimpleIcon } from "simple-icons";
import {
  siAngular,
  siClaude,
  siDart,
  siDrizzle,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGreensock,
  siJavascript,
  siMysql,
  siNextdotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siWebrtc,
  siZod,
} from "simple-icons";
import { cn } from "@/lib/utils";

const ICONS: Record<string, { icon: SimpleIcon; color?: string }> = {
  "Next.js": { icon: siNextdotjs },
  "React.js": { icon: siReact, color: "#0284C7" },
  Angular: { icon: siAngular, color: "#DD0031" },
  TypeScript: { icon: siTypescript },
  JavaScript: { icon: siJavascript, color: "#D97706" },
  "Tailwind CSS": { icon: siTailwindcss },
  Supabase: { icon: siSupabase, color: "#1FA971" },
  PostgreSQL: { icon: siPostgresql },
  MySQL: { icon: siMysql },
  Drizzle: { icon: siDrizzle, color: "#65A30D" },
  Prisma: { icon: siPrisma },
  Flutter: { icon: siFlutter },
  Dart: { icon: siDart },
  Git: { icon: siGit },
  GitHub: { icon: siGithub },
  "Claude Code": { icon: siClaude },
  GSAP: { icon: siGreensock, color: "#16A34A" },
  Zod: { icon: siZod },
  Firebase: { icon: siFirebase, color: "#EA580C" },
  "Upstash Redis": { icon: siRedis, color: "#DC2626" },
  WebRTC: { icon: siWebrtc },
};

function displayColor(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 45 ? "currentColor" : `#${hex}`;
}

export default function TechIcon({
  name,
  size = 16,
  mono = false,
  className,
}: {
  name: string;
  size?: number;
  mono?: boolean;
  className?: string;
}) {
  const entry = ICONS[name];
  if (!entry) {
    const initials = name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <span
        aria-hidden="true"
        className={cn(
          "inline-grid shrink-0 place-items-center rounded font-mono font-semibold text-white bg-gradient-brand",
          className,
        )}
        style={{ width: size, height: size, fontSize: Math.max(8, size * 0.44) }}
      >
        {initials}
      </span>
    );
  }

  return (
    <svg
      aria-hidden="true"
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      fill={mono ? "currentColor" : (entry.color ?? displayColor(entry.icon.hex))}
    >
      <path d={entry.icon.path} />
    </svg>
  );
}
