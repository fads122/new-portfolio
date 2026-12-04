import type { CSSProperties } from "react";
import { skills } from "@/data/portfolio";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import GlowField from "@/components/ui/GlowField";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import TechIcon, { techColor } from "@/components/ui/TechIcon";

/** Room 03 — the tool archive: technologies catalogued like museum holdings. */
export default function Expertise() {
  const total = skills.reduce((n, c) => n + c.items.length, 0);

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative overflow-hidden bg-paper px-5 py-28 md:px-10 md:py-40"
    >
      <GlowField
        glows={[
          { tone: "violet", x: "88%", y: "12%", size: "44rem", opacity: 0.14 },
          { tone: "cyan", x: "6%", y: "70%", size: "38rem", opacity: 0.1 },
        ]}
      />

      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ExhibitionLabel room="Room 03" title="Technical expertise" />
          <RevealText
            id="expertise-title"
            lines={["The tool", "_archive._"]}
            lineClassNames={["", "pl-[10vw]"]}
            className="font-display mt-8 text-[clamp(2.75rem,7.5vw,7.5rem)]"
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

      <div className="relative mt-20 border-t border-ink/15 md:mt-28">
        {skills.map((cat) => (
          <Reveal
            key={cat.code}
            stagger={0.05}
            y={40}
            className="grid grid-cols-1 gap-8 border-b border-ink/15 py-10 md:grid-cols-12 md:gap-10 md:py-14"
          >
            <div data-fade className="md:col-span-3">
              <p className="label-mono text-accent">Collection {cat.code}</p>
              <h3 className="font-display mt-3 text-3xl md:text-4xl">{cat.name}</h3>
              <p className="label-mono mt-3 text-muted">{cat.note}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-9 lg:grid-cols-5">
              {cat.items.map((item, i) => (
                <li key={item} data-fade>
                  <div
                    className="group relative flex h-full flex-col justify-between gap-8 rounded-2xl border border-ink/10 bg-white/75 p-5 transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-museum)] hover:-translate-y-1 hover:border-[color:var(--brand)] hover:shadow-[0_24px_48px_-28px_var(--brand)]"
                    style={{ "--brand": techColor(item) } as CSSProperties}
                  >
                    <div className="flex items-start justify-between">
                      <TechIcon name={item} size={30} />
                      <span className="label-mono text-[9px] text-muted">
                        {cat.code}.{String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="font-display text-xl leading-tight tracking-[-0.02em] md:text-2xl">
                      {item}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
