"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onVoyageReady } from "@/lib/voyage";

gsap.registerPlugin(ScrollTrigger);

type LenisInstance = Lenis;

const LenisContext = createContext<LenisInstance | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Smooth scrolling powered by Lenis, synced with GSAP ScrollTrigger.
 * Starts paused while the intro runs and switches itself off when the
 * visitor prefers reduced motion.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<LenisInstance | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      window.addEventListener("load", () => ScrollTrigger.refresh());
      return;
    }

    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const instance = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      smoothWheel: true,
      syncTouch: false,
    });

    // Hold the page still until the intro curtain lifts.
    instance.stop();
    window.scrollTo(0, 0);
    setLenis(instance);

    instance.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const stopWaiting = onVoyageReady(() => {
      instance.start();
      window.setTimeout(() => ScrollTrigger.refresh(), 60);
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      stopWaiting();
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(onTick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
