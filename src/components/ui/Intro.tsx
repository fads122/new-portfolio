"use client";

import { useEffect, useRef } from "react";

/** Total length of the combined intro, in ms. */
export const COMBINED_INTRO_MS = 3300;

type Box = { x: number; y: number; w: number; h: number };
type Counter = { el: HTMLElement; target: number; suffix: string; prefix: string; start: number; end: number };

const SVG_NS = "http://www.w3.org/2000/svg";

function layoutBox(el: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y: y - window.scrollY, w: el.offsetWidth, h: el.offsetHeight };
}

function div(parent: HTMLElement, className: string, box?: Box, text?: string) {
  const el = document.createElement("div");
  el.className = className;
  if (box) {
    el.style.left = box.x + "px";
    el.style.top = box.y + "px";
    el.style.width = box.w + "px";
    el.style.height = box.h + "px";
  }
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}

function svgEl<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

/**
 * Combined intro: the CM logo assembles (code -> vector -> glass), then shrinks
 * into the navbar while a full blueprint of the hero is drafted, measured and
 * rendered. Fixed overlay, transform/opacity/stroke-dashoffset only.
 */
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const html = document.documentElement;
    if (html.getAttribute("data-cm-intro") !== "active") {
      root.hidden = true;
      return;
    }
    root.hidden = false;

    let done = false;
    let skipTimer = 0;
    let endTimer = 0;
    let raf = 0;
    const counters: Counter[] = [];

    const finish = () => {
      if (done) return;
      done = true;
      root.hidden = true;
      html.removeAttribute("data-cm-intro");
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      window.clearTimeout(skipTimer);
      window.clearTimeout(endTimer);
      cancelAnimationFrame(raf);
    };

    function skip(event: Event) {
      if (event instanceof KeyboardEvent && event.repeat) return;
      if (!root || done || root.dataset.skipping === "true") return;
      root.dataset.skipping = "true";
      skipTimer = window.setTimeout(finish, 140);
    }
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);

    // Logo flight target: the navbar brand mark.
    const flight = root.querySelector<HTMLElement>(".ci-flight");
    const brand = document.querySelector<HTMLElement>("header .brand-mark");
    if (flight && brand) {
      const t = brand.getBoundingClientRect();
      const sx = flight.offsetLeft + flight.offsetWidth / 2;
      const sy = flight.offsetTop + flight.offsetHeight / 2;
      flight.style.setProperty("--ci-x", t.left + t.width / 2 - sx + "px");
      flight.style.setProperty("--ci-y", t.top + t.height / 2 - sy + "px");
      flight.style.setProperty("--ci-scale", String(t.width / flight.offsetWidth));
    }

    const stage = root.querySelector<HTMLElement>(".ci-stage");
    const svg = root.querySelector<SVGSVGElement>(".ci-lines");
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;

    if (stage && svg) {
      stage.querySelectorAll(".ci-dyn").forEach((n) => n.remove());
      svg.replaceChildren();
      svg.setAttribute("viewBox", "0 0 " + vw + " " + vh);

      const q = (sel: string) => document.querySelector<HTMLElement>(sel);
      const visible = (b: Box) => b.w > 4 && b.h > 4 && b.y < vh && b.y + b.h > 0 && b.x < vw;

      type Item = { key: string; el: HTMLElement; box: Box; pad: number; label: string };
      const items: Item[] = [];
      const add = (key: string, el: HTMLElement | null, label: string, pad = 6) => {
        if (!el) return;
        const box = layoutBox(el);
        if (!visible(box)) return;
        items.push({ key, el, box, pad, label });
      };

      add("nav", q("header > div"), "NAVBAR", 4);
      add("badge", q("#home [data-hero-badge]"), "STATUS", 5);
      add("h1", q("#home h1"), "", 8);
      const paras = Array.from(document.querySelectorAll<HTMLElement>("#home p[data-hero-fade]"));
      add("tagline", paras[0] || null, "TAGLINE", 6);
      add("intro", paras[1] || null, "INTRO", 6);
      add("cta1", q('#home a[href="#works"]:not([aria-label])'), "", 4);
      add("cta2", q('#home a[href="#contact"]'), "", 4);
      document.querySelectorAll<HTMLElement>("#home a[target='_blank']").forEach((a, i) => add("social" + i, a, "", 4));
      const panel = q("#home [data-hero-panel]");
      add("terminal", panel?.querySelector<HTMLElement>(".hero-float > *") || panel, "TERMINAL", 6);
      panel?.querySelectorAll<HTMLElement>(".grid > div").forEach((c, i) => add("card" + i, c, i === 0 ? "NOW BUILDING" : "LOCAL TIME", 5));
      const rail = q("#home > div:last-child");
      add("stack", rail, "CORE STACK", 6);

      const byKey = (k: string) => items.find((i) => i.key === k);

      // Paper-coloured covers hide each real element until its staggered render wipe.
      items.forEach((it, i) => {
        const b = it.box;
        const cover = div(stage, "ci-dyn ci-cover", { x: b.x - it.pad, y: b.y - it.pad, w: b.w + it.pad * 2, h: b.h + it.pad * 2 });
        const cd = 2220 + Math.min(i, 12) * 38;
        cover.style.animationDelay = cd + "ms";

        cover.style.animationDuration = "260ms";
      });

      // Wireframe boxes drawn stroke by stroke.
      items.forEach((it, i) => {
        const b = it.box;
        const x = b.x - it.pad;
        const y = b.y - it.pad;
        const w = b.w + it.pad * 2;
        const h = b.h + it.pad * 2;
        const delay = 1120 + Math.min(i, 12) * 48;
        const rect = svgEl("rect", {
          x, y, width: w, height: h,
          rx: it.key.startsWith("cta") || it.key.startsWith("social") || it.key === "badge" ? Math.min(h / 2, 26) : 3,
          pathLength: 1,
          class: "ci-wire" + (it.key === "h1" || it.key === "terminal" ? " ci-wire-strong" : ""),
        });
        (rect as SVGElement).style.animationDelay = delay + "ms";
        (rect as SVGElement).style.animationDuration = "460ms";
        svg.appendChild(rect);

        if (it.key === "h1" || it.key === "terminal" || (!mobile && (it.key === "nav" || it.key.startsWith("card")))) {
          for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) {
            const hd = div(stage, "ci-dyn ci-handle", { x: cx - 3.5, y: cy - 3.5, w: 7, h: 7 });
            hd.style.animationDelay = delay + 380 + "ms";

            hd.style.animationDuration = "280ms";
          }
        }
        if (it.label && !(mobile && it.key === "nav")) {
          const lab = div(stage, "ci-dyn ci-tag", undefined, it.label);
          lab.style.left = x + "px";
          lab.style.top = Math.max(2, y - 17) + "px";
          lab.style.animationDelay = delay + 250 + "ms";

          lab.style.animationDuration = "240ms";
        }
      });

      const counter = (el: HTMLElement, target: number, prefix: string, suffix: string, start: number, end: number) => {
        counters.push({ el, target, prefix, suffix, start, end });
        el.textContent = prefix + "0" + suffix;
      };

      // H1 label with its rendered font size.
      const h1 = byKey("h1");
      if (h1) {
        const fs = Math.round(parseFloat(getComputedStyle(h1.el).fontSize));
        const lab = div(stage, "ci-dyn ci-tag ci-tag-solid");
        lab.style.left = h1.box.x - h1.pad + "px";
        lab.style.top = Math.max(2, h1.box.y - h1.pad - 19) + "px";
        lab.style.animationDelay = "1380ms";

        lab.style.animationDuration = "320ms";
        lab.append("H1 / ");
        const num = document.createElement("span");
        lab.append(num, "px");
        counter(num, fs, "", "", 1380, 1800);
      }

      // Column guides: 12 on desktop, 4 on mobile, across the content container.
      const container = q("#home > div");
      if (container) {
        const cb = layoutBox(container);
        const cs = getComputedStyle(container);
        const left = cb.x + parseFloat(cs.paddingLeft);
        const right = cb.x + cb.w - parseFloat(cs.paddingRight);
        const cols = mobile ? 4 : 12;
        const gap = mobile ? 12 : 24;
        const cw = (right - left - gap * (cols - 1)) / cols;
        for (let k = 0; k < cols; k++) {
          const col = div(stage, "ci-dyn ci-col", { x: left + k * (cw + gap), y: 0, w: cw, h: vh });
          col.style.animationDelay = 980 + k * 28 + "ms";

          col.style.animationDuration = "320ms";
        }
        // Content width dimension above the hero content.
        const top = Math.max(70, (byKey("badge")?.box.y ?? 150) - 34);
        const dim = div(stage, "ci-dyn ci-dim ci-dim-h", { x: left, y: top, w: right - left, h: 1 });
        dim.style.animationDelay = "1320ms";

        dim.style.animationDuration = "320ms";
        const dl = div(dim, "ci-dim-label");
        counter(dl, Math.round(right - left), "", " px", 1320, 1780);
        if (!mobile) {
          const gl = div(stage, "ci-dyn ci-note", undefined, "grid " + cols + "-col · gap " + gap);
          gl.style.left = right - 150 + "px";
          gl.style.top = top + 8 + "px";
          gl.style.animationDelay = "1560ms";

          gl.style.animationDuration = "320ms";
        }
      }

      // Viewport width dimension along the bottom edge.
      const bw = div(stage, "ci-dyn ci-dim ci-dim-h ci-dim-bottom", { x: 0, y: vh - (mobile ? 52 : 58), w: vw, h: 1 });
      bw.style.animationDelay = "1240ms";

      bw.style.animationDuration = "320ms";
      const bwl = div(bw, "ci-dim-label");
      counter(bwl, vw, "W ", "", 1240, 1720);

      // Viewport height dimension on the right.
      if (!mobile) {
        const bh = div(stage, "ci-dyn ci-dim ci-dim-v", { x: vw - 40, y: 0, w: 1, h: vh });
        bh.style.animationDelay = "1300ms";

        bh.style.animationDuration = "320ms";
        const bhl = div(bh, "ci-dim-label");
        counter(bhl, vh, "H ", "", 1300, 1760);
      }

      // Navbar height dimension on the left.
      const nav = byKey("nav");
      if (nav && !mobile) {
        const nh = div(stage, "ci-dyn ci-dim ci-dim-v ci-dim-nav", { x: 22, y: 0, w: 1, h: nav.box.y + nav.box.h + nav.pad });
        nh.style.animationDelay = "1420ms";

        nh.style.animationDuration = "320ms";
        const nhl = div(nh, "ci-dim-label");
        counter(nhl, Math.round(nav.box.y + nav.box.h + nav.pad), "", "px", 1420, 1820);
      }

      // Extension lines from the H1 out to the page edges.
      if (h1 && !mobile) {
        const cy = h1.box.y + h1.box.h / 2;
        const l = div(stage, "ci-dyn ci-ext", { x: 0, y: cy, w: Math.max(0, h1.box.x - h1.pad - 10), h: 1 });
        l.style.animationDelay = "1480ms";

        l.style.animationDuration = "320ms";
        const rx = h1.box.x + h1.box.w + h1.pad + 10;
        const r = div(stage, "ci-dyn ci-ext ci-ext-r", { x: rx, y: cy, w: Math.max(0, vw - rx), h: 1 });
        r.style.animationDelay = "1520ms";

        r.style.animationDuration = "320ms";
      }

      // Section labels and annotations.
      const notes: Array<[string, number, number, number]> = [];
      const heroTop = byKey("badge")?.box.y ?? 160;
      notes.push(["HERO / 01", mobile ? 14 : 44, heroTop - (mobile ? 64 : 70), 1180]);
      const stack = byKey("stack");
      if (stack && !mobile) notes.push(["SECTION · HERO — BASELINE", 44, stack.box.y + stack.box.h + 14, 1680]);
      if (!mobile) notes.push(["SCALE 1:1 · UNITS PX · REV 04", vw - 250, vh - 34, 1760]);
      else notes.push(["HERO · REV 04", 14, vh - 30, 1760]);
      notes.forEach(([text, x, y, delay]) => {
        const n = div(stage, "ci-dyn ci-note ci-note-strong", undefined, text);
        n.style.left = x + "px";
        n.style.top = Math.max(4, y) + "px";
        n.style.animationDelay = delay + "ms";

        n.style.animationDuration = "320ms";
      });

      // Registration marks at the four corners.
      const m = mobile ? 10 : 22;
      for (const [x, y] of [[m, m], [vw - m, m], [m, vh - m], [vw - m, vh - m]]) {
        svg.appendChild(svgEl("path", { d: "M" + (x - 9) + " " + y + "H" + (x + 9) + "M" + x + " " + (y - 9) + "V" + (y + 9), class: "ci-reg", pathLength: 1 }));
        svg.appendChild(svgEl("circle", { cx: x, cy: y, r: 5, class: "ci-reg-ring", pathLength: 1 }));
      }
    }

    // Live-counting dimension numbers, driven by the CSS timeline clock.
    const anims = root.getAnimations({ subtree: true });
    const clock = () => (anims.length ? Math.max(0, ...anims.map((a) => Number(a.currentTime || 0))) : 0);
    const tick = () => {
      if (done) return;
      const t = clock();
      for (const c of counters) {
        const p = Math.min(1, Math.max(0, (t - c.start) / (c.end - c.start)));
        const eased = 1 - Math.pow(1 - p, 3);
        const text = c.prefix + Math.round(c.target * eased) + c.suffix;
        if (c.el.textContent !== text) c.el.textContent = text;
      }
      if (t < 2200) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const elapsed = clock();
    endTimer = window.setTimeout(finish, Math.max(0, COMBINED_INTRO_MS - elapsed));

    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
      window.clearTimeout(skipTimer);
      window.clearTimeout(endTimer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="cm-intro ci" aria-hidden="true" hidden={false}>
      {/* Blueprint sheet revealed by a left-to-right sweep */}
      <div className="ci-sheet">
        <div className="ci-grid" />
        <div className="ci-stage">
          <svg className="ci-lines" preserveAspectRatio="none" />
        </div>
        <div className="ci-sweep" />
        <div className="ci-scan" />
      </div>

      {/* Plain paper behind the logo, wiped away as the blueprint sweeps in */}
      <div className="ci-paper" />

        <div className="ci-sheet-meta">
          <span className="ci-meta-a">CM — ASSEMBLY 01</span>
          <span className="ci-meta-b">CM — BLUEPRINT / HERO 02</span>
          <span className="ci-meta-r">CHRISTIAN MONTESOR</span>
        </div>

      <div className="cm-assemble-guides ci-guides">
        <i />
        <i />
        <b />
      </div>
      <div className="cm-assemble-flight ci-flight">
        {(["light", "dark"] as const).map((theme) => (
          <div key={theme} className={"cm-theme cm-theme-" + theme}>
            <div className={"cm-layer cm-layer-code cm-code-" + theme} />
            <div className={"cm-layer cm-layer-vector cm-vector-" + theme} />
            <div className={"cm-layer cm-layer-glass cm-glass-" + theme} />
          </div>
        ))}
        <div className="cm-assemble-caption ci-caption">
          <span className="cm-caption-1">01 / source</span>
          <span className="cm-caption-2">02 / structure</span>
          <span className="cm-caption-3">03 / interface</span>
        </div>
      </div>

      <div className="cm-intro-skip ci-skip">Click or press any key to skip</div>
    </div>
  );
}
