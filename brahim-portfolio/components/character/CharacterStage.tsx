"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { cn, seededRandom } from "@/lib/utils";
import HakiAura from "./HakiAura";

const CHARACTER_SRC = "/anime/brahim-anime.webp";
const BACKDROP_SRC = "/anime/ocean-dusk.webp";

const STAGE_WIND = [
  { top: "24%", width: "26vw", duration: 6.4, delay: 0, opacity: 0.5 },
  { top: "38%", width: "18vw", duration: 7.8, delay: 1.9, opacity: 0.3 },
  { top: "56%", width: "30vw", duration: 8.8, delay: 0.8, opacity: 0.34 },
  { top: "68%", width: "20vw", duration: 7.1, delay: 3.2, opacity: 0.3 },
];

const RIPPLE_DELAYS = ["0s", "0.95s", "1.9s"];

type CharacterStageProps = {
  /** Intro = centered on mobile / right on desktop with a slow push-in. Hero = living backdrop. */
  variant: "intro" | "hero";
  /** Enables the full Haki state: aura, lightning, darkened sky, purple rim light. */
  haki?: boolean;
  /** Increment to replay the shockwave burst. */
  burstKey?: number;
  reduced?: boolean;
};

/**
 * Layered anime key visual: painted ocean dusk backdrop, sun rays, drifting
 * motes, Haki energy canvas, wind streaks and the cel-shaded character from
 * the real photo, animated with breathing, sway, wind and pointer parallax.
 * All Haki layers sit BEHIND the character so the face is never covered.
 */
export default function CharacterStage({
  variant,
  haki = false,
  burstKey = 0,
  reduced = false,
}: CharacterStageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<HTMLDivElement>(null);

  const motes = useMemo(() => {
    const random = seededRandom(311);
    return Array.from({ length: 16 }, () => ({
      left: 5 + random() * 90,
      top: 32 + random() * 60,
      size: 2 + random() * 4,
      duration: 8 + random() * 9,
      delay: random() * 10,
      drift: (random() - 0.5) * 90,
      opacity: 0.35 + random() * 0.5,
    }));
  }, []);

  // Pointer parallax: the backdrop travels further than the character, so the
  // two planes read as depth while the camera pushes in.
  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    const bg = bgRef.current;
    const ch = charRef.current;
    if (!root || !bg || !ch) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let cx = 0;
    let cy = 0;

    // The loop runs only while the planes are still easing toward the pointer.
    const tick = () => {
      cx += (targetX - cx) * 0.045;
      cy += (targetY - cy) * 0.045;
      const settled = Math.abs(targetX - cx) < 0.001 && Math.abs(targetY - cy) < 0.001;
      if (settled) {
        cx = targetX;
        cy = targetY;
      }
      bg.style.transform = `translate3d(${(cx * -16).toFixed(2)}px, ${(cy * -9).toFixed(2)}px, 0)`;
      ch.style.transform = `translate3d(${(cx * 9).toFixed(2)}px, ${(cy * 5).toFixed(2)}px, 0)`;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = root.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const isIntro = variant === "intro";

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative h-full w-full overflow-hidden bg-[#050d1f]",
        // Reduced motion shows no Haki effects at all (no veil, glow or rings).
        haki && !reduced && "haki-on",
      )}
    >
      {/* Camera: slow push-in for the opening, gentle drift for the hero */}
      <div className={cn("absolute inset-0", isIntro ? "camera-push" : "camera-drift")}>
        {/* Painted ocean dusk backdrop (parallax plane, furthest away) */}
        <div ref={bgRef} className="absolute -inset-[3%] will-change-transform">
          <Image
            src={BACKDROP_SRC}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            draggable={false}
            className="ken-burns stage-bg-media object-cover object-center"
          />
        </div>

        {/* Sun rays and drifting golden motes */}
        <div aria-hidden="true" className="light-rays" />
        {!reduced &&
          motes.map((mote, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="mote"
              style={
                {
                  left: `${mote.left}%`,
                  top: `${mote.top}%`,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  background:
                    "radial-gradient(circle, rgba(255,226,170,0.95), rgba(255,190,110,0) 70%)",
                  "--md": `${mote.duration}s`,
                  "--mdl": `${mote.delay}s`,
                  "--mx": `${mote.drift}px`,
                  "--mo": mote.opacity,
                } as CSSProperties
              }
            />
          ))}

        {/* Haki: sky darkening, violet bloom and distortion ripples (behind character) */}
        <div aria-hidden="true" className="haki-veil" />
        <div aria-hidden="true" className="haki-aura-glow" />
        {!reduced &&
          RIPPLE_DELAYS.map((delay) => (
            <span
              key={delay}
              aria-hidden="true"
              className="haki-ripple-ring"
              style={{ animationDelay: delay }}
            />
          ))}
        {!reduced && burstKey > 0 && (
          <>
            <span
              key={`${burstKey}-purple-a`}
              aria-hidden="true"
              className="haki-shock-ring is-purple"
            />
            <span
              key={`${burstKey}-red`}
              aria-hidden="true"
              className="haki-shock-ring is-red"
            />
            <span
              key={`${burstKey}-purple-b`}
              aria-hidden="true"
              className="haki-shock-ring is-purple"
              style={{ animationDelay: "0.16s" }}
            />
          </>
        )}

        {/* Living Haki energy: violet aura, black smoke, red lightning, shockwave */}
        <HakiAura
          active={haki}
          anchorRef={charRef}
          stageRef={rootRef}
          reduced={reduced}
        />

        {/* Ocean wind streaks */}
        {!reduced &&
          STAGE_WIND.map((streak, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="animate-wind-streak absolute left-0 h-px rounded-full bg-gradient-to-r from-transparent via-foam/70 to-transparent"
              style={{
                top: streak.top,
                width: streak.width,
                opacity: streak.opacity,
                animationDuration: `${streak.duration}s`,
                animationDelay: `${streak.delay}s`,
              }}
            />
          ))}

        {/* Character plane */}
        <div
          aria-hidden={isIntro ? undefined : true}
          className={cn(
            "absolute",
            isIntro
              ? "left-0 right-0 top-[14%] flex h-[48%] justify-center md:bottom-0 md:left-auto md:right-[3%] md:top-auto md:h-[92%]"
              : "right-[-9%] top-[70px] flex h-[42svh] min-h-[250px] justify-end md:bottom-0 md:right-[2%] md:top-auto md:h-[93%] md:min-h-0",
          )}
        >
          <div ref={charRef} className="relative h-full will-change-transform">
            <div className="char-sway h-full">
              <div className="char-breathe h-full">
                <div className="char-wind h-full">
                  <div className="char-glow">
                    <Image
                      src={CHARACTER_SRC}
                      alt={
                        isIntro
                          ? "Anime illustration of Brahim El Habchi as an original pirate captain: dark curly hair, light beard, black turtleneck and navy coat with gold buttons, standing before a sunset sea"
                          : ""
                      }
                      width={880}
                      height={1166}
                      priority
                      sizes="(min-width: 768px) 56vw, 100vw"
                      draggable={false}
                      className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_86%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_86%,transparent_100%)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sea mist rolling in at the base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#03070f]/85 via-[#03070f]/30 to-transparent"
        />
      </div>

      {/* Cinematic vignette (outside the camera so it never scales) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_45%,rgba(3,7,15,0)_52%,rgba(3,7,15,0.62)_100%)]"
      />
    </div>
  );
}
