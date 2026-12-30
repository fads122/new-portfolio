import TechIcon from "@/components/ui/TechIcon";
import { skills } from "@/data/portfolio";

const tools = Array.from(new Set(skills.flatMap((s) => s.items)));

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee">
      <div className={reverse ? "marquee-track marquee-track-reverse" : "marquee-track"}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee-group" aria-hidden={copy === 1 ? "true" : undefined}>
            {items.map((item) => (
              <li
                key={item}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2 text-sm font-medium text-ink backdrop-blur-sm"
              >
                <TechIcon name={item} size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two infinite tech-logo tickers moving in opposite directions. */
export default function TechMarquee() {
  const reversed = [...tools].reverse();
  return (
    <section aria-label="Technologies I work with" className="relative border-y border-line py-6 sm:py-8">
      <div className="flex flex-col gap-3">
        <Row items={tools} />
        <Row items={reversed} reverse />
      </div>
    </section>
  );
}
