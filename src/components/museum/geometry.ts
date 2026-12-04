import type { CSSProperties } from "react";
import type { ExhibitStyle } from "@/data/projects";

/**
 * World units are CSS pixels. The viewer looks down -Z.
 * Y grows downward (CSS convention), so the floor has a positive Y.
 */
export const MUSEUM = {
  /**
   * Must exceed the largest camera distance + the perspective (eye) distance
   * + the deepest exhibit, so the previous room is always behind the viewer.
   */
  roomSpacing: 4200,
  /** CSS perspective: the eye sits this far in front of the screen plane. */
  eye: 1000,
  width: 2600,
  floorY: 560,
  ceilingY: -900,
  entranceZ: 0,
  /** Where the camera starts, in front of the entrance wall. */
  startZ: 1150,
  /** Doorway in the entrance wall. */
  doorWidth: 1400,
  doorTop: -520,
} as const;

export const WALL_HEIGHT = MUSEUM.floorY - MUSEUM.ceilingY;

export const roomZ = (index: number) => -(index + 1) * MUSEUM.roomSpacing;

/** The end wall sits one full room beyond the last exhibit, behind an exit corridor. */
export const endWallZ = (count: number) => roomZ(count - 1) - MUSEUM.roomSpacing;

/**
 * Where the camera stands to look at each kind of exhibit (room-relative).
 * `distance` is from the exhibit to the screen plane; the eye is MUSEUM.eye further back.
 */
export type CameraPose = { x: number; y: number; distance: number; yaw: number };

export const CAMERA_POSE: Record<ExhibitStyle, CameraPose> = {
  floating: { x: -80, y: -40, distance: 1150, yaw: -3 },
  framed: { x: -60, y: -120, distance: 1200, yaw: 4 },
  layered: { x: 140, y: -40, distance: 1400, yaw: -5 },
  cinematic: { x: -120, y: -180, distance: 1600, yaw: 0 },
};

/**
 * Absolutely places a w×h element so that its centre sits at (x, y, z)
 * inside the current 3D node, with optional rotations.
 */
export function place(
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  rotate = "",
): CSSProperties {
  return {
    position: "absolute",
    width: w,
    height: h,
    left: -w / 2,
    top: -h / 2,
    transform: `translate3d(${x}px, ${y}px, ${z}px) ${rotate}`.trim(),
    transformStyle: "preserve-3d",
  };
}
