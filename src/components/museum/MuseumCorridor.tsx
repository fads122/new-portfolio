import type { Project } from "@/data/projects";
import { MUSEUM, WALL_HEIGHT, endWallZ, roomZ } from "./geometry";

type Segment = { center: number; length: number; dark: boolean; key: string };

/**
 * One short shell per room so far/behind segments can be culled.
 * Detail is solid-colour bands only — Chrome keeps those as cheap quads.
 * No gradients, no hairlines, no giant unculled corridor.
 */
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
    floor: "#b4bccb",
    runner: "#d5dce8",
    runnerEdge: "#8fa0c4",
    joint: "#a5aec0",
    wall: "#eef1f6",
    wainscot: "#cfd6e3",
    rail: "#b3bccd",
    pilaster: "#e3e8f0",
    cove: "#3657ff",
    ceiling: "#e6ebf3",
    beam: "#d8dfea",
    lightStrip: "#ffffff",
    door: "#c3ccdb",
  },
  dark: {
    floor: "#0a101c",
    runner: "#121a2c",
    runnerEdge: "#2a3a66",
    joint: "#141c2e",
    wall: "#0e1524",
    wainscot: "#151d2f",
    rail: "#1f2a42",
    pilaster: "#121a2b",
    cove: "#5b74ff",
    ceiling: "#080d18",
    beam: "#0d1322",
    lightStrip: "#1c2747",
    door: "#1a2438",
  },
};

/**
 * Every plane is one solid colour. Chrome draws those as plain quads with no
 * texture to paint or upload, so the detail below costs almost nothing.
 * Details are ≥ 6px wide so they do not shimmer when seen at grazing angles,
 * and they live inside the segment node, so they are culled with it.
 */
