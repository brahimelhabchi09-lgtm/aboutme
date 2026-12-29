"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { powers, type Power } from "@/lib/data";
import { useEscape, useFocusTrap, useMediaQuery, useScrollLock } from "@/lib/hooks";
import PowerIcon from "@/components/ui/PowerIcon";
import { CloseIcon, Sparkle } from "@/components/ui/Icons";
import SectionBlend from "@/components/ui/SectionBlend";

gsap.registerPlugin(ScrollTrigger);

function PowerModal({ power, onClose }: { power: Power; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [stamp, setStamp] = useState(false);
  const mobile = useMediaQuery("(max-width: 1023px)");

  useScrollLock(true);
  useEscape(true, onClose);
  useFocusTrap(modalRef, true);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setStamp(true), reduce ? 0 : 620);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      ref={modalRef}
      tabIndex={-1}
      className="fixed inset-0 z-[150] flex items-end justify-center outline-none sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={`${power.skill}: ${power.epithet}`}
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close power details"
        tabIndex={-1}
        className="absolute inset-0 cursor-default bg-[#020810]/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ y: 70, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 60, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border bg-[#071625] shadow-2xl sm:rounded-3xl"
        style={{ borderColor: `${power.color}66` }}
      >
        {/* Coloured energy backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(85% 60% at 50% 0%, ${power.color}38 0%, rgba(7,22,37,0) 68%)`,
          }}
        />

        {/* Power-up rings behind the icon */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 -translate-y-1/2">
          <span
            className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-60 animate-pulse-ring"
            style={{ borderColor: power.color }}
          />
          <span
            className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-40 animate-pulse-ring"
            style={{ borderColor: power.color, animationDelay: "0.8s" }}
          />
        </div>

        {/* Energy sweep */}
        <span
          aria-hidden="true"
          className="power-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div
          className="sheet-scroll relative overflow-y-auto px-6 pb-7 pt-7 md:px-10 md:pb-9"
          data-lenis-prevent={mobile ? "" : undefined}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow pt-1" style={{ color: power.color }}>
              {power.fruit} · {power.type}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foam/20 text-foam transition-colors hover:border-gold hover:text-gold"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-1 flex flex-col items-center text-center">
            <div className="power-open">
              <PowerIcon
                icon={power.icon}
                color={power.color}
                className="h-36 w-36 md:h-40 md:w-40"
                animated={false}
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <h3 className="font-display text-5xl uppercase leading-none text-foam md:text-6xl">
                {power.skill}
              </h3>
              {stamp && (
                <span
                  className="stamp-in inline-block rounded-sm border-2 border-haki px-2 py-1 font-marine text-[9px] font-bold uppercase tracking-[0.2em] text-haki"
                  style={{ transform: "rotate(-9deg)" }}
                >
                  Power activated
                </span>
              )}
            </div>
            <p className="mt-1.5 font-pirate text-2xl text-gold md:text-3xl">{power.epithet}</p>
          </div>

          <p className="mt-5 text-base leading-relaxed text-foam/80 md:text-lg">{power.description}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="eyebrow text-foam/45">Abilities</h4>
              <ul className="mt-3 space-y-2">
                {power.abilities.map((ability) => (
                  <li key={ability} className="flex items-start gap-2.5 text-sm leading-relaxed text-foam/85">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: power.color }}
                    />
                    {ability}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="eyebrow text-foam/45">Fruit model</h4>
              <p className="mt-3 text-sm leading-relaxed text-foam/80">{power.model}</p>
              <p className="mt-5 text-xs leading-relaxed text-foam/45">
                Fruit names and types are original pirate flavour written for this portfolio. The
                skills and project details are real.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Skills as Devil Fruits. Each card carries an original animated ability
 * icon; opening a card runs a short power activation sequence and shows the
 * full, real skill description.
 */
export default function Powers() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Power | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(grid.querySelectorAll(".power-card"), {
        y: 56,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.07,
        scrollTrigger: { trigger: grid, start: "top 82%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".powers-fade", section).forEach((element) => {
        gsap.from(element, {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="powers"
      aria-labelledby="powers-heading"
      className="relative overflow-hidden bg-[#040d18] py-24 md:py-32"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_10%_0%,rgba(225,29,46,0.16)_0%,rgba(4,13,24,0)_60%),radial-gradient(55%_45%_at_95%_85%,rgba(56,189,248,0.13)_0%,rgba(4,13,24,0)_60%)]"
      />
      <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-[0.06]" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 hidden select-none font-display text-[16vw] uppercase leading-none text-foam/[0.03] xl:block"
      >
        Fruits
      </p>

      {/* Soft seams: rises out of the captain's ocean, sinks into the island chart */}
      <SectionBlend preset="powers-top" />
      <SectionBlend preset="powers-bottom" />

      <div className="shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="powers-fade eyebrow flex items-center gap-3 text-gold">
              <Sparkle className="h-3.5 w-3.5" />
              Skills — Devil Fruit Powers
            </p>
            <h2
              id="powers-heading"
              className="powers-fade mt-4 font-display text-[15vw] uppercase leading-[0.84] text-foam sm:text-[6.4rem] lg:text-[6rem] xl:text-[7rem]"
            >
              Devil Fruit
              <span className="block text-gold">Powers</span>
            </h2>
          </div>
          <p className="powers-fade max-w-md text-base leading-relaxed text-foam/70 md:text-lg">
            Eight fruits, eight real skills. Each one grants a different power. Open a fruit to
            activate it and read how Brahim uses it.
          </p>
        </div>

        <div ref={gridRef} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {powers.map((power, index) => (
            <button
              key={power.id}
              type="button"
              onClick={() => setActive(power)}
              style={{ "--tone": power.color } as CSSProperties}
              aria-label={`${power.skill}, ${power.epithet}. Open power details.`}
              className="power-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-foam/10 bg-[#081826]/85 p-5 text-left"
            >
              {/* Hover glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: power.color }}
              />
              {/* Light sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[420%]"
              />

              <div className="relative flex items-start justify-between">
                <PowerIcon
                  icon={power.icon}
                  color={power.color}
                  className="h-24 w-24 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                />
                <span className="power-tone font-display text-2xl leading-none text-foam/25">
                  0{index + 1}
                </span>
              </div>

              <div className="relative mt-4 flex-1">
                <p
                  className="font-marine text-[9px] font-bold uppercase tracking-[0.28em]"
                  style={{ color: power.color }}
                >
                  {power.fruit}
                </p>
                <h3 className="mt-1.5 font-display text-3xl uppercase leading-none text-foam">
                  {power.skill}
                </h3>
                <p className="mt-1 font-pirate text-lg leading-tight text-gold">{power.epithet}</p>
                <p className="mt-3 text-sm leading-relaxed text-foam/65">{power.short}</p>
              </div>

              <div className="relative mt-5 flex items-center justify-between border-t border-foam/10 pt-3 text-[10px] font-bold uppercase tracking-[0.22em]">
                <span className="text-foam/45">{power.type}</span>
                <span className="power-tone flex items-center gap-1.5 text-foam/70">
                  Awaken
                  <Sparkle className="h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <PowerModal power={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
