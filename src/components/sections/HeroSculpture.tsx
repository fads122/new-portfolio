import type { CSSProperties, ReactNode } from "react";
import { profile } from "@/data/portfolio";
import TechIcon from "@/components/ui/TechIcon";

/**
 * "Stack study" — a developer's desk built from CSS 3D planes: a code editor,
 * a terminal, floating tech chips, a glass orb and a gradient ring over a
 * blueprint floor. The parent rotates it in response to the mouse.
 */
export default function HeroSculpture() {
  return (
    <div className="relative h-full w-full preserve-3d">
      {/* Blueprint floor */}
      <Plane
        x={0}
        y={250}
        z={0}
        rotate="rotateX(90deg)"
        style={{
          width: 900,
          height: 900,
          margin: "-450px 0 0 -450px",
          backgroundImage:
            "linear-gradient(to right, rgb(54 87 255 / 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgb(54 87 255 / 0.18) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
          maskImage: "radial-gradient(circle at center, #000 22%, transparent 66%)",
          WebkitMaskImage: "radial-gradient(circle at center, #000 22%, transparent 66%)",
        }}
      />

      {/* Back light */}
      <Plane
        x={20}
        y={-20}
        z={-260}
        style={{
          width: 620,
          height: 620,
          margin: "-310px 0 0 -310px",
          borderRadius: 999,
          background:
            "radial-gradient(circle at 40% 40%, rgb(124 92 255 / 0.35), rgb(54 87 255 / 0.18) 40%, transparent 68%)",
        }}
      />

      {/* Gradient ring */}
      <Plane
        x={235}
        y={-185}
        z={-120}
        style={{
          width: 170,
          height: 170,
          margin: "-85px 0 0 -85px",
          borderRadius: 999,
          background: "conic-gradient(from 200deg, #3657ff, #7c5cff, #06b6d4, #3657ff)",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 16px), #000 calc(100% - 15px))",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 16px), #000 calc(100% - 15px))",
        }}
      />

      <CodeEditor />
      <Terminal />

      {/* Glass orb */}
      <div
        className="sculpture-face"
        data-orb
        style={{
          width: 112,
          height: 112,
          margin: "-56px 0 0 -56px",
          transform: "translate3d(-250px, -190px, 170px)",
          borderRadius: 999,
          background: "radial-gradient(circle at 34% 30%, #ffffff 0%, #8ea2ff 30%, #3657ff 66%, #1a1f7a 100%)",
          boxShadow: "0 30px 60px -20px rgb(54 87 255 / 0.55)",
        }}
      />

      {/* Tech chips */}
      <Chip name="Next.js" x={-300} y={70} z={110} />
      <Chip name="Angular" x={-230} y={165} z={40} />
      <Chip name="TypeScript" x={90} y={-235} z={60} />
      <Chip name="Supabase" x={290} y={10} z={150} />

      <div
        className="sculpture-face label-mono whitespace-nowrap text-ink/55"
        style={{ transform: "translate3d(120px, -330px, 40px)" }}
      >
        Fig. 01 — {profile.shortName}
        <br />
        <span className="text-ink/35">Stack study · 1:1</span>
      </div>
    </div>
  );
}

function Plane({
  x,
  y,
  z,
  rotate = "",
  style,
  className,
  children,
}: {
  x: number;
  y: number;
  z: number;
  rotate?: string;
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`sculpture-face ${className ?? ""}`}
      style={{ ...style, transform: `translate3d(${x}px, ${y}px, ${z}px) ${rotate}` }}
    >
      {children}
    </div>
  );
}

/* ───────────── Code editor ───────────── */

const K = ({ children }: { children: ReactNode }) => <span className="text-violet">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="text-[#0891b2]">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="text-accent">{children}</span>;
const B = ({ children }: { children: ReactNode }) => <span className="text-amber">{children}</span>;
const D = ({ children }: { children: ReactNode }) => <span className="text-ink/45">{children}</span>;

function CodeEditor() {
  const lines: ReactNode[] = [
    <>
      <K>import</K> {"{ build }"} <K>from</K> <S>&quot;@chan/portfolio&quot;</S>;
    </>,
    "",
    <>
      <K>const</K> <P>engineer</P> = {"{"}
    </>,
    <>
      {"  "}
      <P>name</P>: <S>&quot;{profile.name}&quot;</S>,
    </>,
    <>
      {"  "}
      <P>role</P>: <S>&quot;{profile.title}&quot;</S>,
    </>,
    <>
      {"  "}
      <P>stack</P>: [<S>&quot;Next.js&quot;</S>, <S>&quot;Angular&quot;</S>, <S>&quot;Supabase&quot;</S>],
    </>,
    <>
      {"  "}
      <P>shipping</P>: <B>true</B>,
    </>,
    <>{"};"}</>,
    "",
    <>
      <D>{"// one room per project"}</D>
    </>,
    <>
      <K>export default</K> <P>build</P>(engineer);
    </>,
  ];

  return (
    <Plane
      x={-30}
      y={-30}
      z={0}
      style={{ width: 470, margin: "-170px 0 0 -235px" }}
      className="overflow-hidden rounded-2xl border border-ink/10 bg-white/95 shadow-[0_40px_80px_-40px_rgb(15_23_42/0.45)]"
    >
      <div className="flex items-center gap-2 border-b border-ink/[0.07] bg-paper-deep/70 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 rounded-md bg-white px-2.5 py-1 font-mono text-[11px] text-ink/70 shadow-sm">
          engineer.ts
        </span>
      </div>
      <pre className="px-4 py-4 font-mono text-[12px] leading-[1.75] text-ink/80">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="w-7 shrink-0 select-none text-ink/25">{i + 1}</span>
            <span className="whitespace-pre">{line}</span>
          </div>
        ))}
      </pre>
    </Plane>
  );
}

/* ───────────── Terminal ───────────── */

function Terminal() {
  return (
    <Plane
      x={170}
      y={150}
      z={130}
      style={{ width: 300, margin: "-70px 0 0 -150px" }}
      className="overflow-hidden rounded-xl border border-white/10 bg-night shadow-[0_40px_70px_-30px_rgb(15_23_42/0.6)]"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-[10px] text-white/40">zsh</span>
      </div>
      <div className="space-y-1 px-3.5 py-3 font-mono text-[11px] leading-relaxed text-white/80">
        <p>
          <span className="text-accent-soft">$</span> npm run dev
        </p>
        <p className="text-white/50">▲ Next.js · ready in 412ms</p>
        <p>
          <span className="text-mint">✓</span> compiled <span className="text-cyan-soft">/portfolio</span>
        </p>
        <p>
          <span className="text-accent-soft">$</span>{" "}
          <span className="inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-white/70" />
        </p>
      </div>
    </Plane>
  );
}

/* ───────────── Chips ───────────── */

function Chip({ name, x, y, z }: { name: string; x: number; y: number; z: number }) {
  return (
    <Plane
      x={x}
      y={y}
      z={z}
      style={{ translate: "-50% -50%" }}
      className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ink/10 bg-white/95 py-1.5 pl-2 pr-3.5 shadow-[0_16px_30px_-16px_rgb(15_23_42/0.45)]"
    >
      <TechIcon name={name} size={16} />
      <span className="font-mono text-[11px] font-medium text-ink/80">{name}</span>
    </Plane>
  );
}