function CorridorSegment({ center, length, dark }: Omit<Segment, "key">) {
  const W = MUSEUM.width;
  const H = WALL_HEIGHT;
  const { floorY, ceilingY } = MUSEUM;
  const near = center + length / 2;
  const far = center - length / 2;
  const len = length + 2;
  const O = 12;
  const c = dark ? PALETTE.dark : PALETTE.light;
  const WAINSCOT = 340;
  const RUNNER = 960;
  const BAY = 1400; // spacing of pilasters, beams and floor joints

  const plane = (w: number, h: number, color: string, transform: string) => ({
    width: w,
    height: h,
    background: color,
    transformOrigin: "0 0" as const,
    transform,
  });
  // Surfaces, each nudged 1–3px off its parent so planes never z-fight.
  const onFloor = (x: number, z: number, lift = 2) =>
    `translate3d(${x}px, ${floorY - lift}px, ${z}px) rotateX(90deg)`;
  const onCeiling = (x: number, z: number, drop = 2) =>
    `translate3d(${x}px, ${ceilingY + drop}px, ${z}px) rotateX(-90deg)`;
  const onLeft = (y: number, z: number, inset = 2) =>
    `translate3d(${-W / 2 + inset}px, ${y}px, ${z}px) rotateY(90deg)`;
  const onRight = (y: number, z: number, inset = 2) =>
    `translate3d(${W / 2 - inset}px, ${y}px, ${z}px) rotateY(-90deg)`;

  // Bays across the segment (interior positions only).
  const bays: number[] = [];
  for (let z = far + BAY / 2; z < near - 200; z += BAY) bays.push(z);

  const COVE_Y = ceilingY + 220; // thin accent line under the cornice
  const RAIL_Y = floorY - WAINSCOT - 14; // chair rail on top of the wainscot

  return (
    <div
      className="museum-node"
      style={{ left: 0, top: 0 }}
      data-cull-abs={far - 1}
      data-cull-near={near + 1}
    >
      {/* ── Base shell ── */}
      <div
        className="museum-plane"
        style={plane(
          W + 2 * O,
          len,
          c.floor,
          `translate3d(${-W / 2 - O}px, ${floorY}px, ${far - 1}px) rotateX(90deg)`,
        )}
      />
      <div
        className="museum-plane"
        style={plane(
          W + 2 * O,
          len,
          c.ceiling,
          `translate3d(${-W / 2 - O}px, ${ceilingY}px, ${near + 1}px) rotateX(-90deg)`,
        )}
      />
      <div
        className="museum-plane"
        style={plane(
          len,
          H + 2 * O,
          c.wall,
          `translate3d(${-W / 2}px, ${ceilingY - O}px, ${near + 1}px) rotateY(90deg)`,
        )}
      />
      <div
        className="museum-plane"
        style={plane(
          len,
          H + 2 * O,
          c.wall,
          `translate3d(${W / 2}px, ${ceilingY - O}px, ${far - 1}px) rotateY(-90deg)`,
        )}
      />

      {/* ── Floor: runner with accent borders, and stone joints between bays ── */}
      <div
        className="museum-plane"
        style={plane(RUNNER, len, c.runner, onFloor(-RUNNER / 2, far - 1, 1))}
      />
      {[-RUNNER / 2 - 18, RUNNER / 2 + 8].map((x) => (
        <div
          key={x}
          className="museum-plane"
          style={plane(10, len, c.runnerEdge, onFloor(x, far - 1))}
        />
      ))}
      {bays.map((z) => (
        <div
          key={`j${z}`}
          className="museum-plane"
          style={plane(W, 8, c.joint, onFloor(-W / 2, z, 1))}
        />
      ))}

      {/* ── Ceiling: two light strips and cross beams ── */}
      {[-0.22 * W, 0.22 * W - 40].map((x) => (
        <div
          key={x}
          className="museum-plane"
          style={plane(40, len, c.lightStrip, onCeiling(x, near + 1, 3))}
        />
      ))}
      {bays.map((z) => (
        <div
          key={`b${z}`}
          className="museum-plane"
          style={plane(W, 90, c.beam, onCeiling(-W / 2, z + 45))}
        />
      ))}

      {/* ── Walls: wainscot, chair rail, accent cove line and pilasters ── */}
      <div
        className="museum-plane"
        style={plane(
          len,
          WAINSCOT,
          c.wainscot,
          onLeft(floorY - WAINSCOT, near + 1, 1),
        )}
      />
      <div
        className="museum-plane"
        style={plane(
          len,
          WAINSCOT,
          c.wainscot,
          onRight(floorY - WAINSCOT, far - 1, 1),
        )}
      />
      <div
        className="museum-plane"
        style={plane(len, 14, c.rail, onLeft(RAIL_Y, near + 1))}
      />
      <div
        className="museum-plane"
        style={plane(len, 14, c.rail, onRight(RAIL_Y, far - 1))}
      />
      <div
        className="museum-plane"
        style={plane(len, 6, c.cove, onLeft(COVE_Y, near + 1))}
      />
      <div
        className="museum-plane"
        style={plane(len, 6, c.cove, onRight(COVE_Y, far - 1))}
      />
      {bays.map((z) => (
        <div
          key={`pl${z}`}
          className="museum-plane"
          style={plane(70, H, c.pilaster, onLeft(ceilingY, z + 35, 3))}
        />
      ))}
      {bays.map((z) => (
        <div
          key={`pr${z}`}
          className="museum-plane"
          style={plane(70, H, c.pilaster, onRight(ceilingY, z - 35, 3))}
        />
      ))}
    </div>
  );
}

