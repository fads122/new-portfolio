import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-accent uppercase">02 · About</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            {profile.about.title[0]}{" "}
            <span className="text-gradient-brand">{profile.about.title[1]}</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Portrait & Facts */}
          <Reveal className="lg:col-span-5">
            <div className="group overflow-hidden rounded-2xl border border-line bg-surface/85 p-3 backdrop-blur-sm transition-colors hover:border-line-strong">
              {profile.portrait && (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-subtle">
                  <Image
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    priority={false}
                  />
                </div>
              )}

              <div className="mt-3 flex items-center justify-between px-1.5 font-mono text-[11px] text-faint">
                <span>FIG. 01 — {profile.shortName.toUpperCase()}</span>
                <span>{profile.location.toUpperCase()}</span>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
              {profile.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface/85 px-4 py-3 backdrop-blur-sm transition-colors hover:border-line-strong"
                >
                  <dt className="font-mono text-[11px] tracking-wider text-faint uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-xs font-semibold text-ink sm:text-sm">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Bio & Engineering Principles */}
          <div className="space-y-8 lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-4 text-base leading-relaxed text-muted">
                <p className="font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
                  {profile.about.paragraphs[0]}
                </p>
                {profile.about.paragraphs.slice(1).map((p, i) => (
                  <p key={i} className="text-[15px] leading-relaxed sm:text-base">
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-line border-l-2 border-l-accent bg-subtle/70 p-5">
                <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
                  Background
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {profile.about.background}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div>
                <h3 className="font-mono text-[11px] tracking-widest text-faint uppercase">
                  Engineering Principles
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {profile.about.principles.map((principle, idx) => (
                    <div
                      key={principle.title}
                      className="rounded-xl border border-line bg-surface/85 p-4 backdrop-blur-sm transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
                    >
                      <span className="font-mono text-xs font-medium text-accent">
                        0{idx + 1}
                      </span>
                      <h4 className="mt-2 font-display text-base font-semibold text-ink">
                        {principle.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {principle.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
