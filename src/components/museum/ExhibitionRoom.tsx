import type { Project } from "@/data/projects";
import ExhibitionArtwork from "./ExhibitionArtwork";
import { MUSEUM, place, roomZ } from "./geometry";

type Props = { project: Project; index: number };

/**
 * One exhibition room in the 3D corridor. Each exhibit style has its own
 * spatial composition. Elements with data-anim are animated by
 * MuseumScene's camera timeline as the visitor approaches.
 */
export default function ExhibitionRoom({ project, index }: Props) {
  return (
    <div
      className="museum-node"
      data-room={index}
      style={{ left: 0, top: 0, transform: `translate3d(0, 0, ${roomZ(index)}px)` }}
    >
      <FloorNumeral number={project.number} dark={project.exhibit === "cinematic"} />
      <WallPlaque project={project} />
      {project.exhibit === "floating" && <Floating project={project} />}
      {project.exhibit === "framed" && <Framed project={project} />}
      {project.exhibit === "layered" && <Layered project={project} />}
      {project.exhibit === "cinematic" && <Cinematic project={project} />}
    </div>
  );
}

/** Interactive artwork surface: links out when a live URL exists. */
function Surface({ project, chrome, className }: { project: Project; chrome?: boolean; className?: string }) {
  const art = <ExhibitionArtwork project={project} chrome={chrome} className={className} />;
  if (!project.liveUrl) return art;
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noreferrer"
      tabIndex={-1}
      aria-hidden
      data-cursor="view"
      className="block h-full w-full"
    >
      {art}
    </a>
  );
}

function FloorNumeral({ number, dark }: { number: string; dark: boolean }) {
  return (
    <div
      data-cull={440} style={place(900, 520, -620, MUSEUM.floorY - 2, 700, "rotateX(90deg)")}
      className={`museum-plane font-display text-[520px] leading-none ${dark ? "text-white/[0.06]" : "text-ink/[0.07]"}`}
    >
      {number}
    </div>
  );
}

function WallPlaque({ project }: { project: Project }) {
  return (
    <div
      data-cull={-30} style={place(560, 300, -MUSEUM.width / 2 + 2, -40, 250, "rotateY(90deg)")}
      className={`museum-plane flex flex-col justify-between border p-10 ${
        project.exhibit === "cinematic"
          ? "border-white/15 bg-[#191919] text-ivory"
          : "border-ink/10 bg-[#f4f2ec] text-ink"
      }`}
    >
      <span className="font-mono text-[18px] uppercase tracking-[0.3em] opacity-60">
        Exhibit Nº {project.number}
      </span>
      <span className="font-display text-[64px] leading-[0.9]">{project.title}</span>
      <span className="font-mono text-[16px] uppercase tracking-[0.25em] opacity-60">
        {project.category} · {project.year}
      </span>
    </div>
  );
}

function FloorShadow({ w, h, x, z, opacity = 0.35 }: { w: number; h: number; x: number; z: number; opacity?: number }) {
  return (
    <div
      data-anim="shadow"
      data-cull={z - h / 2} style={{
        ...place(w, h, x, MUSEUM.floorY - 1, z, "rotateX(90deg)"),
        background: `radial-gradient(ellipse at center, rgb(0 0 0 / ${opacity}), transparent 68%)`,
      }}
      className="museum-plane"
    />
  );
}

/* 01 — A large display hovering over the floor. */
function Floating({ project }: { project: Project }) {
  return (
    <>
      <FloorShadow w={1100} h={420} x={200} z={0} />
      <div data-cull={-60} style={place(1300, 800, 200, -60, 0)}>
        <div data-anim="float" className="h-full w-full preserve-3d">
          <Surface project={project} chrome className="h-full w-full" />
        </div>
      </div>
      {/* Thin suspension wires */}
      {[-350, 750].map((x) => (
        <div key={x} className="museum-plane bg-ink/25" data-cull={0} style={place(1, 440, x, -680, 0)} />
      ))}
    </>
  );
}

