"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { captain } from "@/lib/data";
import { useIsomorphicLayoutEffect, useReducedMotion, useVoyageStarted } from "@/lib/hooks";
import { useLenis } from "@/components/providers/SmoothScroll";
import { scrollToId } from "@/lib/utils";
import CharacterStage from "@/components/character/CharacterStage";
import { ArrowUpRight, Sparkle } from "@/components/ui/Icons";

/**
 * Main stage after the intro: the anime captain stands on the deck of a
 * sunset sea while his name floats on the left. "Activate Haki" fires the
 * full Haki sequence around him (energy stays behind the character).
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const started = useVoyageStarted();
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const [haki, setHaki] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const hakiTimer = useRef<number | null>(null);

  const activateHaki = useCallback(() => {
    setBurstKey((key) => key + 1);
    setHaki(true);
    if (hakiTimer.current) window.clearTimeout(hakiTimer.current);
    hakiTimer.current = window.setTimeout(() => setHaki(false), 4600);
  }, []);

  useEffect(
    () => () => {
      if (hakiTimer.current) window.clearTimeout(hakiTimer.current);
    },
    [],
  );

  useIsomorphicLayoutEffect(() => {
    if (!started || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = sectionRef.current;
    const all = (selector: string) => scope.querySelectorAll(selector);
    const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.05 });

    tl.fromTo(all(".hero-line"), { yPercent: 112 }, { yPercent: 0, duration: 1.15, stagger: 0.12 }, 0).fromTo(
      all(".hero-fade"),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 },
      0.35,
    );

    return () => {
      tl.kill();
    };
  }, [started]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label={`${captain.name} — ${captain.role}, ${captain.specialty}`}
      className="relative min-h-[100svh] overflow-hidden bg-[#050d1f]"
    >
      {/* Anime key visual: sunset sea, wind, Haki energy and the captain. Pinned to
          one viewport height so a font swap in the text never moves the stage. */}
      <div className="absolute inset-x-0 top-0 h-[100svh]" aria-hidden="true">
        <CharacterStage variant="hero" haki={haki} burstKey={burstKey} reduced={reduced} />
      </div>

      {/* Legibility overlays */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,24,0.82)_0%,rgba(4,13,24,0.12)_16%,rgba(4,13,24,0.1)_34%,rgba(4,13,24,0.62)_52%,rgba(4,13,24,0.96)_72%,rgba(4,13,24,1)_100%)] md:hidden" />
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(4,13,24,0.9)_0%,rgba(4,13,24,0.66)_30%,rgba(4,13,24,0.14)_54%,rgba(4,13,24,0)_72%)] md:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[30%] bg-[linear-gradient(180deg,rgba(4,13,24,0)_0%,rgba(4,13,24,0.5)_55%,rgba(4,13,24,0.92)_86%,rgba(4,13,24,1)_100%)] md:block" />

      <div className="shell relative z-10 flex min-h-[100svh] flex-col pb-7 pt-[92px] md:pb-9 md:pt-[118px]">
        {/* Top line */}
        <div className="hero-fade flex items-center justify-between text-[10px] font-bold uppercase leading-4 tracking-[0.24em] text-foam/65 md:text-[11px]">
          <span className="flex items-center gap-2">
            <Sparkle className="h-3 w-3 text-gold" />
            Grand Line · Log 001
          </span>
          <span className="hidden sm:inline">
            {captain.location} · {captain.education}
          </span>
        </div>

        {/* Stage */}
        <div className="flex flex-1 flex-col justify-end pb-6 pt-[36svh] md:justify-center md:pb-0 md:pt-10 lg:items-start">
          <div className="max-w-full lg:max-w-[60%]">
            <p className="hero-fade eyebrow text-gold">The Grand Line portfolio of</p>

            <h1 className="mt-4 md:mt-5">
              <span className="-mb-[0.04em] block overflow-hidden pb-[0.07em]">
                <span className="hero-line block whitespace-nowrap font-display text-[19vw] uppercase leading-[0.8] tracking-[0.005em] text-foam [text-shadow:0_10px_40px_rgba(0,0,0,0.5)] sm:text-[16vw] lg:text-[9.6vw] xl:text-[9.2vw]">
                  Brahim
                </span>
              </span>
              <span className="-mb-[0.04em] block overflow-hidden pb-[0.07em] lg:pl-[4vw]">
                <span className="hero-line block whitespace-nowrap font-display text-[19vw] uppercase leading-[0.8] tracking-[0.005em] text-gold [text-shadow:0_10px_40px_rgba(0,0,0,0.5)] sm:text-[16vw] lg:text-[9.6vw] xl:text-[9.2vw]">
                  El Habchi
                </span>
              </span>
            </h1>

            <div className="hero-fade mt-6 md:mt-8">
              <p className="font-display text-xl uppercase leading-7 tracking-[0.16em] text-foam md:text-3xl md:leading-9 xl:text-4xl xl:leading-10">
                Full Stack Developer
              </p>
              <p className="mt-2 min-h-[2rem] font-marine text-[11px] font-bold uppercase leading-4 tracking-[0.28em] text-gold md:min-h-0 md:text-base md:leading-6">
                AI &amp; Machine Learning Enthusiast
              </p>
            </div>

            <div className="hero-fade mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <button
                type="button"
                onClick={() => scrollToId("#captain", lenis)}
                className="group inline-flex items-center gap-3 rounded-full bg-gold py-1.5 pl-6 pr-1.5 text-[11px] font-bold uppercase leading-4 tracking-[0.22em] text-ink shadow-[0_18px_45px_rgba(242,182,50,0.3)] transition-colors duration-500 hover:bg-foam"
              >
                Set Sail
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={activateHaki}
                aria-pressed={haki}
                className="group inline-flex items-center gap-2 rounded-full border border-haki/60 bg-haki/10 px-6 py-3.5 text-[11px] font-bold uppercase leading-4 tracking-[0.22em] text-foam backdrop-blur-sm transition-colors duration-300 hover:border-haki hover:bg-haki hover:text-white aria-pressed:border-haki aria-pressed:bg-haki aria-pressed:text-white"
              >
                <span className="h-2 w-2 rounded-full bg-haki transition-colors group-hover:bg-white group-aria-pressed:bg-white" />
                {haki ? "Haki Unleashed" : "Activate Haki"}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom line */}
        <div className="hero-fade flex items-end justify-between gap-6 text-[10px] font-bold uppercase leading-4 tracking-[0.24em] text-foam/60">
          <span className="flex items-center gap-3">
            <span className="relative block h-9 w-px overflow-hidden bg-foam/25">
              <span className="absolute inset-x-0 top-0 h-4 animate-scroll-dot bg-gold" />
            </span>
            <span className="leading-relaxed">
              Scroll to leave
              <br />
              the harbor
            </span>
          </span>
          <span className="hidden text-right sm:block">
            4 islands · 8 fruits
            <br />1 voyage
          </span>
        </div>
      </div>
    </section>
  );
}