function EntranceWall() {
  const W = MUSEUM.width;
  const { floorY, ceilingY, doorWidth, doorTop, entranceZ } = MUSEUM;
  const side = (W - doorWidth) / 2;
  const lintel = doorTop - ceilingY;
  const frame = 56;
  const c = PALETTE.light;

  const block = (w: number, h: number, x: number, y: number) => ({
    width: w,
    height: h,
    transformOrigin: "0 0" as const,
    transform: `translate3d(${x}px, ${y}px, ${entranceZ}px)`,
  });

  return (
    <div
      className="museum-node"
      style={{ left: 0, top: 0 }}
      data-cull-abs={entranceZ - 80}
    >
      <div
        className="museum-plane"
        style={{
          ...block(side, WALL_HEIGHT, -W / 2, ceilingY),
          background: c.wall,
        }}
      >
        <div
          className="absolute bottom-0 right-0 h-[340px] w-full"
          style={{ background: c.wainscot }}
        />
        <div className="absolute right-16 top-[46%] text-right font-mono text-[22px] uppercase tracking-[0.3em] text-ink/40">
          Wing A
          <br />
          Permanent collection
        </div>
      </div>
      <div
        className="museum-plane"
        style={{
          ...block(side, WALL_HEIGHT, doorWidth / 2, ceilingY),
          background: c.wall,
        }}
      >
        <div
          className="absolute bottom-0 left-0 h-[340px] w-full"
          style={{ background: c.wainscot }}
        />
        <div className="absolute left-16 top-[46%] font-mono text-[22px] uppercase tracking-[0.3em] text-ink/40">
          Rooms 01 — ∞
          <br />
          Please walk through
        </div>
      </div>
      <div
        className="museum-plane"
        style={{
          ...block(doorWidth, lintel, -doorWidth / 2, ceilingY),
          background: c.wall,
        }}
      >
        <div className="absolute inset-x-0 bottom-14 text-center font-mono text-[26px] uppercase tracking-[0.5em] text-ink/50">
          The main exhibition
        </div>
      </div>
      <div
        className="museum-plane"
        style={{
          ...block(frame, floorY - doorTop, -doorWidth / 2 - frame, doorTop),
          background: c.door,
        }}
      />
      <div
        className="museum-plane"
        style={{
          ...block(frame, floorY - doorTop, doorWidth / 2, doorTop),
          background: c.door,
        }}
      />
      <div
        className="museum-plane"
        style={{
          ...block(
            doorWidth + frame * 2,
            48,
            -doorWidth / 2 - frame,
            doorTop - 48,
          ),
          background: c.door,
        }}
      />
      {/* Thin accent reveal on the inside edge of the frame */}
      <div
        className="museum-plane"
        style={{
          ...block(6, floorY - doorTop, -doorWidth / 2 - 6, doorTop),
          background: c.cove,
          transform: `translate3d(${-doorWidth / 2 - 6}px, ${doorTop}px, ${entranceZ + 1}px)`,
        }}
      />
      <div
        className="museum-plane"
        style={{
          ...block(6, floorY - doorTop, doorWidth / 2, doorTop),
          background: c.cove,
          transform: `translate3d(${doorWidth / 2}px, ${doorTop}px, ${entranceZ + 1}px)`,
        }}
      />
      <div
        className="museum-plane"
        style={{
          ...block(doorWidth, 6, -doorWidth / 2, doorTop - 6),
          background: c.cove,
          transform: `translate3d(${-doorWidth / 2}px, ${doorTop - 6}px, ${entranceZ + 1}px)`,
        }}
      />
      <div
        className="museum-plane"
        style={{
          width: doorWidth + frame * 2,
          height: 44,
          background: c.door,
          transformOrigin: "0 0",
          transform: `translate3d(${-doorWidth / 2 - frame}px, ${floorY - 1}px, ${entranceZ + 4}px) rotateX(90deg)`,
        }}
      />
    </div>
  );
}

function EndWall({ z }: { z: number }) {
  const W = MUSEUM.width;
  const c = PALETTE.light;
  return (
    <div className="museum-node" style={{ left: 0, top: 0 }}>
      <div
        className="museum-plane"
        style={{
          width: W,
          height: WALL_HEIGHT,
          background: c.wall,
          transformOrigin: "0 0",
          transform: `translate3d(${-W / 2}px, ${MUSEUM.ceilingY}px, ${z}px)`,
        }}
      />
      <div
        className="museum-plane"
        style={{
          width: W,
          height: 340,
          background: c.wainscot,
          transformOrigin: "0 0",
          transform: `translate3d(${-W / 2}px, ${MUSEUM.floorY - 340}px, ${z + 1}px)`,
        }}
      />
      <div
        className="museum-plane flex flex-col items-center justify-center text-ink"
        style={{
          width: 1700,
          height: 700,
          transformOrigin: "0 0",
          transform: `translate3d(-850px, -440px, ${z + 3}px)`,
        }}
      >
        <p className="font-mono text-[24px] uppercase tracking-[0.4em] text-ink/50">
          End of the main exhibition
        </p>
        <p className="mt-8 font-display text-[200px] leading-[0.85] tracking-[-0.02em]">
          Continue <em className="text-gradient">onward</em>
        </p>
        <div className="mt-12 h-[180px] w-px bg-ink/30" />
      </div>
    </div>
  );
}
