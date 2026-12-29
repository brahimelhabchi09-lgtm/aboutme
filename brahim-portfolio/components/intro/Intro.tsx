"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { INTRO_STORAGE_KEY, markVoyageReady } from "@/lib/voyage";
import { captain } from "@/lib/data";
import { useEscape, useFocusTrap, useIsomorphicLayoutEffect, useReducedMotion } from "@/lib/hooks";
import CharacterStage from "@/components/character/CharacterStage";
import CompassDial from "@/components/ui/CompassDial";
import { ArrowUpRight } from "@/components/ui/Icons";

type Phase = "hidden" | "intro" | "exiting";

/**
 * Anime-opening title sequence. The camera pushes in on the cel-shaded
 * captain over a painted sunset sea, Haki ignites behind him (black and
 * violet energy, red lightning, shockwave), and his name lands with
 * "The Journey to the Grand Line Begins." It can be skipped at any time,
 * plays once per session and is bypassed for reduced motion.
 */
export default function Intro() {
  // Rendered on the server so the key visual is in the first HTML and loads early.
  // A head script hides the curtain before first paint when it must not play.
  const [phase, setPhase] = useState<Phase>("intro");
  const [haki, setHaki] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [controlError, setControlError] = useState("");
  const reduced = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitTlRef = useRef<gsap.core.Timeline | null>(null);
  const exitingRef = useRef(false);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === rootRef.current);
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  // Decide on mount whether the intro should play.
  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem(INTRO_STORAGE_KEY));
    } catch {
      seen = false;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || seen) {
      document.documentElement.classList.add("intro-skip");
      document.documentElement.classList.remove("voyage-lock");
      setPhase("hidden");
      markVoyageReady();
      return;
    }

    document.documentElement.classList.add("voyage-lock");
    window.scrollTo(0, 0);

    return () => {
      document.documentElement.classList.remove("voyage-lock");
    };
  }, []);

  // The compass needle answers to the wind and to the pointer. It is turned
  // directly on the SVG node, so the animated stage never re-renders.
  useEffect(() => {
    if (phase !== "intro" || reduced) return;
    const needle = needleRef.current;
    if (!needle) return;
    let pointerX = 0;
    const onMove = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const tick = (now: number) => {
      needle.style.transform = `rotate(${(-26 + pointerX * 80 + Math.sin(now / 1500) * 16).toFixed(1)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [phase, reduced]);

  // Title timeline, Haki ignition and the camera approach (CSS push-in).
  useIsomorphicLayoutEffect(() => {
    if (phase !== "intro" || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = rootRef.current;
    const all = (selector: string) => scope.querySelectorAll(selector);
    // Reveals the animated copy: until now CSS keeps it hidden so the server
    // HTML never flashes in the fallback font before the timeline starts.
    scope.classList.add("intro-live");

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    introTlRef.current = tl;

    tl.add(() => {
      setHaki(true);
      setBurstKey((key) => key + 1);
    }, 0.45)
      .fromTo(
        all(".intro-eyebrow"),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
        0.35,
      )
      .fromTo(all(".intro-title-line"), { yPercent: 116 }, { yPercent: 0, duration: 1.3, stagger: 0.15 }, 0.85)
      .fromTo(all(".intro-tagline"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9 }, 0.95)
      .fromTo(all(".intro-sub"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.1)
      .fromTo(all(".intro-cta"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.65 }, 1.25)
      .fromTo(all(".intro-corner"), { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.1 }, 2.2)
      .add(() => setHaki(false), 4.2)
      .add(() => {
        ctaRef.current?.focus({ preventScroll: true });
      });

    return () => {
      tl.kill();
      scope.classList.remove("intro-live");
    };
  }, [phase]);

  const finish = useCallback(() => {
    audioRef.current?.pause();
    document.documentElement.classList.remove("voyage-lock");
    setPhase("hidden");
    markVoyageReady();
  }, []);

  const toggleFullscreen = async () => {
    setControlError("");
    const root = rootRef.current;
    if (!root) return;
    if (!document.fullscreenEnabled) {
      setControlError("Fullscreen is not available in this browser.");
      return;
    }

    try {
      if (document.fullscreenElement === root) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch (error) {
      setControlError(
        error instanceof DOMException && error.name === "NotAllowedError"
          ? "Your browser blocked fullscreen. Please try again."
          : "Fullscreen could not be changed.",
      );
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setControlError("");

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setControlError("Intro music could not be played. Please try again.");
    }
  };

  const exit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      /* private mode: ignore */
    }
    introTlRef.current?.kill();
    setPhase("exiting");
    // One last Haki burst as the camera dives into the voyage.
    setHaki(true);
    setBurstKey((key) => key + 1);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    if (reduce || !root) {
      finish();
      return;
    }

    const tl = gsap.timeline({ onComplete: finish });
    exitTlRef.current = tl;
    tl.to(uiRef.current, { opacity: 0, y: -40, duration: 0.5, ease: "power2.in" }, 0)
      .to(stageRef.current, { scale: 1.14, duration: 1.25, ease: "power2.in" }, 0)
      .to(root, { opacity: 0, duration: 0.7, ease: "power2.inOut" }, 0.6);
  }, [finish]);

  useEffect(
    () => () => {
      introTlRef.current?.kill();
      exitTlRef.current?.kill();
    },
    [],
  );

  useEscape(phase === "intro", exit);
  // Keep Tab inside the opening credits until the curtain lifts.
  useFocusTrap(rootRef, phase !== "hidden");

  if (phase === "hidden") return null;

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      className="intro-curtain fixed inset-0 z-[200] overflow-hidden bg-[#050d1f] text-foam outline-none"
      role="dialog"
      aria-modal="true"
      aria-label="Grand Line introduction"
    >
      <audio
        ref={audioRef}
        src="/sound/brahim.mp3"
        preload="none"
        loop
        aria-hidden="true"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onError={() => setControlError("Intro music could not be loaded.")}
      />

      {/* Layered anime stage: backdrop, Haki energy, wind and the captain */}
      <div ref={stageRef} className="absolute inset-0">
        <CharacterStage variant="intro" haki={haki} burstKey={burstKey} reduced={reduced} />
      </div>

      {/* Legibility gradients: left side on desktop, lower third on mobile */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(3,9,20,0.88)_0%,rgba(3,9,20,0.58)_30%,rgba(3,9,20,0.1)_54%,rgba(3,9,20,0)_72%)] md:block" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,9,20,0)_0%,rgba(3,9,20,0)_40%,rgba(3,9,20,0.74)_62%,rgba(3,9,20,0.95)_100%)] md:hidden" />

      {/* Letterbox bars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[5vh] bg-[#03070f]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[5vh] bg-[#03070f]" />
      <div className="pointer-events-none absolute inset-x-0 top-[5vh] z-[5] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-[5vh] z-[5] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div ref={uiRef} className="relative z-10 flex h-full flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 pt-[calc(5vh+18px)] md:px-10">
          <p className="intro-eyebrow eyebrow hidden text-foam/70 sm:block">Grand Line · Log 001</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={isMusicPlaying ? "Pause intro music" : "Play intro music"}
              aria-pressed={isMusicPlaying}
              title={isMusicPlaying ? "Pause intro music" : "Play intro music"}
              className="intro-eyebrow flex h-9 w-9 items-center justify-center rounded-full border border-foam/30 text-foam/80 transition-colors hover:border-gold hover:text-gold"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
                {isMusicPlaying ? (
                  <path d="M16 9a5 5 0 0 1 0 6m2.5-8.5a9 9 0 0 1 0 11" />
                ) : (
                  <path d="m17 9 5 6m0-6-5 6" />
                )}
              </svg>
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              aria-pressed={isFullscreen}
              title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="intro-eyebrow flex h-9 w-9 items-center justify-center rounded-full border border-foam/30 text-foam/80 transition-colors hover:border-gold hover:text-gold"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9V3h6m12 6V3h-6M3 15v6h6m12-6v6h-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={exit}
              className="intro-eyebrow rounded-full border border-foam/30 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-foam/80 transition-colors hover:border-gold hover:text-gold"
            >
              Skip intro
            </button>
          </div>
        </div>
        {controlError && (
          <p
            role="alert"
            className="absolute right-5 top-[calc(5vh+4.5rem)] z-20 max-w-[calc(100vw-2.5rem)] rounded-lg bg-red-950/90 px-3 py-2 text-xs text-red-100 md:right-10"
          >
            {controlError}
          </p>
        )}

        {/* Title block */}
        <div className="shell flex flex-1 items-end pb-[calc(5vh+22px)] md:items-center md:pb-[5vh]">
          <div className="w-full text-center md:max-w-[60%] md:text-left lg:max-w-[58%]">
            <p className="intro-eyebrow eyebrow flex items-center justify-center gap-2 text-gold md:justify-start">
              <span className="hidden h-px w-8 bg-gold/70 md:block" />
              The Grand Line portfolio of
            </p>

            <h1 className="mt-3 md:mt-4">
              <span className="-mb-[0.04em] block overflow-hidden pb-[0.07em]">
                <span className="intro-title-line block font-display text-[16.5vw] uppercase leading-[0.8] tracking-[0.01em] text-foam [text-shadow:0_10px_40px_rgba(0,0,0,0.55)] sm:text-[12vw] md:text-[9vw] lg:text-[8.6vw] xl:text-[8.8vw]">
                  Brahim
                </span>
              </span>
              <span className="-mb-[0.04em] block overflow-hidden pb-[0.07em]">
                <span className="intro-title-line block font-display text-[16.5vw] uppercase leading-[0.8] tracking-[0.01em] text-gold [text-shadow:0_10px_40px_rgba(0,0,0,0.55)] sm:text-[12vw] md:text-[9vw] lg:text-[8.6vw] xl:text-[8.8vw]">
                  El Habchi
                </span>
              </span>
            </h1>

            <p className="intro-tagline mt-4 min-h-[3.25rem] font-pirate text-[1.3rem] uppercase leading-tight tracking-[0.06em] text-foam [text-shadow:0_6px_24px_rgba(0,0,0,0.7)] sm:text-2xl md:mt-5 md:min-h-[4rem] md:text-[1.9rem] lg:min-h-[5.5rem] lg:text-[2.2rem] xl:min-h-0">
              The Journey to the <span className="text-gold">Grand Line</span> Begins.
            </p>

            <div className="intro-sub mt-4 flex flex-col items-center gap-1.5 md:mt-5 md:flex-row md:flex-wrap md:items-center md:gap-x-3">
              <span className="font-display text-sm uppercase tracking-[0.2em] text-foam md:text-lg">
                {captain.role}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-gold md:block" />
              <span className="font-marine text-[10px] font-bold uppercase tracking-[0.26em] text-gold md:text-xs">
                {captain.specialty}
              </span>
            </div>

            <div className="intro-cta mt-6 flex flex-wrap items-center justify-center gap-3 md:mt-8 md:justify-start">
              <button
                ref={ctaRef}
                type="button"
                onClick={exit}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gold px-7 py-3.5 font-display text-lg uppercase tracking-[0.14em] text-ink shadow-[0_18px_50px_rgba(242,182,50,0.35)] transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-foam md:px-9 md:text-xl"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-foam/45 transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Set Sail</span>
                <ArrowUpRight className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Compass and wind note (desktop) */}
        <div className="intro-corner pointer-events-none absolute bottom-[calc(5vh+16px)] right-5 z-10 hidden md:block md:right-10">
          <CompassDial
            angle={-26}
            needleRef={needleRef}
            size={96}
            className="drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]"
          />
        </div>
        <p className="intro-corner eyebrow pointer-events-none absolute bottom-[calc(5vh+28px)] right-[8.5rem] z-10 hidden text-right text-[9px] leading-relaxed text-foam/60 lg:block">
          Wind: steady east
          <br />
          Press Esc to skip
        </p>
      </div>
    </div>
  );
}
