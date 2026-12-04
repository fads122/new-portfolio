import { ArrowUpRight } from "lucide-react";
import { profile, socials } from "@/data/portfolio";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";

/** Room 07 — the final room. */
export default function ContactExhibition() {
  const { contact, availability, email } = profile;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-charcoal px-5 pb-16 pt-28 text-ivory md:px-10 md:pt-40"
    >
      {/* The exit: a lit doorway at the end of the gallery */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [perspective:900px]">
        <div
          className="absolute bottom-0 left-1/2 h-[78%] w-[min(46rem,70vw)] -translate-x-1/2 rounded-t-full border border-ivory/10"
          style={{ background: "linear-gradient(to bottom, rgb(242 240 233 / 0.06), rgb(195 148 102 / 0.10))" }}
        />
        <div className="absolute bottom-0 left-1/2 h-[60%] w-[min(30rem,50vw)] -translate-x-1/2 rounded-t-full border border-ivory/[0.07]" />
        <div className="absolute bottom-0 left-1/2 h-40 w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_bottom,rgb(195_148_102/0.25),transparent_70%)]" />
      </div>

      <div className="relative">
        <Reveal>
          <ExhibitionLabel room="Room 07" title="The final room" tone="dark" />
        </Reveal>

        <RevealText
          id="contact-title"
          lines={[contact.title[0], `_${contact.title[1]}_`]}
          lineClassNames={["", "pl-[6vw] text-bronze-light"]}
          className="font-display mt-10 text-[clamp(3.4rem,11vw,11rem)] uppercase"
        />

        <Reveal className="mt-16 grid grid-cols-1 gap-12 md:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p data-fade className="max-w-md text-lg leading-relaxed text-ivory/70">
              {contact.text}
            </p>
            <a
              data-fade
              href={`mailto:${email}`}
              className="group mt-10 inline-flex items-center gap-5"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-ivory text-ink transition-transform duration-700 ease-[var(--ease-museum)] group-hover:rotate-45 md:h-20 md:w-20">
                <ArrowUpRight size={22} strokeWidth={1.25} />
              </span>
              <span className="font-display link-underline text-[clamp(1.6rem,4vw,3rem)] leading-tight">
                {email}
              </span>
            </a>
            <p data-fade className="label-mono mt-10 flex items-center gap-3 text-ivory/70">
              <span className="relative flex h-2.5 w-2.5">
                {availability.open && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bronze-light opacity-60 motion-reduce:hidden" />
                )}
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${availability.open ? "bg-bronze-light" : "bg-ivory/30"}`}
                />
              </span>
              {availability.label}
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p data-fade className="label-mono text-ivory/45">
              Elsewhere
            </p>
            <ul className="mt-4 border-t border-ivory/15">
              {socials.map((s) => (
                <li key={s.label} data-fade className="border-b border-ivory/15">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="font-display text-3xl transition-transform duration-700 ease-[var(--ease-museum)] group-hover:translate-x-2 md:text-4xl">
                      {s.label}
                    </span>
                    <span className="flex items-center gap-4">
                      {s.handle && <span className="label-mono hidden text-ivory/45 sm:inline">{s.handle}</span>}
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.25}
                        className="transition-transform duration-500 ease-[var(--ease-museum)] group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
