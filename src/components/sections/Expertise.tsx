import { skills } from "@/data/portfolio";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

/** Room 03 — the tool archive: technologies catalogued like museum holdings. */
export default function Expertise() {
  const total = skills.reduce((n, c) => n + c.items.length, 0);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative bg-ivory px-5 py-28 md:px-10 md:py-40"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ExhibitionLabel room="Room 03" title="Technical expertise" />
          <RevealText
            id="expertise-title"
            lines={["The tool", "_archive._"]}
            lineClassNames={["", "pl-[10vw]"]}
            className="font-display mt-8 text-[clamp(3rem,9vw,8.5rem)] uppercase"
          />
        </Reveal>
        <Reveal className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
          <p data-fade className="text-[0.95rem] leading-relaxed text-ink/70">
            The instruments behind the work — catalogued by discipline. A living collection, refined
            with every project rather than measured in percentages.
          </p>
          <p data-fade className="label-mono text-muted">
            {skills.length} collections · {total} holdings
          </p>
        </Reveal>
      </div>

      <div className="mt-20 border-t border-ink/20 md:mt-28">
        {skills.map((cat) => (
          <Reveal
            key={cat.code}
            stagger={0.05}
            y={40}
            className="grid grid-cols-1 gap-6 border-b border-ink/20 py-10 md:grid-cols-12 md:gap-10 md:py-14"
          >
            <div data-fade className="md:col-span-3">
              <p className="label-mono text-bronze">Collection {cat.code}</p>
              <h3 className="font-display mt-3 text-4xl md:text-5xl">{cat.name}</h3>
              <p className="label-mono mt-3 text-muted">{cat.note}</p>
            </div>
            <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3 md:col-span-9 md:gap-x-12">
              {cat.items.map((item, i) => (
                <li key={item} data-fade className="group relative">
                  <span className="label-mono absolute -top-3 left-0 text-[9px] text-muted transition-colors duration-500 group-hover:text-bronze">
                    {cat.code}.{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display inline-block text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.05] transition-[transform,color] duration-700 ease-[var(--ease-museum)] group-hover:translate-x-2 group-hover:text-bronze group-hover:italic">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
