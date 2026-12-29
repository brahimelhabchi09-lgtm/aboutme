"use client";

import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/lib/hooks";
import HakiOverlay from "@/components/ui/HakiOverlay";
import { Sparkle } from "@/components/ui/Icons";
import SectionBlend from "@/components/ui/SectionBlend";

/**
 * Signature interaction: one press releases Conqueror's Haki over the whole
 * screen, then reveals the strongest verified projects as manga panels.
 */
export default function Haki() {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setActive(false);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 80);
  };

  return (
    <section
      id="haki"
      aria-labelledby="haki-heading"
      className="relative overflow-hidden bg-[#060205] py-28 text-white md:py-36"
    >
      {/* Red and black energy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(180,10,30,0.38)_0%,rgba(6,2,5,0)_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(115deg,rgba(255,255,255,0.028)_0px,rgba(255,255,255,0.028)_2px,transparent_2px,transparent_14px)]"
      />

      {/* Soft seams: dusk falls out of the parchment voyage, crimson night dissolves into dawn */}
      <SectionBlend preset="haki-top" />
      <SectionBlend preset="haki-bottom" />

      <div className="shell relative flex flex-col items-center text-center">
        <p className="eyebrow flex items-center gap-3 text-haki">
          <Sparkle className="h-3.5 w-3.5" />
          Signature — Haki Activation
        </p>
        <h2
          id="haki-heading"
          className="mt-4 font-display text-[15vw] uppercase leading-[0.84] sm:text-[7rem] lg:text-[8.5rem]"
        >
          Conqueror&apos;s
          <span className="block text-haki [text-shadow:0_0_60px_rgba(225,29,46,0.65)]">Haki</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
          The strongest captains do not ask for attention. They take the room. Press the button to
          release Brahim&apos;s Haki. The screen will shake. Your cursor will push the energy. Then
          the strongest projects step forward.
        </p>

        <div className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute -inset-4 animate-pulse-ring rounded-full border-2 border-haki/50"
          />
          <span
            aria-hidden="true"
            className="absolute -inset-4 animate-pulse-ring rounded-full border-2 border-haki/35"
            style={{ animationDelay: "1.2s" }}
          />
          <span
            aria-hidden="true"
            className="absolute -inset-12 animate-pulse-soft rounded-full bg-haki/25 blur-3xl"
          />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setActive(true)}
            aria-haspopup="dialog"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border-2 border-haki bg-gradient-to-r from-[#7c0614] via-[#c2102a] to-[#7c0614] px-9 py-5 font-display text-2xl uppercase tracking-[0.12em] text-white shadow-[0_0_60px_rgba(225,29,46,0.5)] transition-transform duration-300 hover:scale-[1.05] focus-visible:outline-white md:px-12 md:text-3xl"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.35),transparent)] transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative h-3 w-3 rounded-full bg-white shadow-[0_0_18px_6px_rgba(255,255,255,0.8)]" />
            <span className="relative">Activate Haki</span>
          </button>
        </div>

        <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.28em] text-white/35">
          One press · full screen · Esc to stop
        </p>
      </div>

      <AnimatePresence>{active && <HakiOverlay reduced={reduced} onClose={close} />}</AnimatePresence>
    </section>
  );
}
