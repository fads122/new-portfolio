"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MEDIA, registerGsap } from "@/lib/animations";
import { setLenis } from "@/lib/scroll";

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    if (window.matchMedia(MEDIA.reduced).matches) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    // Handy for debugging scroll-driven scenes from the console.
    if (process.env.NODE_ENV !== "production") Object.assign(window, { __lenis: lenis });

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
