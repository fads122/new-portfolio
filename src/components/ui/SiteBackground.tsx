"use client";

import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

const LINK_DIST = 150;
const POINTER_RADIUS = 190;

/**
 * Site-wide ambient background: a slowly drifting blueprint grid, soft gradient
 * glows, and a light canvas node field that links nearby nodes and reacts
 * gently to the pointer. Fixed behind all content, cheap to draw, paused while
 * the tab is hidden, and static when the user prefers reduced motion.
 */
export default function SiteBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let running = false;
    let last = 0;
    let nodeRgb = "37, 99, 235";
    let lineRgb = "79, 70, 229";
    let nodeAlpha = 0.55;
    let lineAlpha = 0.2;

    const pointer = { x: -9999, y: -9999, active: false };

    const readTheme = () => {
      const dark = root.classList.contains("dark");
      nodeRgb = dark ? "125, 170, 255" : "37, 99, 235";
      lineRgb = dark ? "139, 145, 250" : "79, 70, 229";
      nodeAlpha = dark ? 0.7 : 0.5;
      lineAlpha = dark ? 0.24 : 0.18;
    };

    const seed = () => {
      const area = width * height;
      const count = Math.max(18, Math.min(width < 640 ? 30 : 72, Math.round(area / 24000)));
      nodes = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.08 + Math.random() * 0.14;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1 + Math.random() * 1.3,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const step = dt / 16.67;

      if (dt > 0) {
        for (const n of nodes) {
          n.x += n.vx * step;
          n.y += n.vy * step;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < POINTER_RADIUS * POINTER_RADIUS && d2 > 1) {
              const d = Math.sqrt(d2);
              const pull = (1 - d / POINTER_RADIUS) * 0.035 * step;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }

          if (n.x < -10) n.x = width + 10;
          else if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          else if (n.y > height + 10) n.y = -10;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const t = 1 - Math.sqrt(d2) / LINK_DIST;
            ctx.strokeStyle = "rgba(" + lineRgb + "," + (t * lineAlpha).toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < POINTER_RADIUS * POINTER_RADIUS) {
            const t = 1 - Math.sqrt(d2) / POINTER_RADIUS;
            ctx.strokeStyle = "rgba(" + nodeRgb + "," + (t * lineAlpha * 1.6).toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgba(" + nodeRgb + "," + nodeAlpha + ")";
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (time: number) => {
      if (!running) return;
      const dt = last ? Math.min(time - last, 48) : 16.67;
      last = time;
      draw(dt);
      raf = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduceMotion.matches || document.hidden) return;
      running = true;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const syncPausedClass = () => {
      root.classList.toggle("bg-paused", document.hidden);
    };

    const onVisibility = () => {
      syncPausedClass();
      if (document.hidden) stop();
      else start();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer.matches) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onMotionChange = () => {
      if (reduceMotion.matches) {
        stop();
        draw(0);
      } else {
        start();
      }
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };

    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (!running) draw(0);
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });

    readTheme();
    resize();
    syncPausedClass();
    start();

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduceMotion.addEventListener("change", onMotionChange);

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      themeObserver.disconnect();
      root.classList.remove("bg-paused");
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="site-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="site-bg-grid absolute" />
      <div className="site-bg-dots absolute inset-0" />
      <div className="site-bg-orb site-bg-orb-a absolute" />
      <div className="site-bg-orb site-bg-orb-b absolute" />
      <div className="site-bg-orb site-bg-orb-c absolute" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
