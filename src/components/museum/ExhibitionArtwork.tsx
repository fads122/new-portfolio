import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
  className?: string;
  /** Wrap in a browser window frame. */
  chrome?: boolean;
  sizes?: string;
  priority?: boolean;
};

/**
 * Shows the project's image when one is configured, otherwise a generated
 * CSS artwork from `project.artwork`. Sized with container units so it
 * scales correctly inside 3D panels and flat layouts alike.
 */
export default function ExhibitionArtwork({ project, className, chrome = false, sizes, priority }: Props) {
  const art = project.image ? (
    <Image
      src={project.image}
      alt={project.imageAlt ?? `${project.title} — project preview`}
      fill
      sizes={sizes ?? "(min-width: 1024px) 70vw, 100vw"}
      className="object-cover"
      priority={priority}
    />
  ) : (
    <GeneratedArtwork project={project} />
  );

  if (!chrome) {
    return <div className={cn("@container relative overflow-hidden", className)}>{art}</div>;
  }

  return (
    <div className={cn("browser", className)}>
      <div className="browser-bar" aria-hidden>
        <i />
        <i />
        <i />
        <span className="ml-3 truncate rounded-full bg-black/[0.05] px-3 py-1 font-mono text-[10px] tracking-wide text-black/45">
          {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, "") : `${project.id}.example`}
        </span>
      </div>
      <div className="@container relative flex-1 overflow-hidden">{art}</div>
    </div>
  );
}

function GeneratedArtwork({ project }: { project: Project }) {
  const [bg, ink, accent] = project.artwork.palette;
  const { motif, headline } = project.artwork;

  return (
    <div
      role="img"
      aria-label={`${project.title} — artwork placeholder`}
      className="absolute inset-0 overflow-hidden"
      style={{ background: bg, color: ink }}
    >
      {motif === "grid" && <GridMotif headline={headline} accent={accent} number={project.number} />}
      {motif === "type" && <TypeMotif headline={headline} accent={accent} number={project.number} />}
      {motif === "waves" && <WavesMotif headline={headline} accent={accent} number={project.number} />}
      {motif === "orbit" && <OrbitMotif headline={headline} accent={accent} number={project.number} />}
    </div>
  );
}

type MotifProps = { headline: string; accent: string; number: string };

function MetaRow({ number, label }: { number: string; label: string }) {
  return (
    <div className="absolute inset-x-[4cqw] top-[3.5cqw] flex justify-between font-mono text-[1.25cqw] uppercase tracking-[0.2em] opacity-70">
      <span>Nº {number}</span>
      <span>{label}</span>
      <span className="hidden @[400px]:inline">Index · About · Contact</span>
    </div>
  );
}

/** Swiss editorial poster: grid, oversized serif, accent disc. */
function GridMotif({ headline, accent, number }: MotifProps) {
  return (
    <>
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px)",
          backgroundSize: "16.666% 100%",
        }}
      />
      <MetaRow number={number} label="Case study" />
      <div
        className="absolute right-[9cqw] top-[16cqw] aspect-square w-[24cqw] rounded-full"
        style={{ background: accent }}
      />
      <div className="absolute right-[9cqw] top-[16cqw] aspect-square w-[24cqw] translate-x-[6cqw] translate-y-[4cqw] rounded-full border border-current opacity-40" />
      <p className="absolute bottom-[5cqw] left-[4cqw] font-display text-[17cqw] leading-[0.8]">
        {headline}
        <span style={{ color: accent }}>.</span>
      </p>
      <p className="absolute bottom-[6cqw] right-[4cqw] max-w-[22cqw] font-sans text-[1.3cqw] leading-snug opacity-70">
        A generated study for this exhibit.
      </p>
    </>
  );
}

/** Dark typographic piece: outlined repeated words. */
function TypeMotif({ headline, accent, number }: MotifProps) {
  return (
    <>
      <MetaRow number={number} label="Typography" />
      <div className="absolute inset-x-0 top-[12cqw] flex flex-col items-center gap-[0.5cqw] font-display uppercase leading-[0.82]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn("text-[15cqw] whitespace-nowrap", i === 1 ? "" : "text-outline opacity-50")}
            style={i === 1 ? { color: accent } : undefined}
          >
            {headline} {headline}
          </span>
        ))}
      </div>
      <div className="absolute bottom-[4cqw] left-[4cqw] h-px w-[30cqw] bg-current opacity-40" />
      <p className="absolute bottom-[3cqw] right-[4cqw] font-mono text-[1.2cqw] uppercase tracking-[0.2em] opacity-60">
        Specimen — Regular / Italic
      </p>
    </>
  );
}

/** Layered bands: a calm data-visual landscape. */
function WavesMotif({ headline, accent, number }: MotifProps) {
  return (
    <>
      <MetaRow number={number} label="Dashboard" />
      <svg
        viewBox="0 0 400 220"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[70%] w-full"
        aria-hidden
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M0 ${120 + i * 18} C 80 ${70 + i * 22}, 140 ${170 - i * 6}, 220 ${110 + i * 14} S 360 ${60 + i * 20}, 400 ${100 + i * 16} L400 220 L0 220 Z`}
            fill={i === 2 ? accent : "currentColor"}
            opacity={i === 2 ? 0.85 : 0.08 + i * 0.05}
          />
        ))}
      </svg>
      <div className="absolute left-[4cqw] top-[12cqw]">
        <p className="font-display text-[12cqw] leading-[0.85]">{headline}</p>
        <div className="mt-[2.5cqw] flex gap-[3cqw] font-mono text-[1.3cqw] uppercase tracking-[0.15em]">
          {["Latency", "Uptime", "Requests"].map((k) => (
            <div key={k}>
              <span className="opacity-50">{k}</span>
              <div className="mt-[0.6cqw] h-[0.35cqw] w-[9cqw] bg-current opacity-30" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/** Dark cosmic piece: concentric orbits around a lit sphere. */
function OrbitMotif({ headline, accent, number }: MotifProps) {
  return (
    <>
      <MetaRow number={number} label="Featured" />
      <div className="absolute left-[62%] top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[52, 40, 29, 19].map((s, i) => (
          <div
            key={s}
            className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-current"
            style={{ width: `${s}cqw`, opacity: 0.1 + i * 0.06 }}
          />
        ))}
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[12cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 30%, #fff8ee 0%, ${accent} 38%, #2a1c10 100%)`,
            boxShadow: `0 0 12cqw ${accent}55`,
          }}
        />
        <div
          className="absolute aspect-square w-[2cqw] rounded-full"
          style={{ background: accent, left: "18cqw", top: "-14cqw" }}
        />
      </div>
      <p className="absolute bottom-[5cqw] left-[4cqw] font-display text-[14cqw] italic leading-[0.8]">
        {headline}
      </p>
      <p className="absolute bottom-[6cqw] right-[4cqw] font-mono text-[1.2cqw] uppercase tracking-[0.2em] opacity-60">
        Interactive · Featured piece
      </p>
    </>
  );
}
