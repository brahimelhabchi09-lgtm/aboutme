"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type IslandProject } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useEscape, useMediaQuery, useMounted, useReducedMotion } from "@/lib/hooks";
import { ArrowUpRight, CheckIcon, CloseIcon, GitHubIcon, Sparkle } from "@/components/ui/Icons";
import IslandExplorer from "@/components/islands/IslandExplorer";
import SectionBlend from "@/components/ui/SectionBlend";

function IslandPanel({
  project,
  reduced,
  mobile,
  onClose,
}: {
  project: IslandProject;
  reduced: boolean;
  mobile: boolean;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 90);
    return () => window.clearTimeout(timer);
  }, [project.slug]);

  const motionProps = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 50 },
      };

  return (
    <motion.aside
      key={project.slug}
      {...motionProps}
      transition={{ duration: reduced ? 0.15 : 0.5, ease: [0.16, 1, 0.3, 1] }}
      role="dialog"
      aria-label={`Island ${project.n}: ${project.island} — ${project.title}`}
      className="sheet-scroll absolute bottom-0 left-0 right-0 z-30 max-h-[74%] overflow-y-auto rounded-t-3xl border-t border-gold/30 bg-[#06141f]/95 shadow-[0_-20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl md:bottom-4 md:left-auto md:right-4 md:top-24 md:max-h-none md:w-[430px] md:rounded-3xl md:border"
      data-lenis-prevent={mobile ? "" : undefined}
    >
      {/* Island art */}
      <div className="relative h-40 w-full overflow-hidden md:h-48 md:rounded-t-3xl">
        <Image
          src={project.art}
          alt={`Illustration of ${project.island}`}
          fill
          sizes="(min-width: 768px) 430px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06141f] via-[#06141f]/25 to-transparent" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close island details and sail back"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-foam/25 bg-[#04101d]/80 text-foam backdrop-blur transition-colors hover:border-gold hover:text-gold"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
        <div className="absolute bottom-3 left-4 right-4">
          <p className="eyebrow" style={{ color: project.accent }}>
            Island {project.n} · {project.island}
          </p>
          <p className="mt-1 font-marine text-[10px] font-bold uppercase tracking-[0.24em] text-foam/70">
            {project.tag}
          </p>
        </div>
      </div>

      <div className="px-5 pb-6 pt-4 md:px-6">
        <h3 className="font-display text-3xl uppercase leading-[0.95] text-foam md:text-[2.35rem]">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-foam/80">{project.summary}</p>

        {project.visual && (
          <figure className="mt-4 overflow-hidden rounded-xl border border-foam/15 bg-white">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.visual.src}
                alt={project.visual.alt}
                fill
                loading="eager"
                sizes="(min-width: 768px) 382px, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="border-t border-foam/10 bg-[#06141f] px-3 py-2 text-[11px] leading-relaxed text-foam/70">
              {project.visual.caption}
            </figcaption>
          </figure>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-300">
            <CheckIcon className="h-3 w-3" />
            Verified from README
          </span>
        </div>

        <h4 className="eyebrow mt-5 text-foam/70">Technologies</h4>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-md border border-foam/15 bg-foam/[0.04] px-2 py-1 text-[11px] font-semibold text-foam/85"
            >
              {item}
            </li>
          ))}
        </ul>

        <h4 className="eyebrow mt-5 text-foam/70">Features</h4>
        <ul className="mt-2.5 space-y-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-foam/80">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: project.accent }}
              />
              {feature}
            </li>
          ))}
        </ul>

        {project.results && (
          <>
            <h4 className="eyebrow mt-5 text-foam/70">Recorded results</h4>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {project.results.map((result) => (
                <li
                  key={result}
                  className="rounded-md bg-gold px-2.5 py-1 font-display text-sm uppercase tracking-wide text-ink"
                >
                  {result}
                </li>
              ))}
            </ul>
          </>
        )}

        {project.note && (
          <p className="mt-4 rounded-lg border border-foam/10 bg-foam/[0.03] p-3 text-xs leading-relaxed text-foam/60">
            {project.note}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-foam"
          >
            <GitHubIcon className="h-4 w-4" />
            Open on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              Live demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-foam/20 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-foam/80 transition-colors hover:border-gold hover:text-gold"
          >
            Sail back
          </button>
        </div>
        {!project.demo && (
          <p className="mt-3 text-[11px] leading-relaxed text-foam/65">
            No live demo link is published in this repository yet.
          </p>
        )}
      </div>
    </motion.aside>
  );
}

