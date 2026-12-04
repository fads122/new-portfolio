"use client";

import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";
import { navItems, profile } from "@/data/portfolio";
import { getNavOverride, subscribeNavOverride } from "@/lib/navTheme";
import { scrollToTarget, startScroll, stopScroll } from "@/lib/scroll";
import { cn, initials, pad } from "@/lib/utils";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Active section: whichever nav section crosses the middle of the viewport.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Colour theme: dark sections (data-nav-theme="dark") under the top band flip
  // the bar to ivory. Cheaper than mix-blend-mode, which re-composites every frame.
  const [onDark, setOnDark] = useState(false);
  const override = useSyncExternalStore(subscribeNavOverride, getNavOverride, () => null);
  useEffect(() => {
    const dark = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) dark.add(e.target);
          else dark.delete(e.target);
        }
        setOnDark(dark.size > 0);
      },
      { rootMargin: "0px 0px -94% 0px" },
    );
    document.querySelectorAll('[data-nav-theme="dark"]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const light = override ? override === "dark" : onDark;

  useEffect(() => {
    if (!open) return;
    stopScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
    };
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    // Release the menu's scroll lock now; the effect cleanup would run too late.
    startScroll();
    scrollToTarget(`#${id}`);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          light ? "text-ivory" : "text-ink",
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex items-center justify-between px-5 py-5 md:px-10 md:py-7"
        >
          <a
            href="#home"
            onClick={(e) => go(e, "home")}
            className="group flex items-center gap-3"
            aria-label={`${profile.name} — back to entrance`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-current/50 font-display text-[15px] leading-none transition-colors duration-500 group-hover:bg-current/10">
              {initials(profile.name)}
            </span>
            <span className="label-mono hidden sm:block">
              {profile.name}
              <span className="block opacity-60">Digital Museum</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => go(e, item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "label-mono group relative flex items-baseline gap-1.5 py-2 transition-opacity duration-500",
                    active === item.id ? "opacity-100" : "opacity-55 hover:opacity-100",
                  )}
                >
                  <span className="text-[9px] opacity-60">{pad(i + 1)}</span>
                  {item.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-700 ease-[var(--ease-museum)]",
                      active === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="label-mono flex h-11 items-center gap-3 lg:hidden"
          >
            Menu
            <span className="flex w-6 flex-col gap-1.5" aria-hidden>
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 self-end bg-current" />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-charcoal text-ivory transition-[clip-path] duration-700 ease-[var(--ease-curtain)] lg:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
        )}
        inert={!open}
      >
        <div className="flex items-center justify-between px-5 py-5 md:px-10 md:py-7">
          <span className="label-mono text-ivory/60">Floor plan</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="label-mono h-11 px-1"
          >
            Close
          </button>
        </div>
        <ul className="flex flex-1 flex-col justify-center gap-1 px-5 md:px-10">
          {navItems.map((item, i) => (
            <li key={item.id} className="border-b border-ivory/10">
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                className="flex items-baseline justify-between py-3"
              >
                <span
                  className={cn(
                    "font-display text-[clamp(2.75rem,11vw,5rem)] uppercase transition-colors",
                    active === item.id ? "text-bronze-light italic" : "text-ivory",
                  )}
                >
                  {item.label}
                </span>
                <span className="label-mono text-ivory/40">Room {pad(i + 1)}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="label-mono flex justify-between px-5 pb-8 text-ivory/50 md:px-10">
          <span>{profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </>
  );
}
