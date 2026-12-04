import type { Project } from "@/data/projects";
import { MUSEUM, WALL_HEIGHT, endWallZ, roomZ } from "./geometry";

type Segment = { center: number; length: number; dark: boolean; key: string };

/** Floor, ceiling and walls, built as one segment per room so each room can have its own mood. */
export default function MuseumCorridor({ projects }: { projects: Project[] }) {
  const L = MUSEUM.roomSpacing;
  const entranceEnd = roomZ(0) + L / 2;
  const entranceStart = MUSEUM.startZ + 900;

  const segments: Segment[] = [
    {
      key: "entrance",
      center: (entranceStart + entranceEnd) / 2,
      length: entranceStart - entranceEnd,
      dark: false,
    },
    ...projects.map((p, i) => ({
      key: p.id,
      center: roomZ(i),
      length: L,
      dark: p.exhibit === "cinematic",
    })),
    {
      key: "exit",
      center: roomZ(projects.length - 1) - 0.75 * L,
      length: L / 2,
      // A dark last room carries on to the end wall; a light exit would peek past its artwork.
      dark: projects.at(-1)?.exhibit === "cinematic",
    },
  ];

  return (
    <>
      {segments.map(({ key, ...s }) => (
        <CorridorSegment key={key} {...s} />
      ))}
      <EntranceWall />
      <EndWall z={endWallZ(projects.length)} />
    </>
  );
}

const PALETTE = {
  light: {
    floor: "#d6cfbf",
    wall: "#e8e4d9",
    ceiling: "#efece4",
    floorLine: "rgb(23 23 23 / 0.07)",
    floorSheen: "rgb(255 255 255 / 0.18)",
    wallLine: "rgb(23 23 23 / 0.06)",
    baseboard: "rgb(23 23 23 / 0.1)",
    lightStrip: "rgb(255 255 255 / 0.95)",
  },
  dark: {
    floor: "#151515",
    wall: "#121212",
    ceiling: "#0d0d0d",
    floorLine: "rgb(255 255 255 / 0.04)",
    floorSheen: "rgb(195 148 102 / 0.06)",
    wallLine: "rgb(255 255 255 / 0.035)",
    baseboard: "rgb(255 255 255 / 0.05)",
    lightStrip: "rgb(255 255 255 / 0.05)",
  },
};

/**
 * Every plane here is a single solid colour. Chrome draws solid-colour layers
 * as plain quads with no texture to paint or upload, which is what keeps the
 * corridor smooth; the details are thin solid strips rather than gradients.
 */
function CorridorSegment({ center, length, dark }: Omit<Segment, "key">) {
  const W = MUSEUM.width;
  const H = WALL_HEIGHT;
  const { floorY, ceilingY } = MUSEUM;
  const near = center + length / 2;
  const far = center - length / 2;
  // Overlaps hide hairline seams: 2px between segments, O px where the walls
  // meet the floor and ceiling (otherwise the stage shows through at the corners).
  const len = length + 2;
  const O = 12;
  const c = dark ? PALETTE.dark : PALETTE.light;

  const plane = (w: number, h: number, color: string, transform: string) => ({
    width: w,
    height: h,
    background: color,
    transformOrigin: "0 0",
    transform,
  });

  const floorAt = (x: number) => `translate3d(${x}px, ${floorY - 1}px, ${far - 1}px) rotateX(90deg)`;
  const ceilingAt = (x: number) => `translate3d(${x}px, ${ceilingY + 1}px, ${near + 1}px) rotateX(-90deg)`;

  const crossings: number[] = [];
  for (let z = far + 350; z < near; z += 700) crossings.push(z);
  const pilasters: number[] = [];
  for (let z = far + 700; z < near; z += 1400) pilasters.push(z);

  return (
    <div className="museum-node" style={{ left: 0, top: 0 }} data-cull-abs={far - 1} data-cull-near={near + 1}>
      {/* Main surfaces */}
      <div
        className="museum-plane"
        style={plane(W + 2 * O, len, c.floor, `translate3d(${-W / 2 - O}px, ${floorY}px, ${far - 1}px) rotateX(90deg)`)}
      />
      <div
        className="museum-plane"
        style={plane(W + 2 * O, len, c.ceiling, `translate3d(${-W / 2 - O}px, ${ceilingY}px, ${near + 1}px) rotateX(-90deg)`)}
      />
      <div
        className="museum-plane"
        style={plane(len, H + 2 * O, c.wall, `translate3d(${-W / 2}px, ${ceilingY - O}px, ${near + 1}px) rotateY(90deg)`)}
      />
      <div
        className="museum-plane"
        style={plane(len, H + 2 * O, c.wall, `translate3d(${W / 2}px, ${ceilingY - O}px, ${far - 1}px) rotateY(-90deg)`)}
      />

      {/* Floor: centre sheen and tile joints */}
      <div className="museum-plane" style={plane(520, len, c.floorSheen, floorAt(-260))} />
      {[-900, -300, 300, 900].map((x) => (
        <div key={x} className="museum-plane" style={plane(3, len, c.floorLine, floorAt(x))} />
      ))}
      {crossings.map((z) => (
        <div
          key={z}
          className="museum-plane"
          style={plane(W, 3, c.floorLine, `translate3d(${-W / 2}px, ${floorY - 1}px, ${z}px) rotateX(90deg)`)}
        />
      ))}

      {/* Ceiling light strips */}
      {[-0.2 * W, 0.19 * W].map((x) => (
        <div key={x} className="museum-plane" style={plane(26, len, c.lightStrip, ceilingAt(x))} />
      ))}

      {/* Walls: pilaster joints and baseboards */}
      {pilasters.map((z) => (
        <div key={`l${z}`} className="museum-plane" style={plane(4, H, c.wallLine, `translate3d(${-W / 2 + 1}px, ${ceilingY}px, ${z}px) rotateY(90deg)`)} />
      ))}
      {pilasters.map((z) => (
        <div key={`r${z}`} className="museum-plane" style={plane(4, H, c.wallLine, `translate3d(${W / 2 - 1}px, ${ceilingY}px, ${z}px) rotateY(-90deg)`)} />
      ))}
      <div
        className="museum-plane"
        style={plane(len, 12, c.baseboard, `translate3d(${-W / 2 + 1}px, ${floorY - 12}px, ${near + 1}px) rotateY(90deg)`)}
      />
      <div
        className="museum-plane"
        style={plane(len, 12, c.baseboard, `translate3d(${W / 2 - 1}px, ${floorY - 12}px, ${far - 1}px) rotateY(-90deg)`)}
      />
    </div>
  );
}

