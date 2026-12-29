"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn, seededRandom } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type BlendPreset = {
  /** Edge of the section that holds the band. */
  edge: "top" | "bottom";
  /** Gradient utility from globals.css. Bottom bands end on the seam colour; top bands start on it. */
  gradient: string;
  /** Band height (CSS length). Callers can override it. */
  height: string;
  /** Soft light glow: RGB triplet, vertical anchor inside the band (0 = top, 1 = bottom). */
  glow: { rgb: string; at: number; size?: string };
  /** Colour (RGB triplet) of the drifting motes. */
  mote: string;
  /** Number of motes (default 5). */
  motes?: number;
  /** Seed so server and client draw the same mote layout. */
  seed: number;
};

/**
 * Shared transition layers. Every boundary between two sections is a pair of
 * bands with the same seam colour: the upper section fades into it, the lower
 * section fades out of it. A ScrollTrigger moves and brightens the glow as the
 * seam crosses the viewport. With reduced motion the band stays static.
 */
const PRESETS = {
  "about-top": {
    edge: "top",
    gradient: "blend-ocean-top",
    height: "clamp(5rem, 11vh, 8rem)",
    glow: { rgb: "242 182 50", at: 0.3 },
    mote: "242 196 110",
    seed: 11,
  },
  "about-bottom": {
    edge: "bottom",
    gradient: "blend-deep-bottom",
    height: "clamp(8rem, 18vh, 12rem)",
    glow: { rgb: "56 150 210", at: 0.72 },
    mote: "150 205 235",
    seed: 12,
  },
  "powers-top": {
    edge: "top",
    gradient: "blend-deep-top",
    height: "clamp(8rem, 18vh, 12rem)",
    glow: { rgb: "56 150 210", at: 0.28 },
    mote: "150 205 235",
    seed: 13,
  },
  "powers-bottom": {
    edge: "bottom",
    gradient: "blend-abyss-bottom",
    height: "clamp(7rem, 15vh, 10rem)",
    glow: { rgb: "80 150 200", at: 0.7 },
    mote: "242 182 50",
    seed: 14,
  },
  "islands-top": {
    edge: "top",
    gradient: "blend-abyss-top",
    height: "clamp(7rem, 15vh, 10rem)",
    glow: { rgb: "242 182 50", at: 0.26 },
    mote: "242 182 50",
    seed: 15,
  },
  "islands-bottom": {
    edge: "bottom",
    gradient: "blend-sunset-bottom",
    height: "clamp(15rem, 34vh, 24rem)",
    glow: { rgb: "255 196 120", at: 0.8, size: "min(1200px, 124%)" },
    mote: "255 214 150",
    motes: 7,
    seed: 16,
  },
  "journey-top": {
    edge: "top",
    gradient: "blend-parchment-top",
    height: "clamp(5rem, 11vh, 8rem)",
    glow: { rgb: "255 240 205", at: 0.3 },
    mote: "255 236 190",
    seed: 17,
  },
  "journey-bottom": {
    edge: "bottom",
    gradient: "blend-dusk-bottom",
    height: "clamp(4rem, 9vh, 6rem)",
    glow: { rgb: "255 150 110", at: 0.7 },
    mote: "255 180 120",
    seed: 18,
  },
  "haki-top": {
    edge: "top",
    gradient: "blend-dusk-top",
    height: "clamp(8rem, 18vh, 12rem)",
    glow: { rgb: "225 29 46", at: 0.3 },
    mote: "255 90 110",
    seed: 19,
  },
  "haki-bottom": {
    edge: "bottom",
    gradient: "blend-night-bottom",
    height: "clamp(8rem, 16vh, 11rem)",
    glow: { rgb: "150 90 220", at: 0.72 },
    mote: "196 120 255",
    seed: 20,
  },
  "contact-top": {
    edge: "top",
    gradient: "blend-abyss-top",
    height: "clamp(7rem, 14vh, 10rem)",
    glow: { rgb: "110 165 210", at: 0.24 },
    mote: "255 214 150",
    seed: 21,
  },
} satisfies Record<string, BlendPreset>;

export type BlendPresetName = keyof typeof PRESETS;

type SectionBlendProps = {
  preset: BlendPresetName;
  /** Optional height override (CSS length), e.g. a shorter band when the island map is a grid. */
  height?: string;
  className?: string;
};

export default function SectionBlend({ preset, height, className }: SectionBlendProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const config: BlendPreset = PRESETS[preset];

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: band,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          // The glow drifts across the seam as it travels through the viewport and
          // brightens while the seam sits near the centre of the screen.
          const progress = self.progress;
          band.style.setProperty("--blend-shift", (progress * 2 - 1).toFixed(3));
          band.style.setProperty("--blend-alpha", (0.35 + Math.sin(Math.PI * progress) * 0.45).toFixed(3));
        },
      });
    }, band);

    return () => ctx.revert();
  }, []);

  const random = seededRandom(config.seed);
  const motes = Array.from({ length: config.motes ?? 5 }, () => ({
    x: 4 + random() * 92,
    y: 10 + random() * 76,
    size: 2 + random() * 2.4,
    duration: 9 + random() * 8,
    delay: -random() * 16,
    drift: -18 + random() * 36,
    opacity: 0.35 + random() * 0.4,
  }));

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className={cn(
        "blend-band",
        config.edge === "top" ? "blend-band-top" : "blend-band-bottom",
        config.gradient,
        className,
      )}
      style={
        {
          "--blend-h": height ?? config.height,
          "--mote-rgb": config.mote,
          "--orb-rgb": config.glow.rgb,
          "--orb-at": `${config.glow.at * 100}%`,
          "--orb-w": config.glow.size,
        } as CSSProperties
      }
    >
      <span className="blend-orb" />
      {motes.map((mote, index) => (
        <span
          key={index}
          className="blend-mote"
          style={
            {
              "--x": `${mote.x.toFixed(2)}%`,
              "--y": `${mote.y.toFixed(2)}%`,
              "--s": `${mote.size.toFixed(2)}px`,
              "--d": `${mote.duration.toFixed(2)}s`,
              "--dl": `${mote.delay.toFixed(2)}s`,
              "--dx": `${mote.drift.toFixed(1)}px`,
              "--mo": mote.opacity.toFixed(2),
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
