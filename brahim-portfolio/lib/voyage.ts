/**
 * Tiny gate between the cinematic intro and the rest of the page.
 * SmoothScroll waits for `markVoyageReady()` before it starts Lenis, and the
 * hero waits for the same signal so its entrance plays when the curtain lifts.
 */
let ready = false;
const listeners = new Set<() => void>();

export const INTRO_STORAGE_KEY = "grandline-voyage-seen";
export const VOYAGE_READY_EVENT = "grandline:voyage-ready";

export function isVoyageReady() {
  return ready;
}

export function markVoyageReady() {
  if (ready) return;
  ready = true;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(VOYAGE_READY_EVENT));
  }
  listeners.forEach((listener) => listener());
  listeners.clear();
}

export function onVoyageReady(listener: () => void) {
  if (ready) {
    listener();
    return () => {};
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