/* 02 — A framed piece on a free-standing gallery partition. */
function Framed({ project }: { project: Project }) {
  const wallH = MUSEUM.floorY - -720;
  return (
    <>
      <FloorShadow w={1700} h={200} x={180} z={-260} opacity={0.25} />
      {/* Solid partition; the glow and caption are separate small planes so the wall stays a plain colour layer. */}
      <div
        data-cull={-300} style={{ ...place(2100, wallH, 180, MUSEUM.floorY - wallH / 2, -300), background: "#ebe7dc" }}
        className="museum-plane"
      />
      <div
        data-anim="light"
        className="museum-plane"
        data-cull={-300} style={{
          ...place(1300, 760, 130, -330, -298),
          background: "radial-gradient(ellipse at center, rgb(255 250 240 / 0.9), transparent 68%)",
        }}
      />
      <div
        className="museum-plane font-mono text-[15px] uppercase leading-relaxed tracking-[0.2em] text-ink/50"
        data-cull={-300} style={place(300, 120, 900, 420, -298)}
      >
        {project.category}
        <br />
        {project.tech.join(" · ")}
      </div>
      <div data-cull={-450} style={place(1220, 800, 130, -200, -280)}>
        <div
          data-anim="frame"
          className="h-full w-full bg-[#1b1b1b] p-[22px] shadow-[0_24px_40px_-20px_rgb(0_0_0/0.5)]"
        >
          <div className="h-full w-full bg-[#f6f4ee] p-[46px]">
            <Surface project={project} className="h-full w-full" />
          </div>
        </div>
      </div>
    </>
  );
}

/* 03 — Browser windows separated in space. */
function Layered({ project }: { project: Project }) {
  return (
    <>
      <FloorShadow w={1500} h={560} x={250} z={-150} opacity={0.22} />
      <div data-cull={-520} style={place(1020, 640, -120, -250, -520)}>
        <div data-anim="back" className="h-full w-full preserve-3d">
          <Surface project={project} chrome className="h-full w-full opacity-90" />
        </div>
      </div>
      <div data-cull={-290} style={place(1060, 660, 300, -30, -160)}>
        <div data-anim="mid" className="h-full w-full preserve-3d">
          <Surface project={project} chrome className="h-full w-full" />
        </div>
      </div>
      <div data-cull={-290} style={place(380, 740, 860, 90, 200)}>
        <div
          data-anim="front"
          className="h-full w-full rounded-[54px] bg-[#141414] p-[14px] shadow-[0_24px_40px_-20px_rgb(0_0_0/0.5)]"
        >
          <div className="h-full w-full overflow-hidden rounded-[42px]">
            <Surface project={project} className="h-full w-full" />
          </div>
        </div>
      </div>
      {/* Annotation lines */}
      <div
        className="museum-plane font-mono text-[18px] uppercase tracking-[0.25em] text-ink/50"
        data-cull={-520} style={place(420, 40, -700, -640, -520)}
      >
        Fig. A — Desktop / Tablet / Mobile
      </div>
    </>
  );
}

/* 04 — Dark room, full-width artwork revealed by spotlights. */
function Cinematic({ project }: { project: Project }) {
  return (
    <>
      <div
        className="museum-plane"
        data-cull={-760} style={{
          ...place(1800, 900, 120, -170, -760),
          background: "radial-gradient(ellipse at center, rgb(195 148 102 / 0.22), transparent 62%)",
        }}
        data-anim="halo"
      />
      <div data-cull={-700} style={place(2100, 1060, 120, -190, -700)}>
        <div className="relative h-full w-full">
          <Surface project={project} className="h-full w-full" />
          <div data-anim="cover" className="pointer-events-none absolute inset-0 bg-[#0b0b0b]" />
        </div>
      </div>
      {[-520, 760].map((x) => (
        <div
          key={x}
          data-anim="beam"
          className="museum-plane"
          data-cull={-560} style={{
            ...place(620, 1100, x, -160, -560),
            background: "linear-gradient(to bottom, rgb(255 244 226 / 0.22), rgb(255 244 226 / 0))",
            clipPath: "polygon(45% 0, 55% 0, 100% 100%, 0 100%)",
          }}
        />
      ))}
      <div
        className="museum-plane"
        data-cull={-730} style={{
          ...place(1600, 460, 120, MUSEUM.floorY - 1, -380, "rotateX(90deg)"),
          background: "radial-gradient(ellipse at center, rgb(255 238 214 / 0.16), transparent 65%)",
        }}
        data-anim="pool"
      />
    </>
  );
}
