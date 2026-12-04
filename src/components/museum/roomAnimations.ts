import type { ExhibitStyle } from "@/data/projects";

/**
 * Adds the per-exhibit "come alive" animation to the camera timeline.
 * Only leaf elements get opacity changes (opacity on a preserve-3d
 * parent would flatten the scene).
 */
export function animateRoom(
  tl: gsap.core.Timeline,
  room: HTMLElement,
  style: ExhibitStyle,
  at: number,
  duration: number,
) {
  const q = (name: string) => room.querySelectorAll<HTMLElement>(`[data-anim="${name}"]`);
  const ease = "power2.out";

  switch (style) {
    case "floating":
      tl.fromTo(q("float"), { y: 220, rotationX: 14 }, { y: 0, rotationX: 0, duration, ease }, at);
      tl.fromTo(q("shadow"), { opacity: 0.2, scale: 0.6 }, { opacity: 1, scale: 1, duration, ease }, at);
      break;

    case "framed":
      tl.fromTo(q("frame"), { rotationY: -16, x: -60 }, { rotationY: 0, x: 0, duration, ease }, at);
      tl.fromTo(q("light"), { opacity: 0 }, { opacity: 1, duration: duration * 0.8 }, at + duration * 0.2);
      break;

    case "layered":
      tl.fromTo(q("back"), { z: 380, x: 200 }, { z: 0, x: 0, duration, ease }, at);
      tl.fromTo(q("mid"), { rotationY: 14 }, { rotationY: 0, duration, ease }, at);
      tl.fromTo(q("front"), { z: -420, x: -420, rotationY: -20 }, { z: 0, x: 0, rotationY: 0, duration, ease }, at);
      break;

    case "cinematic":
      tl.fromTo(q("beam"), { opacity: 0 }, { opacity: 1, duration: duration * 0.5 }, at);
      tl.fromTo(q("cover"), { opacity: 1 }, { opacity: 0, duration: duration * 0.7 }, at + duration * 0.3);
      tl.fromTo(q("halo"), { opacity: 0 }, { opacity: 1, duration }, at + duration * 0.3);
      tl.fromTo(q("pool"), { opacity: 0 }, { opacity: 1, duration }, at + duration * 0.3);
      break;
  }
}
