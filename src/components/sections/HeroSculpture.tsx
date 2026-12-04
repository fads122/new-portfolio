import type { CSSProperties } from "react";

/**
 * "Portal Study" — an architectural installation built from CSS 3D planes:
 * a receding colonnade of arches, a stone monolith, a bronze orb and a floor grid.
 * The parent rotates it in response to the mouse.
 */
export default function HeroSculpture() {
  const arches = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="relative h-full w-full preserve-3d">
      {/* Floor grid */}
      <div
        className="sculpture-face"
        style={{
          width: 760,
          height: 760,
          margin: "-380px 0 0 -380px",
          transform: "translateY(190px) rotateX(90deg)",
          backgroundImage:
            "linear-gradient(to right, rgb(23 23 23 / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(23 23 23 / 0.14) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(circle at center, #000 25%, transparent 68%)",
          WebkitMaskImage: "radial-gradient(circle at center, #000 25%, transparent 68%)",
        }}
      />

      {/* Colonnade of arches */}
      {arches.map((i) => (
        <div
          key={i}
          className="sculpture-arch"
          style={{
            transform: `translateZ(${-i * 70 + 140}px)`,
            borderColor: `rgb(23 23 23 / ${i === 0 ? 0.7 : Math.max(0.08, 0.42 - i * 0.05)})`,
            borderWidth: i === 0 ? 2 : 1,
          }}
        />
      ))}

      {/* Light falling through the arches */}
      <div
        className="sculpture-face"
        style={{
          width: 240,
          height: 360,
          margin: "-170px 0 0 -120px",
          transform: "translateZ(-420px)",
          borderRadius: "120px 120px 0 0",
          background: "linear-gradient(to bottom, rgb(255 252 244 / 0.95), rgb(195 148 102 / 0.25))",
          filter: "blur(2px)",
        }}
      />

      <Monolith />

      {/* Bronze orb */}
      <div
        className="sculpture-face"
        data-orb
        style={{
          width: 120,
          height: 120,
          margin: "-60px 0 0 -60px",
          transform: "translate3d(-170px, -150px, 120px)",
          borderRadius: 999,
          background: "radial-gradient(circle at 34% 30%, #fff6e8 0%, #c39466 34%, #6b4424 72%, #2a1a0d 100%)",
          boxShadow: "0 30px 60px -20px rgb(60 35 15 / 0.45)",
        }}
      />

      {/* Thin measuring rod + annotation */}
      <div
        className="sculpture-face bg-ink/40"
        style={{ width: 1, height: 420, margin: "-210px 0 0 0", transform: "translate3d(230px, -20px, 160px)" }}
      />
      <div
        className="sculpture-face label-mono whitespace-nowrap text-ink/55"
        style={{ transform: "translate3d(242px, -230px, 160px)" }}
      >
        Fig. 01 — Portal study
        <br />
        <span className="text-ink/35">CSS · 3D · 1:1</span>
      </div>
    </div>
  );
}

function Monolith() {
  const w = 110;
  const h = 250;
  const d = 70;
  const base: CSSProperties = { position: "absolute", left: "50%", top: "50%" };
  const at = "translate3d(130px, 65px, 160px)";
  return (
    <>
      {/* front */}
      <div
        style={{
          ...base,
          width: w,
          height: h,
          margin: `${-h / 2}px 0 0 ${-w / 2}px`,
          transform: `${at} translateZ(${d / 2}px)`,
          background: "linear-gradient(160deg, #2a2a2a, #121212)",
        }}
      />
      {/* back */}
      <div
        style={{
          ...base,
          width: w,
          height: h,
          margin: `${-h / 2}px 0 0 ${-w / 2}px`,
          transform: `${at} rotateY(180deg) translateZ(${d / 2}px)`,
          background: "#0d0d0d",
        }}
      />
      {/* left */}
      <div
        style={{
          ...base,
          width: d,
          height: h,
          margin: `${-h / 2}px 0 0 ${-d / 2}px`,
          transform: `${at} rotateY(-90deg) translateZ(${w / 2}px)`,
          background: "linear-gradient(180deg, #4a4a4a, #222)",
        }}
      />
      {/* right */}
      <div
        style={{
          ...base,
          width: d,
          height: h,
          margin: `${-h / 2}px 0 0 ${-d / 2}px`,
          transform: `${at} rotateY(90deg) translateZ(${w / 2}px)`,
          background: "#0a0a0a",
        }}
      />
      {/* top */}
      <div
        style={{
          ...base,
          width: w,
          height: d,
          margin: `${-d / 2}px 0 0 ${-w / 2}px`,
          transform: `${at} rotateX(90deg) translateZ(${h / 2}px)`,
          background: "#5a5a5a",
        }}
      />
    </>
  );
}
