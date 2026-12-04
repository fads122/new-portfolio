"use client";

import { useEffect, useRef } from "react";
import { MEDIA, registerGsap } from "@/lib/animations";

/**
 * Desktop-only cursor: a dot plus a trailing ring.
 *  - grows over links and buttons
 *  - becomes a "VIEW" disc over elements with data-cursor="view"
 *    (label overridable with data-cursor-label)
 */
export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia(MEDIA.finePointer).matches) return;
    const root = rootRef.current!;
    const label = labelRef.current!;
    const { gsap } = registerGsap();
    const reduced = window.matchMedia(MEDIA.reduced).matches;

    document.documentElement.classList.add("has-custom-cursor");

    const dotX = gsap.quickTo(dotRef.current, "x", { duration: 0.1, ease: "power3" });
    const dotY = gsap.quickTo(dotRef.current, "y", { duration: 0.1, ease: "power3" });
    const ringX = gsap.quickTo(ringRef.current, "x", { duration: reduced ? 0.1 : 0.45, ease: "power3" });
    const ringY = gsap.quickTo(ringRef.current, "y", { duration: reduced ? 0.1 : 0.45, ease: "power3" });

    let state = "idle";
    const setState = (next: string, text = "View") => {
      if (label.textContent !== text) label.textContent = text;
      if (next !== state) {
        state = next;
        root.dataset.state = next;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("is-visible");
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as Element | null;
      const view = target?.closest<HTMLElement>("[data-cursor='view']");
      if (view) return setState("view", view.dataset.cursorLabel ?? "View");
      if (target?.closest("a, button, [role='button'], input, textarea, select, label")) {
        return setState("link");
      }
      setState("idle");
    };
    const onLeave = () => root.classList.remove("is-visible");
    const onDown = () => gsap.to(root.querySelector(".cursor-shape"), { scale: 0.85, duration: 0.2 });
    const onUp = () => gsap.to(root.querySelector(".cursor-shape"), { scale: 1, duration: 0.4 });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" data-state="idle" aria-hidden>
      <div ref={ringRef} className="cursor-ring">
        <div className="cursor-shape">
          <span ref={labelRef} className="cursor-label">
            View
          </span>
        </div>
      </div>
      <div ref={dotRef} className="cursor-dot" style={{ translate: "-50% -50%" }} />
    </div>
  );
}
