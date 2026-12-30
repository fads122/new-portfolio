"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";
import { navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Only user-initiated toggles animate; the initial theme is set by the layout script.
let themeRequest = 0;
let requestedDark: boolean | null = null;
let activeThemeTransition: ViewTransition | null = null;
let fallbackTimer: number | undefined;

function toggleColorTheme() {
  const root = document.documentElement;
  const id = ++themeRequest;
  const currentDark = requestedDark ?? root.classList.contains("dark");
  const nextDark = !currentDark;
  requestedDark = nextDark;

  try {
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  } catch {
    // ignore storage restrictions
  }

  const apply = () => {
    if (id === themeRequest) root.classList.toggle("dark", nextDark);
  };

  window.clearTimeout(fallbackTimer);
  fallbackTimer = undefined;
  root.classList.remove("theme-transition");

  const finish = () => {
    if (id !== themeRequest) return;
    requestedDark = null;
    activeThemeTransition = null;
    root.classList.remove("theme-view-transition");
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    activeThemeTransition?.skipTransition();
    apply();
    finish();
    return;
  }

  if (typeof document.startViewTransition === "function") {
    try {
      root.classList.add("theme-view-transition");
      const transition = document.startViewTransition(apply);
      activeThemeTransition = transition;
      // A newer toggle or a hidden tab can skip a transition; that is expected.
      transition.ready.catch(() => {});
      transition.updateCallbackDone.catch(() => {});
      transition.finished.then(finish, finish);
      return;
    } catch {
      root.classList.remove("theme-view-transition");
      activeThemeTransition = null;
    }
  }

  root.classList.add("theme-transition");
  // Register the starting styles before changing the theme.
  void window.getComputedStyle(root).backgroundColor;
  apply();
  requestedDark = null;
  fallbackTimer = window.setTimeout(() => {
    root.classList.remove("theme-transition");
    fallbackTimer = undefined;
  }, 400);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) setActiveId("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = navItems.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const toggleTheme = () => {
    toggleColorTheme();
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
          scrolled || mobileOpen
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-90"
            aria-label={`${profile.name} — Back to top`}
          >
            <BrandMark size={36} className="transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-[15px] font-semibold tracking-tight">
              {profile.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:bg-subtle hover:text-ink",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="block h-4 w-4 dark:hidden" />
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-line bg-paper px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      activeId === item.id
                        ? "bg-accent-soft text-accent"
                        : "text-ink hover:bg-subtle",
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-line pt-3">
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-paper"
              >
                <span>{profile.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