/**
 * Island exploration. Every real GitHub project is an island on a painted
 * Grand Line sea chart; choosing one opens its log sheet.
 */
export default function Projects() {
  const reduced = useReducedMotion();
  const narrow = useMediaQuery("(max-width: 1023px)");
  const mounted = useMounted();
  const [selected, setSelected] = useState<number | null>(null);
  const lastSelectedRef = useRef<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Sea-chart view from 1024px up; island grid on phones and tablets, with reduced motion and before hydration.
  const showMap = mounted && !narrow && !reduced;

  const handleSelect = useCallback((index: number | null) => {
    if (index !== null) {
      lastSelectedRef.current = index;
      // Remember which control opened the log sheet (island card or chip), so focus returns to it on close.
      const active = document.activeElement;
      triggerRef.current =
        active instanceof HTMLElement
          ? active.closest<HTMLElement>("[data-island-chip], [data-island-card]")
          : null;
    }
    setSelected(index);
  }, []);

  const handleClose = useCallback(() => {
    const trigger = triggerRef.current;
    const last = lastSelectedRef.current;
    setSelected(null);
    window.setTimeout(() => {
      if (trigger && trigger.isConnected) trigger.focus({ preventScroll: true });
      else if (last !== null) {
        document.querySelector<HTMLButtonElement>(`[data-island-chip="${last}"]`)?.focus({ preventScroll: true });
      }
    }, 60);
  }, []);

  useEscape(selected !== null, handleClose);

  return (
    <section
      id="islands"
      aria-labelledby="islands-heading"
      className="relative h-[100svh] min-h-[700px] overflow-hidden bg-[#04101d]"
    >
      {/* Sea chart */}
      <div className="absolute inset-0">
        <IslandExplorer map={showMap} mobile={narrow} selected={selected} onSelect={handleSelect} />
      </div>

      {/* Soft seams: night sea above, sunset rising into the parchment voyage below */}
      <SectionBlend preset="islands-top" />
      <SectionBlend
        preset="islands-bottom"
        height={showMap ? "clamp(15rem, 34vh, 24rem)" : "clamp(6rem, 13vh, 9rem)"}
      />

      {/* Header */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <div className="shell flex flex-col gap-4 pt-24 md:flex-row md:items-end md:justify-between md:pt-28">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold">
              <Sparkle className="h-3.5 w-3.5" />
              Projects — Island Exploration
            </p>
            <h2
              id="islands-heading"
              className="mt-3 font-display text-[13vw] uppercase leading-[0.84] text-foam [text-shadow:0_6px_24px_rgba(0,0,0,0.6)] sm:text-6xl xl:text-7xl"
            >
              The Grand <span className="text-gold">Line</span>
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-relaxed text-foam/70 md:block">
            Four islands. Four real projects from GitHub. Click an island, or its name, to open its
            log sheet.
          </p>
        </div>
      </div>

      {/* Island selector */}
      <div className="absolute inset-x-0 bottom-0 z-20 pb-5 md:pb-7">
        <div className="shell">
          <div
            role="group"
            aria-label="Choose an island"
            className="no-scrollbar pointer-events-auto flex gap-2 overflow-x-auto pb-1"
          >
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                data-island-chip={index}
                onClick={() => handleSelect(index)}
                aria-pressed={selected === index}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md transition-colors duration-300 focus-visible:outline-foam",
                  selected === index
                    ? "border-gold bg-gold text-ink"
                    : "border-foam/20 bg-[#04101d]/70 text-foam/85 hover:border-gold hover:text-gold",
                )}
              >
                <span className="font-display text-base leading-none">{project.n}</span>
                {project.island}
                <span
                  className={cn(
                    "hidden text-[9px] font-medium normal-case tracking-normal sm:inline",
                    selected === index ? "text-ink/70" : "text-foam/70",
                  )}
                >
                  · {project.tag}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Log sheet */}
      <AnimatePresence>
        {selected !== null && (
          <IslandPanel
            project={projects[selected]}
            reduced={reduced}
            mobile={narrow}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
