"use client";

import { useMemo } from "react";
import { cn, seededRandom } from "@/lib/utils";

const WAVE =
  "M0 110 C 180 58 360 162 540 110 S 900 58 1080 110 S 1350 150 1440 110 L1440 320 L0 320 Z";

/** A distant sailing ship painted in a single ink colour. */
export function ShipSilhouette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 150" className={className} aria-hidden="true">
      <g fill="currentColor">
        {/* Hull */}
        <path d="M14 112c30 10 70 15 112 15 38 0 74-6 106-18l-12 18c-28 9-60 13-94 13-36 0-68-5-96-14z" />
        {/* Stern and bow posts */}
        <path d="M22 104h12v12H22zM226 92l10 4-4 14-8-4z" />
        {/* Masts */}
        <rect x="118" y="16" width="4" height="98" />
        <rect x="166" y="46" width="3" height="68" />
        <rect x="78" y="54" width="3" height="60" />
        {/* Sails */}
        <path d="M124 24c26 10 40 26 46 50h-46z" />
        <path d="M114 34c-20 8-34 20-42 40h42z" />
        <path d="M170 54c14 6 22 16 26 30h-26z" />
        <path d="M80 62c-12 5-20 12-24 22h24z" />
        {/* Pennant */}
        <path d="M122 16l-18 5 18 6z" />
      </g>
    </svg>
  );
}

type OceanBackdropProps = {
  ship?: boolean;
  className?: string;
};

/**
 * Lightweight CSS and SVG ocean at dawn. It paints the closing sky of the
 * contact section, so it stays cheap on every device.
 */
export default function OceanBackdrop({ ship = true, className }: OceanBackdropProps) {
  const stars = useMemo(() => {
    const random = seededRandom(29);
    return Array.from({ length: 44 }, () => ({
      left: random() * 100,
      top: random() * 38,
      size: 1 + random() * 1.8,
      delay: random() * 4,
      opacity: 0.3 + random() * 0.6,
    }));
  }, []);

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {/* Sky */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#03101f_0%,#071b31_26%,#1c3350_44%,#7a4a5c_54%,#e89a5c_59.5%,#0c2c44_60%,#061a2b_100%)]" />

      {/* Stars */}
      {stars.map((star, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-foam animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Low sun and its glow */}
      <div className="absolute left-1/2 top-[57%] h-[44vw] w-[44vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,222,152,0.95)_0%,rgba(255,172,96,0.5)_28%,rgba(255,150,80,0)_68%)]" />
      <div className="absolute left-1/2 top-[59%] h-[70vh] w-[10vw] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,205,130,0.45),rgba(255,180,110,0)_70%)] blur-2xl opacity-60" />

      {/* Distant ship on the horizon */}
      {ship && <ShipSilhouette className="absolute right-[8%] top-[53%] w-28 text-[#061524] opacity-90 md:w-40" />}

      {/* Sea and animated wave layers */}
      <div className="absolute inset-x-0 bottom-0 top-[57%] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#e39457_0%,#7a4a5a_7%,#123349_24%,#071c2e_100%)]" />

        <div className="absolute bottom-0 left-0 h-[94%] w-[200%] animate-wave-pan opacity-45" style={{ animationDuration: "34s" }}>
          <svg viewBox="0 0 2880 320" preserveAspectRatio="none" className="h-full w-full">
            <path d={WAVE} fill="#3a738f" />
            <path d={WAVE} fill="#3a738f" transform="translate(1440 0)" />
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 h-[82%] w-[200%] animate-wave-pan opacity-70" style={{ animationDuration: "24s", animationDirection: "reverse" }}>
          <svg viewBox="0 0 2880 320" preserveAspectRatio="none" className="h-full w-full">
            <path d={WAVE} fill="#184763" />
            <path d={WAVE} fill="#184763" transform="translate(1440 0)" />
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 h-[66%] w-[200%] animate-wave-pan" style={{ animationDuration: "17s" }}>
          <svg viewBox="0 0 2880 320" preserveAspectRatio="none" className="h-full w-full">
            <path d={WAVE} fill="#0a2438" />
            <path d={WAVE} fill="#0a2438" transform="translate(1440 0)" />
          </svg>
        </div>

        <div className="absolute -bottom-2 left-0 h-[48%] w-[200%] animate-wave-pan opacity-95" style={{ animationDuration: "12s", animationDirection: "reverse" }}>
          <svg viewBox="0 0 2880 320" preserveAspectRatio="none" className="h-full w-full">
            <path d={WAVE} fill="#051624" />
            <path d={WAVE} fill="#051624" transform="translate(1440 0)" />
          </svg>
        </div>
      </div>

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,24,0.25)_0%,rgba(4,13,24,0)_32%,rgba(4,13,24,0.42)_100%)]" />
    </div>
  );
}
