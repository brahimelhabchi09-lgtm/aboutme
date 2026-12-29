"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bio, captain } from "@/lib/data";
import { cn, scrollToId } from "@/lib/utils";
import { useLenis } from "@/components/providers/SmoothScroll";
import { ArrowUpRight, Sparkle } from "@/components/ui/Icons";
import SectionBlend from "@/components/ui/SectionBlend";

gsap.registerPlugin(ScrollTrigger);

const BOUNTY = 1_000_000_000;

function formatBounty(value: number) {
  return `฿ ${Math.round(value).toLocaleString("en-US")}-`;
}

/**
 * The Captain's Story. A weathered wanted poster with the real portrait, a
 * counting bounty, and the real biography. Hovering or tapping the portrait
 * toggles the old "awakened" easter egg.
 */
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const bountyRef = useRef<HTMLSpanElement>(null);
  const [awakened, setAwakened] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const poster = posterRef.current;
    const bounty = bountyRef.current;
    if (!poster || !bounty) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      bounty.textContent = formatBounty(BOUNTY);
      return;
    }

    bounty.textContent = formatBounty(0);
    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      gsap.to(counter, {
        value: BOUNTY,
        duration: 2.6,
        ease: "power3.out",
        onUpdate: () => {
          bounty.textContent = formatBounty(counter.value);
        },
        scrollTrigger: { trigger: poster, start: "top 70%", once: true },
      });
      gsap.from(poster, {
        y: 70,
        rotate: -3.5,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: poster, start: "top 85%", once: true },
      });
      gsap.utils.toArray<HTMLElement>(".about-fade", sectionRef.current).forEach((element) => {
        gsap.from(element, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="captain"
      aria-labelledby="captain-heading"
      className="relative overflow-hidden bg-[#071a2b] py-24 md:py-32"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_85%_10%,rgba(242,182,50,0.16)_0%,rgba(7,26,43,0)_60%),radial-gradient(70%_60%_at_0%_100%,rgba(56,189,248,0.12)_0%,rgba(7,26,43,0)_60%)]" />
      <div aria-hidden="true" className="halftone pointer-events-none absolute inset-0 opacity-[0.07]" />

      {/* Soft seams: opens from the gold horizon band, sinks into the deep sea of Powers */}
      <SectionBlend preset="about-top" />
      <SectionBlend preset="about-bottom" />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-20">
        {/* ---------------- Wanted poster ---------------- */}
        <div ref={posterRef} className="relative mx-auto w-full max-w-[500px]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rotate-2 rounded-[3rem] bg-gold/10 blur-2xl"
          />

          <article
            className="parchment relative -rotate-[1.4deg] px-5 py-7 text-ink sm:px-8 sm:py-9"
            aria-label="Wanted poster for Brahim El Habchi"
          >
            {/* Ink stains */}
            <svg aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-12 w-12 opacity-25" viewBox="0 0 48 48">
              <g fill="#2a1a0d">
                <circle cx="9" cy="10" r="4.5" />
                <circle cx="19" cy="6" r="2.2" />
                <circle cx="5" cy="20" r="1.8" />
                <circle cx="24" cy="14" r="1.1" />
                <circle cx="12" cy="24" r="0.9" />
              </g>
            </svg>
            <svg aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-12 w-12 rotate-180 opacity-25" viewBox="0 0 48 48">
              <g fill="#2a1a0d">
                <circle cx="9" cy="10" r="4.5" />
                <circle cx="19" cy="6" r="2.2" />
                <circle cx="5" cy="20" r="1.8" />
                <circle cx="24" cy="14" r="1.1" />
              </g>
            </svg>

            <header className="text-center">
              <p className="font-marine text-[9px] font-bold uppercase tracking-[0.32em] text-ink/75 sm:text-[10px]">
                Grand Line · Pirate Registry
              </p>
              <div className="mx-auto mt-2 flex items-center justify-center gap-3 text-ink/60">
                <span className="h-px w-10 bg-ink/40" />
                <Sparkle className="h-3 w-3" />
                <span className="h-px w-10 bg-ink/40" />
              </div>
              <h2 className="mt-1 font-pirate text-[27vw] leading-[0.88] tracking-[0.02em] text-ink sm:text-[8.6rem] md:text-[9.4rem]">
                Wanted
              </h2>
              <p className="font-marine text-[11px] font-bold uppercase tracking-[0.42em] text-[#8f1d22]">
                Dead or Alive
              </p>
            </header>

            {/* Portrait with the awakened easter egg */}
            <div className="relative mx-auto mt-4 w-[72%] max-w-[300px]">
              <button
                type="button"
                onClick={() => setAwakened((value) => !value)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setAwakened(true);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setAwakened(false);
                }}
                aria-pressed={awakened}
                aria-label="Portrait of Brahim El Habchi. Activate to toggle his awakened Haki form."
                className="group relative block aspect-[460/421] w-full overflow-hidden border-[3px] border-ink/80 bg-[radial-gradient(circle_at_50%_28%,#f8ebc9,#d6b97f)] text-left shadow-[inset_0_0_34px_rgba(70,40,10,0.5)]"
              >
                <Image
                  src="/anime/brahim-wanted.webp"
                  alt="Brahim El Habchi in a black turtleneck and dark suit, framed by violet flames"
                  fill
                  sizes="(min-width: 1024px) 300px, 60vw"
                  className={cn(
                    "object-cover transition-opacity duration-500",
                    awakened ? "opacity-0" : "opacity-100",
                  )}
                />
                <Image
                  src="/anime/brahim-awakened.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1024px) 300px, 60vw"
                  className={cn(
                    "object-contain object-bottom transition-opacity duration-500",
                    awakened ? "opacity-100" : "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded-sm border border-ink/70 bg-parchment px-2.5 py-0.5 font-marine text-[8px] font-bold uppercase tracking-[0.24em] text-ink transition-opacity duration-300",
                    awakened ? "opacity-100" : "opacity-0",
                  )}
                >
                  Haki awakened
                </span>
              </button>
              <p className="mt-2 text-center font-marine text-[9px] font-bold uppercase tracking-[0.22em] text-ink/60">
                Hover or tap the portrait to awaken
              </p>
            </div>

            {/* Name */}
            <div className="mt-4 text-center">
              <h3 className="font-display text-[10vw] uppercase leading-[0.92] tracking-[0.01em] text-ink sm:text-[3.1rem]">
                Brahim El Habchi
              </h3>
              <p className="mx-auto mt-2 max-w-[21rem] font-pirate text-2xl leading-[1.05] text-ink/90 sm:text-[1.7rem]">
                Developer who builds intelligent systems
              </p>
            </div>

            {/* Bounty */}
            <div className="mt-6 border-t-2 border-ink/70 pt-4 text-center">
              <p className="font-marine text-[10px] font-bold uppercase tracking-[0.4em] text-ink/70">
                Bounty
              </p>
              <p className="mt-1 font-display text-[9.5vw] leading-none tracking-wide text-ink sm:text-5xl">
                <span ref={bountyRef} aria-hidden="true" className="tabular-nums">
                  ฿ 0-
                </span>
                <span className="sr-only">One billion berries. Decorative wanted poster value.</span>
              </p>
            </div>

            {/* Red captain stamp */}
            <span
              aria-hidden="true"
              className="absolute right-4 top-[43%] -rotate-[10deg] rounded-sm border-[3px] border-[#9c1c22]/80 px-2.5 py-1 font-marine text-[10px] font-bold uppercase tracking-[0.28em] text-[#9c1c22]/85 sm:right-6"
            >
              Captain
            </span>
          </article>
        </div>

        {/* ---------------- The captain's story ---------------- */}
        <div className="max-w-2xl">
          <p className="about-fade eyebrow flex items-center gap-3 text-gold">
            <Sparkle className="h-3.5 w-3.5" />
            About — The Captain&apos;s Story
          </p>
          <h2
            id="captain-heading"
            className="about-fade mt-4 font-display text-[15vw] uppercase leading-[0.84] text-foam sm:text-[6.4rem] lg:text-[5.6rem] xl:text-[6.4rem]"
          >
            The Captain&apos;s
            <span className="block text-gold">Log</span>
          </h2>

          <p className="about-fade mt-7 text-xl leading-relaxed text-foam/85 md:text-2xl md:leading-relaxed">
            {bio}
          </p>

          <dl className="about-fade mt-10 grid gap-5 border-t border-foam/15 pt-7 sm:grid-cols-2">
            {[
              ["Based in", captain.location, null],
              ["Trained at", captain.education, null],
              ["Focus", "Full Stack · AI & ML", null],
              ["Log book", "GitHub", captain.github],
            ].map(([label, value, href]) => (
              <div key={label as string}>
                <dt className="eyebrow text-foam/50">{label}</dt>
                <dd className="mt-1.5 font-display text-2xl uppercase tracking-wide text-foam md:text-3xl">
                  {href ? (
                    <a
                      href={href as string}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline inline-flex items-center gap-2 text-gold"
                    >
                      {value}
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="about-fade mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToId("#powers", lenis)}
              className="group inline-flex items-center gap-3 rounded-full bg-gold py-1.5 pl-6 pr-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-foam"
            >
              Taste the Devil Fruits
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
            <p className="text-xs leading-relaxed text-foam/50">
              Every skill and project on this site is real.
              <br className="hidden sm:block" /> Nothing here is made up.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