/** Wall with a doorway that the camera walks through. */
function EntranceWall() {
  const W = MUSEUM.width;
  const { floorY, ceilingY, doorWidth, doorTop, entranceZ } = MUSEUM;
  const side = (W - doorWidth) / 2;
  const lintel = doorTop - ceilingY;

  const block = (w: number, h: number, x: number, y: number) => ({
    width: w,
    height: h,
    transformOrigin: "0 0",
    transform: `translate3d(${x}px, ${y}px, ${entranceZ}px)`,
  });

  return (
    <div className="museum-node" style={{ left: 0, top: 0 }} data-cull-abs={entranceZ - 80}>
      <div className="museum-plane bg-ivory-deep" style={block(side, WALL_HEIGHT, -W / 2, ceilingY)}>
        <div className="absolute right-16 top-[52%] text-right font-mono text-[22px] uppercase tracking-[0.3em] text-ink/40">
          Wing A
          <br />
          Permanent collection
        </div>
      </div>
      <div className="museum-plane bg-ivory-deep" style={block(side, WALL_HEIGHT, doorWidth / 2, ceilingY)}>
        <div className="absolute left-16 top-[52%] font-mono text-[22px] uppercase tracking-[0.3em] text-ink/40">
          Rooms 01 — ∞
          <br />
          Please walk through
        </div>
      </div>
      <div className="museum-plane bg-ivory-deep" style={block(doorWidth, lintel, -doorWidth / 2, ceilingY)}>
        <div className="absolute inset-x-0 bottom-14 text-center font-mono text-[26px] uppercase tracking-[0.5em] text-ink/50">
          The main exhibition
        </div>
      </div>
      {/* Door jamb shading */}
      <div
        className="museum-plane"
        style={{
          width: 80,
          height: floorY - doorTop,
          transformOrigin: "0 0",
          background: "linear-gradient(to right, rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.02))",
          transform: `translate3d(${-doorWidth / 2}px, ${doorTop}px, ${entranceZ}px) rotateY(90deg)`,
        }}
      />
    </div>
  );
}

function EndWall({ z }: { z: number }) {
  const W = MUSEUM.width;
  return (
    <div className="museum-node" style={{ left: 0, top: 0 }}>
      {/* Solid wall, with the lettering on its own smaller plane just in front. */}
      <div
        className="museum-plane bg-ivory-deep"
        style={{
          width: W,
          height: WALL_HEIGHT,
          transformOrigin: "0 0",
          transform: `translate3d(${-W / 2}px, ${MUSEUM.ceilingY}px, ${z}px)`,
        }}
      />
      <div
        className="museum-plane flex flex-col items-center justify-center text-ink"
        style={{
          width: 1700,
          height: 700,
          transformOrigin: "0 0",
          transform: `translate3d(-850px, -440px, ${z + 2}px)`,
        }}
      >
        <p className="font-mono text-[24px] uppercase tracking-[0.4em] text-ink/50">
          End of the main exhibition
        </p>
        <p className="mt-8 font-display text-[200px] leading-[0.85] tracking-[-0.02em]">
          Continue <em className="italic text-bronze">onward</em>
        </p>
        <div className="mt-12 h-[180px] w-px bg-ink/30" />
      </div>
    </div>
  );
}
