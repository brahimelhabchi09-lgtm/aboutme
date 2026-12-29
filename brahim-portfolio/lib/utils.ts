export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

/** Small deterministic random generator so server and client agree. */
export function seededRandom(seed: number) {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

export function scrollToId(
  href: string,
  lenis: { scrollTo: (target: string | HTMLElement | number, options?: Record<string, unknown>) => void } | null,
) {
  if (href === "#home" || href === "#top") {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis && !reduce) lenis.scrollTo(0, { duration: 1.5 });
    else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    return;
  }

  const element = document.querySelector(href);
  if (!element) return;
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (lenis && !reduce) {
    lenis.scrollTo(element as HTMLElement, { offset: -64, duration: 1.5 });
  } else {
    element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
}
