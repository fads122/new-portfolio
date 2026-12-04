/**
 * Tiny store for overriding the navbar's colour from inside a scene
 * (e.g. the dark room of the 3D museum, which is not a DOM section).
 */
type Theme = "light" | "dark" | null;

let override: Theme = null;
const listeners = new Set<() => void>();

export function setNavOverride(theme: Theme) {
  if (theme === override) return;
  override = theme;
  listeners.forEach((l) => l());
}

export function getNavOverride() {
  return override;
}

export function subscribeNavOverride(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
