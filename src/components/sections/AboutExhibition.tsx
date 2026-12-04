import Image from "next/image";
import { profile } from "@/data/portfolio";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import GlowField from "@/components/ui/GlowField";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

/** Room 02 — the artist behind the code. */
export default function AboutExhibition() {
  const { about } = profile;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-paper-deep px-5 py-28 md:px-10 md:py-40"
    >
      <GlowField
        glows={[
          { tone: "accent", x: "18%", y: "30%", size: "46rem", opacity: 0.16 },
          { tone: "cyan", x: "92%", y: "85%", size: "40rem", opacity: 0.12 },
        ]}
      />
      <div aria-hidden className="arch-grid pointer-events-none absolute inset-0 opacity-70" />

      <Reveal className="relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Portrait */}
        <figure className="lg:col-span-5">
          <div className="relative">
            {/* Offset frame line */}
            <div aria-hidden className="bg-gradient-brand absolute -right-3 -top-3 h-full w-full rounded-[1.75rem] opacity-90 md:-right-5 md:-top-5" />
            <Parallax className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-night" speed={10}>
              {profile.portrait ? (
                <Image
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[50%_35%]"
                />
              ) : (
                <PortraitPlaceholder />
              )}
              {/* Soft brand tint at the base of the frame */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,rgb(54_87_255/0.18),transparent)]"
              />
            </Parallax>
            <span className="label-mono absolute -left-1 bottom-6 origin-bottom-left -rotate-90 text-muted md:-left-3">
              Plate II
            </span>
          </div>
          <figcaption data-fade className="label-mono mt-6 flex justify-between gap-6 text-muted">
            <span>
              <span className="text-ink">Fig. 02</span> — The developer
            </span>
            <span>{profile.portrait ? "Photograph" : "Replace via portfolio.ts"}</span>
          </figcaption>
        </figure>

        {/* Text */}
        <div className="flex flex-col lg:col-span-6 lg:col-start-7 lg:pt-10">
          <ExhibitionLabel room="Room 02" title="The artist behind the code" />
          <RevealText
            id="about-title"
            lines={[about.title[0], `_${about.title[1]}_`]}
            className="font-display mt-8 text-[clamp(2.75rem,6vw,5.75rem)]"
          />

          <div className="mt-12 space-y-5 text-[1.0625rem] leading-relaxed text-ink/80 md:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i} data-fade className={i === 0 ? "font-display text-[1.9rem] leading-tight text-ink md:text-[2.4rem]" : ""}>
                {p}
              </p>
            ))}
            <p data-fade className="text-[0.95rem] text-muted">
              {about.background}
            </p>
          </div>

          <ol className="mt-14 grid grid-cols-1 gap-px border-y border-ink/15 sm:grid-cols-3">
            {about.principles.map((pr, i) => (
              <li key={pr.title} data-fade className="py-6 sm:pr-6">
                <span className="label-mono text-accent">P.{String(i + 1).padStart(2, "0")}</span>
                <p className="font-display mt-3 text-2xl leading-none">{pr.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{pr.text}</p>
              </li>
            ))}
          </ol>

          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {about.facts.map((f) => (
              <div key={f.label} data-fade>
                <dt className="label-mono text-muted">{f.label}</dt>
                <dd className="mt-2 text-sm">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

/** Abstract silhouette used until a real portrait is configured. */
function PortraitPlaceholder() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#334155,#0b1120_70%)]">
      <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="pp-light" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#8ea2ff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#8ea2ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="205" cy="200" rx="78" ry="96" fill="#1e293b" />
        <path d="M60 500 C 70 360, 130 320, 205 318 C 280 320, 340 360, 350 500 Z" fill="#1e293b" />
        <ellipse cx="185" cy="185" rx="78" ry="96" fill="none" stroke="url(#pp-light)" strokeWidth="1.5" />
        <path d="M40 500 C 50 360, 110 320, 185 318" fill="none" stroke="url(#pp-light)" strokeWidth="1.5" />
        <line x1="0" y1="130" x2="400" y2="130" stroke="#fff" strokeOpacity="0.08" />
        <line x1="290" y1="0" x2="290" y2="500" stroke="#fff" strokeOpacity="0.08" />
      </svg>
      <span className="label-mono absolute left-5 top-5 text-paper/50">Portrait — placeholder</span>
    </div>
  );
}
