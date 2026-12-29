"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { cn, scrollToId } from "@/lib/utils";
import { useLenis } from "@/components/providers/SmoothScroll";
import { useEscape, useFocusTrap, useScrollLock } from "@/lib/hooks";
import { ArrowUpRight, CloseIcon, GitHubIcon } from "@/components/ui/Icons";

type Phase = "charge" | "burst" | "reveal";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  tint: string;
};

type Bolt = { pts: Array<[number, number]>; age: number; max: number };
type Streak = { angle: number; speed: number; offset: number; width: number; tint: string };

/**
 * Conqueror's Haki. A 2D canvas runs three beats: energy gathers (charge),
 * then black and red shock rings, lightning and speed lines explode outward
 * (burst) while particles react to the cursor. Finally the screen settles and
 * manga panels reveal Brahim's strongest verified projects.
 */
export default function HakiOverlay({
  reduced,
  onClose,
}: {
  reduced: boolean;
  onClose: () => void;
}) {
  const [phase, setPhase] = useState<Phase>(reduced ? "reveal" : "charge");
  const [settled, setSettled] = useState(reduced);
  const phaseRef = useRef<Phase>(phase);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useScrollLock(true);
  useEscape(true, onClose);
  // Nothing behind the overlay is reachable while it is open; the reveal
  // effect below then moves focus to the Close button.
  useFocusTrap(overlayRef, true);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Beat timing.
  useEffect(() => {
    if (reduced) {
      setPhase("reveal");
      setSettled(true);
      return;
    }
    const charge = window.setTimeout(() => setPhase("burst"), 620);
    const reveal = window.setTimeout(() => setPhase("reveal"), 2450);
    const settle = window.setTimeout(() => setSettled(true), 3300);
    return () => {
      window.clearTimeout(charge);
      window.clearTimeout(reveal);
      window.clearTimeout(settle);
    };
  }, [reduced]);

  // Move focus to the close button when the panels appear.
  useEffect(() => {
    if (phase !== "reveal") return;
    const timer = window.setTimeout(
      () => closeRef.current?.focus({ preventScroll: true }),
      reduced ? 40 : 420,
    );
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  // Particle canvas.
  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const pointer = { x: width * 0.5, y: height * 0.46, active: false };
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tints = ["#ff2d3f", "#ff5a5a", "#ffd0c0", "#b3001b", "#ff8a3d", "#ffffff"];
    const particles: Particle[] = [];
    const bolts: Bolt[] = [];
    const streaks: Streak[] = Array.from({ length: 92 }, () => ({
      angle: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 1.3,
      offset: Math.random(),
      width: 1 + Math.random() * 2.4,
      tint: Math.random() > 0.7 ? "rgba(255,255,255,0.7)" : "rgba(255,60,70,0.65)",
    }));

    const spawn = (count: number, power: number) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 0.9) * power;
        particles.push({
          x: 0,
          y: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.8,
          life: 0,
          max: 0.8 + Math.random() * 1.5,
          size: 1 + Math.random() * 2.6,
          tint: tints[Math.floor(Math.random() * tints.length)],
        });
      }
    };

    const addBolt = (cx: number, cy: number, reach: number) => {
      const angle = Math.random() * Math.PI * 2;
      const points: Array<[number, number]> = [];
      let x = cx;
      let y = cy;
      const steps = 9;
      for (let i = 0; i <= steps; i += 1) {
        points.push([x, y]);
        const jitter = (Math.random() - 0.5) * reach * 0.3;
        x += Math.cos(angle) * (reach / steps) - Math.sin(angle) * jitter;
        y += Math.sin(angle) * (reach / steps) * 0.8 + Math.cos(angle) * jitter;
      }
      bolts.push({ pts: points, age: 0, max: 0.16 + Math.random() * 0.1 });
    };

    const start = performance.now();
    let raf = 0;
    let last = start;
    let lastBolt = start;
    let burstSpawned = false;
    let emit = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - start) / 1000;
      const current = phaseRef.current;

      // On reveal the React tree fades the canvas out; stop the loop here.
      if (current === "reveal") return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height * 0.46;
      const maxDim = Math.max(width, height);

      // Darken the red backdrop as pressure builds.
      ctx.fillStyle = `rgba(5,0,3,${Math.min(0.5, 0.16 + t * 0.1)})`;
      ctx.fillRect(0, 0, width, height);

      if (current === "charge") {
        // Wind streaks pulled toward the core.
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (const streak of streaks) {
          const travel = (streak.offset + t * streak.speed) % 1;
          const radius = (1 - travel) * maxDim * 0.78 + 24;
          const inner = radius + 90 + travel * 140;
          const x1 = cx + Math.cos(streak.angle) * inner;
          const y1 = cy + Math.sin(streak.angle) * inner * 0.75;
          const x2 = cx + Math.cos(streak.angle) * radius;
          const y2 = cy + Math.sin(streak.angle) * radius * 0.75;
          ctx.strokeStyle = streak.tint;
          ctx.lineWidth = streak.width;
          ctx.globalAlpha = Math.min(1, travel * 2.4) * (1 - travel * 0.4);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        const glowRadius = 40 + t * 260;
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
        glow.addColorStop(0, `rgba(255,225,220,${Math.min(0.95, t * 1.5)})`);
        glow.addColorStop(0.35, `rgba(255,40,60,${Math.min(0.75, t)})`);
        glow.addColorStop(1, "rgba(180,0,20,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        emit += dt * 60;
        if (emit > 1) {
          emit = 0;
          const a = Math.random() * Math.PI * 2;
          const d = Math.min(width, height) * (0.35 + Math.random() * 0.3);
          particles.push({
            x: Math.cos(a) * d,
            y: Math.sin(a) * d * 0.7,
            vx: -Math.cos(a) * d * 1.6,
            vy: -Math.sin(a) * d * 1.1,
            life: 0,
            max: 0.55 + Math.random() * 0.3,
            size: 1 + Math.random() * 1.8,
            tint: tints[Math.floor(Math.random() * tints.length)],
          });
        }
      } else {
        // Burst
        if (!burstSpawned) {
          burstSpawned = true;
          spawn(320, 950);
        }
        const burstT = Math.max(0, t - 0.62);

        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // Radial manga speed lines.
        if (burstT < 0.75) {
          ctx.lineCap = "round";
          for (const streak of streaks) {
            const inner = 0.24 * maxDim + streak.offset * 120 + burstT * 280;
            const length = 140 + streak.offset * 280;
            const x1 = cx + Math.cos(streak.angle) * inner;
            const y1 = cy + Math.sin(streak.angle) * inner * 0.72;
            const x2 = cx + Math.cos(streak.angle) * (inner + length);
            const y2 = cy + Math.sin(streak.angle) * (inner + length) * 0.72;
            ctx.strokeStyle = streak.tint;
            ctx.lineWidth = streak.width * (1.2 - burstT);
            ctx.globalAlpha = Math.max(0, 1 - burstT / 0.75);
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Core glow.
        const glowRadius = 240 + Math.sin(burstT * 10) * 30 + burstT * 60;
        const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
        core.addColorStop(0, "rgba(255,235,225,0.95)");
        core.addColorStop(0.25, "rgba(255,50,70,0.85)");
        core.addColorStop(0.6, "rgba(170,0,25,0.35)");
        core.addColorStop(1, "rgba(120,0,20,0)");
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Wobbly black and red shock rings.
        const maxR = Math.hypot(width, height) * 0.62;
        for (let k = 0; k < 5; k += 1) {
          const r = burstT * 900 - k * 130;
          if (r <= 10 || r > maxR * 1.25) continue;
          const fade = Math.max(0, 1 - r / (maxR * 1.25));
          for (let pass = 0; pass < 2; pass += 1) {
            ctx.beginPath();
            const segments = 72;
            for (let i = 0; i <= segments; i += 1) {
              const a = (i / segments) * Math.PI * 2;
              const wobble =
                1 + 0.05 * Math.sin(a * 5 + t * 5 + k * 1.3) + 0.03 * Math.sin(a * 11 - t * 3);
              const rr = r * wobble * (pass === 0 ? 1 : 0.93);
              const px = cx + Math.cos(a) * rr;
              const py = cy + Math.sin(a) * rr * 0.82;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            if (pass === 0) {
              ctx.globalCompositeOperation = "source-over";
              ctx.strokeStyle = `rgba(6,0,3,${0.9 * fade})`;
              ctx.lineWidth = 30 * fade + 8;
            } else {
              ctx.globalCompositeOperation = "lighter";
              ctx.strokeStyle = `rgba(255,45,65,${0.85 * fade})`;
              ctx.lineWidth = 10 * fade + 2;
            }
            ctx.stroke();
          }
        }
        ctx.globalCompositeOperation = "lighter";

        // Lightning bolts from the core.
        if (now - lastBolt > 70) {
          lastBolt = now;
          addBolt(cx, cy, Math.min(width, height) * (0.32 + Math.random() * 0.4));
          if (Math.random() > 0.45) {
            addBolt(cx, cy, Math.min(width, height) * (0.25 + Math.random() * 0.35));
          }
        }
        for (const bolt of bolts) {
          bolt.age += dt;
          const alpha = Math.max(0, 1 - bolt.age / bolt.max);
          if (alpha <= 0) continue;
          const path = new Path2D();
          bolt.pts.forEach(([px, py], index) =>
            index === 0 ? path.moveTo(px, py) : path.lineTo(px, py),
          );
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.strokeStyle = `rgba(5,0,3,${0.85 * alpha})`;
          ctx.lineWidth = 9;
          ctx.stroke(path);
          ctx.strokeStyle = `rgba(255,40,60,${0.9 * alpha})`;
          ctx.lineWidth = 4.5;
          ctx.stroke(path);
          ctx.strokeStyle = `rgba(255,245,240,${alpha})`;
          ctx.lineWidth = 1.6;
          ctx.stroke(path);
        }
        ctx.restore();

        emit += dt * 60;
        if (emit > 0.8) {
          emit = 0;
          spawn(3, 520);
        }
      }

      // Particles for both beats. The cursor pushes them away.
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const particle = particles[i];
        particle.life += dt;
        if (particle.life >= particle.max) {
          particles.splice(i, 1);
          continue;
        }
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        if (pointer.active) {
          const dx = cx + particle.x - pointer.x;
          const dy = cy + particle.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 0.01) {
            const force = (1 - dist / 170) * 2600 * dt;
            particle.vx += (dx / dist) * force;
            particle.vy += (dy / dist) * force;
          }
        }
        particle.vx *= 0.985;
        particle.vy *= 0.985;
        const alpha = 1 - particle.life / particle.max;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = particle.tint;
        ctx.beginPath();
        ctx.arc(cx + particle.x, cy + particle.y, particle.size * (0.6 + alpha * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  return (
    <motion.div
      ref={overlayRef}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[300] overflow-hidden bg-[#050004] text-white outline-none"
      role="dialog"
      aria-modal="true"
      aria-label="Conqueror's Haki: strongest projects revealed"
    >
      {/* Red and black energy backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,#8a0a1a_0%,#3a0309_34%,#050004_72%)]"
      />
      <div aria-hidden="true" className="halftone absolute inset-0 opacity-[0.12]" />

      {/* Particle canvas during charge and burst */}
      {!reduced && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 h-full w-full transition-opacity duration-500",
            phase === "reveal" ? "pointer-events-none opacity-0" : "opacity-100",
          )}
        />
      )}

      {phase !== "reveal" ? (
        /* Charging and bursting card */
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <p
            className={cn(
              "eyebrow text-haki transition-opacity duration-300",
              phase === "burst" ? "opacity-100" : "opacity-60",
            )}
          >
            Conqueror&apos;s Haki
          </p>
          <h2
            className={cn(
              "font-display text-[30vw] uppercase leading-[0.8] text-white transition-all duration-300 sm:text-[18vw]",
              phase === "burst"
                ? "scale-100 opacity-100 [text-shadow:0_0_60px_rgba(255,40,60,0.9),6px_6px_0_#e11d2e]"
                : "scale-90 opacity-80 [text-shadow:0_0_30px_rgba(255,40,60,0.6)]",
            )}
          >
            Haki
          </h2>
          <p className="mt-2 font-marine text-2xl font-bold tracking-[0.4em] text-haki" lang="ja">
            覇気
          </p>
          <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">
            Pressure building · Esc to stop
          </p>
        </div>
      ) : (
        /* Manga panel reveal */
        <div className="sheet-scroll relative z-10 h-full overflow-y-auto" data-lenis-prevent>
          {!reduced && (
            <div aria-hidden="true" className="haki-flash pointer-events-none absolute inset-0 z-20 bg-white" />
          )}

          <div
            className={cn(
              "mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-5 py-10 md:px-8",
              !reduced && !settled && "haki-shake",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-haki">King&apos;s Haki · strongest projects unlocked</p>
                <h2 className="mt-2 font-display text-[13vw] uppercase leading-[0.82] text-white sm:text-7xl lg:text-8xl">
                  Conqueror&apos;s{" "}
                  <span className="text-haki [text-shadow:0_0_40px_rgba(255,40,60,0.8)]">Haki</span>
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85 transition-colors hover:border-haki hover:bg-haki hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
                Close
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {projects.map((project, index) => (
                <motion.article
                  key={project.slug}
                  initial={reduced ? false : { opacity: 0, y: 46, rotate: index === 0 ? -2 : 2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{
                    delay: reduced ? 0 : 0.15 + index * 0.12,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative overflow-hidden border-2 border-white/85 bg-[#0a0206]/85 p-5 md:p-6"
                >
                  <div
                    aria-hidden="true"
                    className="halftone pointer-events-none absolute -right-6 -top-6 h-28 w-28 opacity-20"
                  />
                  <p className="flex items-center justify-between gap-3 font-marine text-[10px] font-bold uppercase tracking-[0.2em] text-haki">
                    <span>
                      Island {project.n} · {project.island}
                    </span>
                    <span className="text-right text-white/55">{project.tag}</span>
                  </p>
                  <h3 className="mt-3 font-display text-2xl uppercase leading-[0.95] text-white md:text-[1.9rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">{project.summary}</p>
                  {project.results && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.results.map((result) => (
                        <li
                          key={result}
                          className="rounded-sm bg-haki px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white"
                        >
                          {result}
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    Open on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </motion.article>
              ))}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 46, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  delay: reduced ? 0 : 0.4,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col justify-between overflow-hidden border-2 border-dashed border-white/40 bg-white/[0.03] p-5 md:col-span-2 md:flex-row md:items-center md:gap-8 md:p-6"
              >
                <div>
                  <p className="font-marine text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
                    The whole crew
                  </p>
                  <p className="mt-3 font-display text-3xl uppercase leading-[0.95] text-white">
                    {projects.length} islands are on the map.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    Every island is shown here. Sail back to the map to open each one.
                  </p>
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.setTimeout(() => scrollToId("#islands", lenis), 140);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-white"
                  >
                    Explore all islands
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>

            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.26em] text-white/35">
              Press Esc or Close to return to the voyage
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
