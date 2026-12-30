"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card wrapper that adds a pointer-following spotlight and a gentle 3D tilt on
 * hover. Mouse only; touch and reduced-motion users get the plain card.
 */
export default function SpotlightCard({
  children,
  className,
  tilt = 5,
  style,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const enabled = () =>
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || !enabled()) return;
    const { clientX, clientY } = e;
    window.cancelAnimationFrame(frame.current);
    frame.current = window.requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (clientX - r.left) / r.width;
      const py = (clientY - r.top) / r.height;
      el.style.setProperty("--mx", (px * 100).toFixed(2) + "%");
      el.style.setProperty("--my", (py * 100).toFixed(2) + "%");
      el.style.setProperty("--ry", ((px - 0.5) * tilt * 2).toFixed(2) + "deg");
      el.style.setProperty("--rx", ((0.5 - py) * tilt * 2).toFixed(2) + "deg");
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    window.cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={style}
      className={cn("spotlight-card", className)}
    >
      {children}
    </div>
  );
}
