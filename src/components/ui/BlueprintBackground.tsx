"use client";

import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function make(
  parent: HTMLElement,
  className: string,
  x: number,
  y: number,
  w?: number,
  h?: number,
  text?: string,
) {
  const el = document.createElement("div");
  el.className = className;
  el.style.left = x + "px";
  el.style.top = y + "px";
  if (w !== undefined) el.style.width = w + "px";
  if (h !== undefined) el.style.height = h + "px";
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}

function documentPosition(el: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/** Live Page Blueprint: a measured wireframe of the page's own layout. */
export default function BlueprintBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let frame = 0;
    let resizeTimer = 0;
    let maxScroll = 1;
    let disposed = false;

    const active = () => visible && !document.hidden && !reduced.matches;

    const buildBlueprint = () => {
      const doc = docRef.current;
      if (!doc) return;
      doc.replaceChildren();
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.scrollHeight;
      const mobile = width < 768;
      doc.style.height = height + "px";

      const sections = Array.from(document.querySelectorAll<HTMLElement>("#main-content > section"));
      let count = 0;
      let firstContainer: { x: number; w: number } | null = null;

      sections.forEach((section, si) => {
        const pos = documentPosition(section);
        const name = section.id || "section-" + (si + 1);
        make(doc, "bp-section", 0, pos.y, width, undefined);
        make(doc, "bp-section-label", mobile ? 8 : 42, pos.y + (si === 0 ? 88 : 10), undefined, undefined, '<section id="' + name + '">');

        const container = section.firstElementChild as HTMLElement | null;
        if (container && !firstContainer) {
          firstContainer = { x: documentPosition(container).x, w: container.offsetWidth };
        }

        const candidates = Array.from(section.querySelectorAll<HTMLElement>(
          'h1, h2, p, img, article, a, button, [data-hero-panel], [class*="rounded-2xl"], [class*="rounded-3xl"]',
        ));
        const chosen: HTMLElement[] = [];
        for (const el of candidates) {
          if (count >= 110) break;
          const w = el.offsetWidth;
          const h = el.offsetHeight;
          if (w < 45 || h < 18 || w > width) continue;
          // Keep large cards as single measured components.
          if (chosen.some((parent) => parent.contains(el) && parent.offsetWidth > 180 && parent.offsetHeight > 65 && !/^H[12]$/.test(parent.tagName))) continue;
          if (el.tagName === "P" && !el.matches("[data-hero-fade]") && chosen.filter((c) => c.tagName === "P").length > 0) continue;
          chosen.push(el);
          count++;

          const xy = documentPosition(el);
          const tag = el.tagName.toLowerCase();
          const isImage = tag === "img";
          const box = make(
            doc,
            "bp-box" + (isImage ? " bp-image" : "") + (/^h[12]$/.test(tag) ? " bp-heading" : ""),
            xy.x - 7,
            xy.y - 7,
            w + 14,
            h + 14,
          );
          if (/^h[12]$/.test(tag) || isImage || w > 240 && h > 100) {
            const label = make(box, "bp-label", 0, -19, undefined, undefined, "<" + tag + ">  " + Math.round(w) + " × " + Math.round(h));
            if (mobile) label.style.fontSize = "9px";
            for (const corner of ["tl", "tr", "bl", "br"]) {
              const handle = document.createElement("i");
              handle.className = "bp-handle bp-" + corner;
              box.appendChild(handle);
            }
          }
          if (!mobile && (/^h[12]$/.test(tag) || isImage || (w > 240 && h > 100))) {
            // Draw an axonometric projection behind the measured component.
            const ns = "http://www.w3.org/2000/svg";
            const svg = document.createElementNS(ns, "svg");
            const bw = w + 14, bh = h + 14;
            const depth = si % 2 === 0 ? 30 : 22;
            svg.setAttribute("class", "bp-projection");
            svg.setAttribute("width", String(bw + depth));
            svg.setAttribute("height", String(bh + depth));
            svg.style.left = xy.x - 7 + "px";
            svg.style.top = xy.y - 7 + "px";
            const back = document.createElementNS(ns, "rect");
            back.setAttribute("x", String(depth));
            back.setAttribute("y", String(depth));
            back.setAttribute("width", String(bw));
            back.setAttribute("height", String(bh));
            back.setAttribute("class", "bp-back");
            svg.appendChild(back);
            const path = document.createElementNS(ns, "path");
            path.setAttribute("d", [[0,0],[bw,0],[0,bh],[bw,bh]].map(([x,y]) =>
              "M" + x + " " + y + "L" + (x+depth) + " " + (y+depth)).join(" "));
            svg.appendChild(path);
            doc.insertBefore(svg, box);
          }
          if (/^h[12]$/.test(tag)) {
            // Extend the measured width into the surrounding page margins.
            make(doc, "bp-extension", 0, xy.y + h / 2, Math.max(0, xy.x - 12), undefined);
            const end = xy.x + w + 12;
            if (width - end > 10) make(doc, "bp-extension", end, xy.y + h / 2, width - end, undefined);
          }
        }

        if (container) {
          const c = documentPosition(container);
          const cw = container.offsetWidth;
          const y = pos.y + (si === 0 ? 128 : 38);
          const inset = mobile ? 0 : 32;
          const dim = make(doc, "bp-dimension", c.x + inset, y, cw - inset * 2, undefined);
          if (!mobile) {
            const vx = Math.max(28, c.x - 45);
            const vertical = make(doc, "bp-vertical", vx, pos.y + 18, undefined, Math.max(40, section.offsetHeight - 36));
            const vl = document.createElement("span");
            vl.textContent = Math.round(section.offsetHeight) + " px";
            vertical.appendChild(vl);

            const right = c.x + cw + 45;
            if (right < width - 24) {
              const verticalRight = make(doc, "bp-vertical", right, pos.y + 18, undefined, Math.max(40, section.offsetHeight - 36));
              const vr = document.createElement("span");
              vr.textContent = "y " + Math.round(pos.y);
              verticalRight.appendChild(vr);
            }

          }
          const label = document.createElement("span");
          label.textContent = Math.round(cw - inset * 2) + " px";
          dim.appendChild(label);
        }
      });

      if (firstContainer) {
        const c = firstContainer as { x: number; w: number };
        const inset = mobile ? 0 : 32;
        make(doc, "bp-guide", c.x + inset, 0, undefined, height);
        make(doc, "bp-guide", c.x + c.w - inset, 0, undefined, height);
      }
    };

    const update = () => {
      frame = 0;
      if (document.hidden || !visible || !markerRef.current) return;
      const p = clamp(window.scrollY / maxScroll);
      markerRef.current.style.transform =
        "translate3d(0," + (100 + p * Math.max(0, window.innerHeight - 150)) + "px,0)";
    };

    const schedule = () => {
      if (!frame && !document.hidden && visible) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      schedule();
    };

    const sync = () => {
      document.documentElement.classList.toggle("bg-paused", document.hidden);
      root.dataset.paused = String(!active());
      if (!active() && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      schedule();
    };

    const onResize = () => {
      measure();
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildBlueprint();
        measure();
      }, 180);
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      sync();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    let lastSize = "";
    const ro = new ResizeObserver(() => {
      const size = document.body.offsetWidth + "x" + document.body.offsetHeight + ":" + window.innerHeight;
      if (size === lastSize) return;
      lastSize = size;
      onResize();
    });
    ro.observe(document.body);

    buildBlueprint();
    // Recheck once fonts have settled.
    document.fonts.ready.then(() => {
      if (!disposed && docRef.current && root.isConnected) buildBlueprint();
    });
    measure();
    sync();

    return () => {
      disposed = true;
      document.documentElement.classList.remove("bg-paused");
      io.disconnect();
      ro?.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="bp">
      <div ref={docRef} className="bp-document" />
      <div className="bp-viewport">
        <div className="bp-ruler bp-ruler-left" />
        <div className="bp-ruler bp-ruler-right" />
        <div ref={markerRef} className="bp-marker" />
        <div className="bp-draft bp-draft-a" />
        <div className="bp-draft bp-draft-b" />
      </div>
    </div>
  );
}
