"use client";

import type { CSSProperties, PointerEvent } from "react";
import Image from "next/image";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";

/**
 * Where each island hangs on the chart (percent of the section). The cards are
 * placed on two staggered rows so the sea and the charted route stay visible.
 */
const SPOTS = [
  { left: "4%", top: "32%", tilt: "-2.4deg", duration: "8.4s", delay: "0s" },
  { left: "26%", top: "55%", tilt: "1.8deg", duration: "9.6s", delay: "-2.6s" },
  { left: "50%", top: "27%", tilt: "2.2deg", duration: "8.9s", delay: "-4.8s" },
  { left: "72.5%", top: "51%", tilt: "-1.8deg", duration: "9.2s", delay: "-1.4s" },
];

/** Dotted gold route that links the four island medallions. Coordinates follow SPOTS. */
const ROUTE = "M145 244 C 220 330 280 322 365 378 S 520 296 605 216 S 765 328 830 356";

type ExplorerProps = {
  /** Map view from 1024px up. Grid view on phones, tablets and with reduced motion. */
  map: boolean;
  mobile: boolean;
  selected: number | null;
  onSelect: (index: number) => void;
};

/** Static island grid: phones, tablets, reduced motion and the first server render. */
function IslandGrid({ mobile, selected, onSelect }: Omit<ExplorerProps, "map">) {
  return (
    <div
      className="absolute inset-0 overflow-y-auto"
      data-lenis-prevent={mobile ? "" : undefined}
    >
      <div className="shell grid grid-cols-2 content-start gap-3 pb-28 pt-48 md:gap-4 md:pb-32 md:pt-[276px] lg:grid-cols-4 lg:gap-4 lg:pt-60">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            data-island-card={index}
            onClick={() => onSelect(index)}
            aria-pressed={selected === index}
            className={cn(
              "group relative overflow-hidden rounded-2xl border text-left transition-colors duration-300",
              selected === index ? "border-gold" : "border-foam/15 hover:border-gold",
            )}
          >
            <span className="relative block aspect-[4/3] w-full overflow-hidden">
              <Image
                src={project.art}
                alt={`Anime illustration of ${project.island}`}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#04101d] via-[#04101d]/15 to-transparent" />
              <span className="absolute left-3 top-2.5 font-display text-2xl text-gold">{project.n}</span>
            </span>
            <span className="block bg-[#06141f] px-3 py-3">
              <span className="block font-marine text-[9px] font-bold uppercase tracking-[0.22em] text-gold">
                {project.island}
              </span>
              <span className="mt-1 block font-display text-base uppercase leading-tight text-foam md:text-xl">
                {project.title}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Writes the pointer position (-1 to 1) as CSS variables for the parallax layers. */
function setParallax(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch") return;
  const stage = event.currentTarget;
  const rect = stage.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  stage.style.setProperty("--px", (((event.clientX - rect.left) / rect.width - 0.5) * 2).toFixed(3));
  stage.style.setProperty("--py", (((event.clientY - rect.top) / rect.height - 0.5) * 2).toFixed(3));
}

function resetParallax(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.setProperty("--px", "0");
  event.currentTarget.style.setProperty("--py", "0");
}

/**
 * Grand Line sea chart: the painted anime sea behind four framed island
 * paintings, joined by a dotted route. Pointer parallax moves the sea, the
 * route and the islands at three different speeds.
 */
export default function IslandExplorer({ map, mobile, selected, onSelect }: ExplorerProps) {
  if (!map) return <IslandGrid mobile={mobile} selected={selected} onSelect={onSelect} />;

  return (
    <div
      onPointerMove={setParallax}
      onPointerLeave={resetParallax}
      className="isles-stage absolute inset-0 overflow-hidden"
    >
      {/* Painted anime sea (slow drift, farthest parallax plane) */}
      <div className="isles-sea absolute -inset-[4%]" aria-hidden="true">
        <Image
          src="/islands/grand-line-sea.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          draggable={false}
          className="isles-sea-drift object-cover object-[center_62%]"
        />
      </div>

      {/* Navy wash, legibility gradients and a vignette so the bright sea sits in the night page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#04101d]/25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(125%_95%_at_50%_45%,rgba(4,16,29,0)_36%,rgba(4,16,29,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#04101d] via-[#04101d]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#04101d] via-[#04101d]/75 to-transparent"
      />

      {/* Charted route between the islands (middle parallax plane) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 560"
        preserveAspectRatio="none"
        className="isles-route-layer pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d={ROUTE}
          fill="none"
          stroke="#f2b84b"
          strokeOpacity="0.6"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 14"
          vectorEffect="non-scaling-stroke"
          className="isles-route"
        />
      </svg>

      {/* Island medallions (closest parallax plane) */}
      <div className={cn("isles-cards absolute inset-0", selected !== null && "opacity-25 saturate-50")}>
        {projects.map((project, index) => {
          const spot = SPOTS[index];
          const active = selected === index;
          return (
            <button
              key={project.slug}
              type="button"
              data-island-card={index}
              onClick={() => onSelect(index)}
              aria-pressed={active}
              className="group absolute block w-[clamp(180px,21vw,310px)] text-left focus-visible:outline-none"
              style={
                {
                  left: spot.left,
                  top: spot.top,
                  "--tilt": spot.tilt,
                  "--bob": spot.duration,
                  "--bob-delay": spot.delay,
                } as CSSProperties
              }
            >
              <span className="isle-bob block will-change-transform">
                <span
                  className={cn(
                    "relative block overflow-hidden rounded-[1.3rem] border-[3px] bg-[#04101d] ring-1 ring-ink/80 transition-[transform,border-color,box-shadow] duration-500 ease-out group-hover:-translate-y-2",
                    active
                      ? "border-gold shadow-[0_0_0_2px_rgba(242,184,75,0.45),0_26px_55px_rgba(0,0,0,0.6)]"
                      : "border-gold/70 shadow-[0_22px_45px_rgba(0,0,0,0.55)] group-hover:border-gold group-hover:shadow-[0_28px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(242,184,75,0.25)]",
                    // The button outline is hidden, so keyboard focus is drawn as a thick gold ring on the medallion itself.
                    "group-focus-visible:border-gold group-focus-visible:ring-[3px] group-focus-visible:ring-gold group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#04101d]",
                  )}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.art}
                      alt={`Anime illustration of ${project.island}`}
                      fill
                      loading="eager"
                      sizes="24vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,29,0.04)_30%,rgba(4,16,29,0.94)_100%)]"
                    />
                  </span>

                  <span
                    className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/80 bg-[#04101d]/85 font-display text-lg leading-none text-gold backdrop-blur-sm"
                  >
                    {project.n}
                  </span>

                  <span className="absolute inset-x-0 bottom-0 block px-4 pb-3">
                    <span className="block truncate font-marine text-[9px] font-bold uppercase tracking-[0.22em] text-foam/70">
                      {project.tag}
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-2">
                      <span className="block font-pirate text-2xl leading-none text-gold sm:text-[1.7rem]">
                        {project.island}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
