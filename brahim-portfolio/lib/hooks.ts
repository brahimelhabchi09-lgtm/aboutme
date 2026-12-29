"use client";

import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { isVoyageReady, VOYAGE_READY_EVENT } from "@/lib/voyage";

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

/** True after the first client render. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** True once the intro curtain has lifted (or was skipped). */
export function useVoyageStarted() {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (isVoyageReady()) {
      setStarted(true);
      return;
    }
    const onReady = () => setStarted(true);
    window.addEventListener(VOYAGE_READY_EVENT, onReady);
    return () => window.removeEventListener(VOYAGE_READY_EVENT, onReady);
  }, []);

  return started;
}

/** Locks page scroll while an overlay is open, including Lenis. */
export function useScrollLock(active: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!active) return;
    lenis?.stop();
    document.documentElement.classList.add("voyage-lock");

    return () => {
      document.documentElement.classList.remove("voyage-lock");
      lenis?.start();
    };
  }, [active, lenis]);
}

export function useEscape(active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onEscape]);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Keeps keyboard focus inside a dialog. On activation it focuses the
 * container itself (give it tabIndex={-1}), Tab and Shift+Tab cycle through
 * the visible controls inside it, and on deactivation focus returns to the
 * element that opened the dialog. Tab therefore never reaches the page behind
 * a modal overlay.
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = ref.current;
    if (!root) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusables = () =>
      Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
        if (el.tabIndex < 0) return false;
        if (el.closest("[inert], [aria-hidden='true']")) return false;
        const style = window.getComputedStyle(el);
        return style.visibility !== "hidden" && style.display !== "none" && el.getClientRects().length > 0;
      });

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        root.focus({ preventScroll: true });
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (!(current instanceof HTMLElement) || !root.contains(current) || current === root) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey, true);
    root.focus({ preventScroll: true });

    return () => {
      document.removeEventListener("keydown", onKey, true);
      if (previous && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [ref, active]);
}
