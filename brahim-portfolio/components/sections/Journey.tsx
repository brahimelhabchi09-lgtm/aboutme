"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { voyage, type VoyageChapter } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";
import { ArrowUpRight, Sparkle } from "@/components/ui/Icons";
import SectionBlend from "@/components/ui/SectionBlend";

gsap.registerPlugin(ScrollTrigger);

function JourneyIntro() {
  return (
    <div className="flex flex-col justify-between">
      <div>
        <p className="eyebrow flex items-center gap-3 text-[#9c1c22]">
          <Sparkle className="h-3.5 w-3.5" />
          Experience — The Pirate Journey
        </p>
        <h2
          id="journey-heading"
          className="mt-3 font-display text-[15vw] uppercase leading-[0.82] text-ink sm:text-7xl lg:text-[5.6rem]"
        >
          The
          <span className="block text-[#9c1c22]">Voyage</span>
        </h2>
      </div>
      <p className="mt-6 max-w-sm text-base leading-relaxed text-ink/75 md:text-lg">
        From the classroom at YouCode to real projects at sea. This is the log so far. Every
        chapter is a verified fact from Brahim&apos;s education and work.
      </p>
    </div>
  );
}

function ChapterCard({ chapter, index }: { chapter: VoyageChapter; index: number }) {
  const external = chapter.link?.startsWith("http");
  return (
    <article
      className={cn(
        "manga-frame relative flex w-[84vw] max-w-[430px] shrink-0 snap-center flex-col justify-between overflow-hidden bg-[#f5e8c8] p-6 text-ink md:w-[44vw] md:p-7 lg:w-[36vw] lg:max-w-[440px]",
        "min-h-[430px] lg:h-[62vh] lg:max-h-[560px]",
      )}
    >
      {/* Halftone corner */}
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute -right-10 -top-10 h-44 w-44 rotate-12 opacity-25"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-marine text-[10px] font-bold uppercase tracking-[0.26em] text-[#9c1c22]">
            {chapter.kind}
          </p>
          <p className="mt-1 font-pirate text-5xl leading-none text-ink/85">{chapter.n}</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-gold font-display text-xl text-ink">
          {index + 1}
        </span>
      </div>

      <div className="relative mt-6">
        <h3 className="font-display text-[12vw] uppercase leading-[0.9] text-ink md:text-[3.3rem]">
          {chapter.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-ink/80">{chapter.body}</p>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-2">
        {chapter.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border-2 border-ink/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
          >
            {tag}
          </span>
        ))}
        {chapter.link && (
          <a
            href={chapter.link}
            {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
            className="ml-auto inline-flex items-center gap-1.5 bg-ink px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-[#9c1c22] hover:text-foam"
          >
            {chapter.linkLabel ?? "Open"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

/**
 * The pirate journey: a horizontal timeline. On desktop GSAP pins the section
 * and scrolls the track sideways with the ship; on smaller screens and with
 * reduced motion it becomes a native swipeable row.
 */
export default function Journey() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useReducedMotion();
  const pinned = isDesktop && !reduced;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(1);

  useEffect(() => {
    if (!pinned) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          start: "top top",
          end: () => `+=${distance() + window.innerHeight * 0.15}`,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
            const next = Math.min(
              voyage.length,
              Math.max(1, Math.floor(self.progress * voyage.length) + 1),
            );
            setChapter(next);
          },
        },
      });
    }, section);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    const timer = window.setTimeout(refresh, 350);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [pinned]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className={cn(
        "relative overflow-hidden bg-parchment text-ink",
        pinned ? "h-[100svh]" : "py-20 md:py-24",
      )}
    >
      {/* Map paper atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_100%_0%,rgba(255,248,226,0.65)_0%,rgba(240,224,187,0)_55%),radial-gradient(70%_60%_at_0%_100%,rgba(120,76,30,0.3)_0%,rgba(240,224,187,0)_60%)]"
      />
      <div aria-hidden="true" className="paper-noise pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-[0.07]" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 bottom-0 hidden select-none font-display text-[20vw] uppercase leading-none text-ink/[0.045] xl:block"
      >
        Voyage
      </p>

      {/* Soft seams: clean parchment from the sunset above, warming into the Haki dusk below */}
      <SectionBlend preset="journey-top" />
      <SectionBlend preset="journey-bottom" />

      {pinned ? (
        <>
          <div
            ref={trackRef}
            className="flex h-full w-max items-center gap-6 px-[5vw] pb-16 pt-20"
          >
            <div className="flex h-[62vh] max-h-[560px] w-[30vw] max-w-[430px] shrink-0 flex-col justify-center">
              <JourneyIntro />
            </div>
            {voyage.map((item, index) => (
              <ChapterCard key={item.n} chapter={item} index={index} />
            ))}
          </div>

          {/* Route progress */}
          <div className="pointer-events-none absolute inset-x-[5vw] bottom-7 z-10 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-ink/70">
            <span className="tabular-nums">
              Chapter {String(chapter).padStart(2, "0")} / {String(voyage.length).padStart(2, "0")}
            </span>
            <div className="relative h-[3px] flex-1 bg-ink/20">
              <div
                ref={barRef}
                className="h-full origin-left bg-[#9c1c22]"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span className="hidden sm:inline">Keep sailing →</span>
          </div>
        </>
      ) : (
        <>
          <div className="shell relative">
            <JourneyIntro />
          </div>
          <div
            ref={trackRef}
            tabIndex={0}
            role="group"
            aria-label="Voyage chapters. Scroll sideways to read all five."
            className="no-scrollbar relative mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 pt-2 md:gap-6 md:px-10"
          >
            {voyage.map((item, index) => (
              <ChapterCard key={item.n} chapter={item} index={index} />
            ))}
            <span className="w-1 shrink-0" aria-hidden="true" />
          </div>
          {reduced && (
            <p className="shell relative mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-ink/70">
              Swipe sideways for all five chapters
            </p>
          )}
        </>
      )}
    </section>
  );
}
