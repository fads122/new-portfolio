import Reveal from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TechIcon from "@/components/ui/TechIcon";
import { skills } from "@/data/portfolio";

export default function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                03 · Technical Stack
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                Tools I ship with every day.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              A focused, production-tested stack spanning modern web interfaces, relational data
              layers, cross-platform mobile, and AI-assisted workflows.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skills.map((category, idx) => (
            <Reveal key={category.code} delay={idx * 0.06}>
              <SpotlightCard tilt={3} className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface/85 p-6 backdrop-blur-sm transition-colors hover:border-line-strong">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent-soft font-mono text-xs font-semibold text-accent">
                      {category.code}
                    </span>
                    <span className="font-mono text-[11px] text-faint">
                      {category.items.length} {category.items.length === 1 ? "tool" : "tools"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{category.note}</p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-xs font-medium text-ink transition-transform duration-150 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft"
                    >
                      <TechIcon name={item} size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
