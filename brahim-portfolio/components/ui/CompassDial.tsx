"use client";

import { useId, type RefObject } from "react";

type CompassDialProps = {
  /** Needle rotation in degrees. 0 points up (north), clockwise is positive. */
  angle: number;
  size?: number;
  className?: string;
  /** Optional ref to drive the needle imperatively (used by the Eternal Pose). */
  needleRef?: RefObject<SVGGElement | null>;
};

const TICKS = Array.from({ length: 32 }, (_, index) => index * 11.25);

/** Round to two decimals so server and client render identical SVG attributes. */
const round = (value: number) => Math.round(value * 100) / 100;

/** Brass compass dial with a red north needle. */
export default function CompassDial({ angle, size = 168, className, needleRef }: CompassDialProps) {
  const id = useId().replace(/:/g, "");
  const brass = `brass-${id}`;
  const dial = `dial-${id}`;

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <radialGradient id={brass} cx="34%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#ffe9ad" />
          <stop offset="45%" stopColor="#d9a441" />
          <stop offset="100%" stopColor="#6b4417" />
        </radialGradient>
        <radialGradient id={dial} cx="50%" cy="38%" r="75%">
          <stop offset="0%" stopColor="#fcf3da" />
          <stop offset="100%" stopColor="#d9c08e" />
        </radialGradient>
      </defs>

      {/* Brass case */}
      <circle cx="100" cy="100" r="96" fill={`url(#${brass})`} stroke="#2a1a0d" strokeWidth="3" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="#2a1a0d" strokeOpacity="0.35" strokeWidth="1" />
      {/* Dial face */}
      <circle cx="100" cy="100" r="80" fill={`url(#${dial})`} stroke="#2a1a0d" strokeWidth="2.4" />

      {/* Tick marks */}
      {TICKS.map((deg, index) => {
        const major = index % 4 === 0;
        const rad = (deg * Math.PI) / 180;
        const outer = 78;
        const inner = major ? 66 : 72;
        return (
          <line
            key={deg}
            x1={round(100 + Math.sin(rad) * inner)}
            y1={round(100 - Math.cos(rad) * inner)}
            x2={round(100 + Math.sin(rad) * outer)}
            y2={round(100 - Math.cos(rad) * outer)}
            stroke="#2a1a0d"
            strokeWidth={major ? 2 : 0.9}
            strokeOpacity={major ? 0.85 : 0.5}
          />
        );
      })}

      {/* Static compass rose */}
      <rect x="78" y="78" width="44" height="44" transform="rotate(45 100 100)" fill="none" stroke="#b08a3c" strokeWidth="1.3" />
      <rect x="84" y="84" width="32" height="32" fill="none" stroke="#b08a3c" strokeWidth="1" />

      {/* Cardinal points */}
      <text x="100" y="46" textAnchor="middle" fontSize="14" fontWeight="700" fill="#c62a35" fontFamily="var(--font-marine), Georgia, serif">N</text>
      <text x="100" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2a1a0d" fontFamily="var(--font-marine), Georgia, serif">S</text>
      <text x="158" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2a1a0d" fontFamily="var(--font-marine), Georgia, serif">E</text>
      <text x="42" y="105" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2a1a0d" fontFamily="var(--font-marine), Georgia, serif">W</text>

      {/* Needle */}
      <g
        ref={needleRef}
        style={{ transformOrigin: "100px 100px", transform: `rotate(${angle}deg)`, transition: "transform 0.18s linear" }}
      >
        <polygon points="100,20 108,100 100,94 92,100" fill="#d7263d" stroke="#2a1a0d" strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="100,180 108,100 100,106 92,100" fill="#2a1a0d" stroke="#2a1a0d" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="100" cy="100" r="8.5" fill={`url(#${brass})`} stroke="#2a1a0d" strokeWidth="2" />
        <circle cx="100" cy="100" r="2.8" fill="#2a1a0d" />
      </g>

      {/* Glass highlight */}
      <path d="M34 84c10-26 34-44 62-47" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
