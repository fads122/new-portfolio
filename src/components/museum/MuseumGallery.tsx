"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { EASE, MEDIA, registerGsap } from "@/lib/animations";
import { cn } from "@/lib/utils";
import ExhibitionLabel from "@/components/ui/ExhibitionLabel";
import ExhibitionArtwork from "./ExhibitionArtwork";
import ExhibitPlacard from "./ExhibitPlacard";

/**
 * Tablet / mobile / reduced-motion presentation of the exhibition:
 * natural vertical scrolling, large artworks, light parallax only.
 */
export default function MuseumGallery({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGsap();
    const mm = gsap.matchMedia(ref.current!);
    mm.add(MEDIA.motionOk, () => {
      gsap.utils.toArray<HTMLElement>("[data-exhibit]", ref.current).forEach((el) => {
        const frame = el.querySelector("[data-frame]");
        const art = el.querySelector("[data-art]");
        const info = el.querySelectorAll("[data-info]");
        gsap.fromTo(
          frame,
          { clipPath: "inset(12% 8% 12% 8%)", rotateX: 8 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            rotateX: 0,
            duration: 1.4,
            ease: EASE.reveal,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          },
        );
        gsap.fromTo(
          art,
          { scale: 1.15, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.fromTo(
          info,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: EASE.soft,
            scrollTrigger: { trigger: el, start: "top 65%", once: true },
          },
        );
      });
      gsap.fromTo(
        "[data-fade]",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, stagger: 0.1, duration: 1.1, scrollTrigger: { trigger: ref.current, start: "top 80%", once: true } },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="bg-ivory px-5 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
      <ExhibitionLabel room="Room 04" title="The main exhibition" />
      <h2 id="works-title" data-fade className="font-display mt-8 text-[clamp(3.5rem,15vw,8rem)] uppercase">
        Selected
        <br />
        <em className="italic">works.</em>
      </h2>
      <p data-fade className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ink/70">
        A collection of ideas transformed into digital experiences.
      </p>

      <ol className="mt-20 flex flex-col gap-28 md:mt-28 md:gap-40">
        {projects.map((p, i) => {
          const dark = p.exhibit === "cinematic";
          return (
            <li
              key={p.id}
              data-exhibit
              data-nav-theme={dark ? "dark" : undefined}
              className={cn(
                "relative [perspective:1200px]",
                dark && "-mx-5 bg-charcoal px-5 py-20 md:-mx-10 md:px-10 md:py-28",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "font-display text-outline pointer-events-none absolute -top-12 right-0 text-[38vw] leading-none md:-top-20 md:text-[26vw]",
                  dark ? "top-2 text-white/15 md:top-4" : "text-ink/15",
                  i % 2 === 1 && "left-0 right-auto",
                )}
              >
                {p.number}
              </span>

              <div
                data-frame
                className={cn(
                  "relative",
                  p.exhibit === "framed" && "bg-ink p-2.5 md:p-4",
                  p.exhibit === "layered" && "md:mr-[12%]",
                )}
              >
                <div className={cn(p.exhibit === "framed" && "bg-ivory p-4 md:p-8")}>
                  <div className="relative aspect-[16/11] overflow-hidden md:aspect-[16/10]">
                    <div data-art className="absolute inset-0">
                      <ExhibitionArtwork
                        project={p}
                        chrome={p.exhibit === "floating" || p.exhibit === "layered"}
                        className="h-full w-full"
                        sizes="100vw"
                      />
                    </div>
                  </div>
                </div>
                {p.exhibit === "layered" && (
                  <div className="absolute -bottom-10 -right-2 hidden w-[24%] rounded-[28px] bg-[#141414] p-2 shadow-2xl md:block md:-right-[14%]">
                    <div className="aspect-[9/19] overflow-hidden rounded-[20px]">
                      <ExhibitionArtwork project={p} className="h-full w-full" sizes="25vw" />
                    </div>
                  </div>
                )}
              </div>

              <div
                data-info
                className={cn(
                  "relative mt-8 md:mt-12 md:grid md:grid-cols-12",
                  dark && "[&_article]:bg-ivory [&_article]:p-6",
                )}
              >
                <ExhibitPlacard
                  project={p}
                  total={projects.length}
                  inline
                  className={cn("md:col-span-9", i % 2 === 1 && "md:col-start-4")}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
