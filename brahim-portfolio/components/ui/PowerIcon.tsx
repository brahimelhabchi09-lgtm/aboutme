"use client";

import { useId, type ReactNode } from "react";
import type { PowerIconKey } from "@/lib/data";

type PowerIconProps = {
  icon: PowerIconKey;
  color: string;
  className?: string;
  animated?: boolean;
};

function Emblem({ icon, color }: { icon: PowerIconKey; color: string }) {
  const stroke = {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: 3.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const emblems: Record<PowerIconKey, ReactNode> = {
    python: (
      <g {...stroke}>
        <path d="M46 55l9 9-9 9" />
        <path d="M61 74h15" />
      </g>
    ),
    laravel: (
      <g>
        <path {...stroke} d="M47 51v25h24" />
        <path
          d="M65 48l2.6 6.4L74 57l-6.4 2.6L65 66l-2.6-6.4L56 57l6.4-2.6z"
          fill="#ffffff"
        />
      </g>
    ),
    vue: (
      <g {...stroke}>
        <path d="M38 51h10l12 21 12-21h10L60 86z" />
        <path d="M51 51h5l4 7 4-7h5L60 68z" />
      </g>
    ),
    react: (
      <g>
        <ellipse {...stroke} cx="60" cy="64" rx="21" ry="8.5" />
        <ellipse {...stroke} cx="60" cy="64" rx="21" ry="8.5" transform="rotate(60 60 64)" />
        <ellipse {...stroke} cx="60" cy="64" rx="21" ry="8.5" transform="rotate(120 60 64)" />
        <circle cx="60" cy="64" r="4.6" fill="#ffffff" />
      </g>
    ),
    pytorch: (
      <g>
        <path
          d="M61 45c7 9 15 14 15 24a16 16 0 1 1-32 0c0-6 3-9 6-13 2 5 5 6 6 2 1-6 2-10 5-13z"
          fill="#ffffff"
        />
        <path
          d="M60 64c3.4 4.2 6.4 6.6 6.4 10.6a6.4 6.4 0 1 1-12.8 0c0-4 3-6.4 6.4-10.6z"
          fill={color}
        />
      </g>
    ),
    tensorflow: (
      <g>
        <path {...stroke} d="M60 51v12M60 63L49 70M60 63l11 7M49 70v9M71 70v9" />
        <circle cx="60" cy="47" r="4.4" fill="#ffffff" />
        <circle cx="60" cy="63" r="4" fill="#ffffff" />
        <circle cx="49" cy="82" r="4.8" fill="#ffffff" />
        <circle cx="71" cy="82" r="4.8" fill="#ffffff" />
      </g>
    ),
    docker: (
      <g>
        <g fill="#ffffff">
          <rect x="44" y="61" width="8" height="7" rx="1.2" />
          <rect x="53" y="61" width="8" height="7" rx="1.2" />
          <rect x="62" y="61" width="8" height="7" rx="1.2" />
          <rect x="71" y="61" width="8" height="7" rx="1.2" />
          <rect x="53" y="53" width="8" height="7" rx="1.2" />
          <rect x="62" y="53" width="8" height="7" rx="1.2" />
          <rect x="62" y="45" width="8" height="7" rx="1.2" />
        </g>
        <path
          d="M39 72h46c-1 8-7 13-16 13H54c-7 0-12-4-15-13z"
          fill="#ffffff"
        />
        <path {...stroke} d="M84 70c3-4 7-4 9-2" />
      </g>
    ),
    ml: (
      <g>
        <circle {...stroke} cx="60" cy="66" r="17" />
        <path d="M48 66c7-9 17-9 24 0-7 9-17 9-24 0z" fill="#ffffff" />
        <circle cx="60" cy="66" r="4.3" fill={color} />
        <path d="M79 42l1.7 4.6 4.6 1.7-4.6 1.7L79 54.6l-1.7-4.6L72.7 48.3l4.6-1.7z" fill="#ffffff" />
        <path d="M41 44l1.2 3.3 3.3 1.2-3.3 1.2L41 53l-1.2-3.3L36.5 48.5l3.3-1.2z" fill="#ffffff" />
      </g>
    ),
  };

  return <>{emblems[icon]}</>;
}

/**
 * Original Devil Fruit ability icon. Every fruit shares the same base body
 * (fruit, swirls, stem and leaf) and carries its own emblem and colour.
 */
export default function PowerIcon({ icon, color, className, animated = true }: PowerIconProps) {
  const id = useId().replace(/:/g, "");
  const body = `fruit-body-${id}`;
  const halo = `fruit-halo-${id}`;

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={body} cx="34%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="34%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#050d18" />
        </radialGradient>
        <radialGradient id={halo} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.6" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Energy halo */}
      <circle cx="60" cy="62" r="58" fill={`url(#${halo})`} />

      {/* Orbiting dashed ring */}
      <g
        className={animated ? "animate-spin-slow" : undefined}
        style={{ transformOrigin: "60px 62px" }}
      >
        <circle
          cx="60"
          cy="62"
          r="47"
          fill="none"
          stroke={color}
          strokeOpacity="0.6"
          strokeWidth="1.4"
          strokeDasharray="5 7"
        />
      </g>

      {/* Fruit body */}
      <circle cx="60" cy="64" r="36" fill={`url(#${body})`} stroke={color} strokeWidth="2.4" />

      {/* Devil fruit swirls */}
      <g fill="none" stroke="#040b14" strokeOpacity="0.5" strokeWidth="2.2" strokeLinecap="round">
        <path d="M30 58c6-11 22-12 30-3s7 21-4 25" />
        <path d="M88 58c2 12-6 24-22 28" />
        <path d="M36 84c5 4 10 6 16 7" />
        <path d="M84 46c-4-4-9-6-14-7" />
      </g>

      {/* Stem and leaf */}
      <path d="M61 28c0-8 4-12 10-15" fill="none" stroke="#5a3b1f" strokeWidth="4" strokeLinecap="round" />
      <path d="M69 17c8-5 16-4 21 0-6 6-15 7-21 0Z" fill={color} stroke="#04101c" strokeWidth="1.6" />

      {/* Emblem */}
      <g className={animated ? "power-glyph" : undefined} style={{ transformOrigin: "60px 64px" }}>
        <Emblem icon={icon} color={color} />
      </g>
    </svg>
  );
}
