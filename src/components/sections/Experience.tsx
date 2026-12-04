import { timeline } from "@/data/portfolio";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

/** Room 06 — the chronology. Entries come from src/data/portfolio.ts. */
export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative bg-ivory px-5 py-28 md:px-10 md:py-40"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ExhibitionLabel room="Room 06" title="Career timeline" />
          <RevealText
            id="experience-title"
            lines={["The", "_chronology._"]}
            lineClassNames={["", "pl-[8vw]"]}
            className="font-display mt-8 text-[clamp(3rem,8.5vw,8rem)] uppercase"
          />
        </Reveal>
        <Reveal className="flex items-end lg:col-span-4 lg:col-start-9">
          <p data-fade className="text-[0.95rem] leading-relaxed text-ink/70">
            Experience, education and milestones, most recent first.
          </p>
        </Reveal>
      </div>

      <Reveal as="ol" stagger={0.1} className="mt-20 border-t border-ink/20 md:mt-28">
        {timeline.map((entry, i) => (
          <li
            key={i}
            data-fade
            className="group grid grid-cols-1 gap-3 border-b border-ink/20 py-8 transition-colors duration-700 hover:bg-ivory-deep/70 md:grid-cols-12 md:gap-8 md:px-4 md:py-10"
          >
            <p className="label-mono text-muted md:col-span-2 md:pt-3">{entry.period}</p>
            <div className="md:col-span-5">
              <h3 className="font-display text-4xl leading-none transition-transform duration-700 ease-[var(--ease-museum)] group-hover:translate-x-2 md:text-5xl">
                {entry.title}
              </h3>
              <p className="mt-3 text-sm text-ink/70">{entry.organization}</p>
            </div>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-ink/65 md:col-span-4 md:pt-2">
              {entry.description}
            </p>
            <p className="label-mono text-bronze md:col-span-1 md:pt-3 md:text-right">{entry.type}</p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
