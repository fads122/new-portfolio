import type { ReactNode, Ref } from "react";

type Props = {
  swayRef: Ref<HTMLDivElement>;
  yawRef: Ref<HTMLDivElement>;
  worldRef: Ref<HTMLDivElement>;
  children: ReactNode;
};

/**
 * The virtual camera rig. Transforms on nested nodes compose like a real camera:
 *   sway  – small mouse-driven look-around (outermost, applied last)
 *   yaw   – the camera turning toward an exhibit
 *   world – the world translated opposite to the camera's position
 * Every node keeps preserve-3d, and none of them may get opacity/filter/overflow,
 * which would flatten the 3D scene.
 */
export default function MuseumCamera({ swayRef, yawRef, worldRef, children }: Props) {
  return (
    <div ref={swayRef} className="museum-node">
      <div ref={yawRef} className="museum-node" style={{ left: 0, top: 0 }}>
        <div ref={worldRef} className="museum-node" style={{ left: 0, top: 0 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
