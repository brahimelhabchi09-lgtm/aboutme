"use client";

import { useEffect, useRef, type RefObject } from "react";

type HakiAuraProps = {
  /** True while the Haki sequence is active. */
  active: boolean;
  /** Element that the aura originates from (the anime character). */
  anchorRef: RefObject<HTMLElement | null>;
  /** Stage root; receives --hx/--hy so CSS layers follow the character. */
  stageRef: RefObject<HTMLElement | null>;
  reduced?: boolean;
};

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  /** 0 violet glow, 1 red spark, 2 black ink smoke, 3 hot white core */
  kind: 0 | 1 | 2 | 3;
  phase: number;
};

type Bolt = { pts: Array<[number, number]>; age: number; max: number };
type Orbit = { angle: number; speed: number; radius: number; size: number; red: boolean };

const TAU = Math.PI * 2;

/**
 * Living Haki energy drawn on a 2D canvas that sits BEHIND the character
 * cutout: violet aura, black smoke, red lightning bolts and orbiting sparks.
 * The shockwave rings are CSS layers in CharacterStage. Because the canvas is
 * layered under the character, effects can never cover the face.
 */
export default function HakiAura({
  active,
  anchorRef,
  stageRef,
  reduced = false,
}: HakiAuraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const startAnimationRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = active;
    if (active) startAnimationRef.current?.();
  }, [active]);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 1;
    let height = 1;
    let dpr = 1;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    const pointer = { x: -9999, y: -9999, active: false };
    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const embers: Ember[] = [];
    const bolts: Bolt[] = [];
    const orbits: Orbit[] = Array.from({ length: 26 }, (_, index) => ({
      angle: (index / 26) * TAU,
      speed: 0.35 + Math.random() * 0.5,
      radius: 0.88 + Math.random() * 0.26,
      size: 1.2 + Math.random() * 2.2,
      red: Math.random() > 0.72,
    }));

    const spawnEmber = (ox: number, oy: number) => {
      const side = Math.random() < 0.5 ? -1 : 1;
      const pick = Math.random();
      const kind: Ember["kind"] = pick < 0.44 ? 0 : pick < 0.7 ? 1 : pick < 0.88 ? 2 : 3;
      embers.push({
        x: ox + side * width * (0.06 + Math.random() * 0.15) + (Math.random() - 0.5) * width * 0.08,
        y: oy + (Math.random() - 0.35) * height * 0.32,
        vx: side * (6 + Math.random() * 26) + (Math.random() - 0.5) * 14,
        vy: -(18 + Math.random() * 58),
        life: 0,
        max: 1.1 + Math.random() * 1.6,
        size: kind === 2 ? 26 + Math.random() * 38 : 1.4 + Math.random() * (kind === 3 ? 2.6 : 3.4),
        kind,
        phase: Math.random() * TAU,
      });
    };

    const spawnBolt = (ox: number, oy: number, minDim: number) => {
      const a0 = Math.random() * TAU;
      const startR = minDim * (0.12 + Math.random() * 0.16);
      let x = ox + Math.cos(a0) * startR;
      let y = oy + Math.sin(a0) * startR * 0.9;
      const outAngle = a0 + (Math.random() - 0.5) * 1.1;
      const reach = minDim * (0.22 + Math.random() * 0.28);
      const steps = 8;
      const pts: Array<[number, number]> = [[x, y]];
      for (let i = 0; i < steps; i += 1) {
        const jitter = (Math.random() - 0.5) * reach * 0.42;
        x += Math.cos(outAngle) * (reach / steps) - Math.sin(outAngle) * jitter;
        y += Math.sin(outAngle) * (reach / steps) + Math.cos(outAngle) * jitter;
        pts.push([x, y]);
      }
      // Short forked branch.
      let bx = pts[3][0];
      let by = pts[3][1];
      const branchAngle = outAngle + (Math.random() > 0.5 ? 0.7 : -0.7);
      const branch: Array<[number, number]> = [[bx, by]];
      for (let i = 0; i < 4; i += 1) {
        bx += Math.cos(branchAngle) * (reach / 6) + (Math.random() - 0.5) * 18;
        by += Math.sin(branchAngle) * (reach / 6) + (Math.random() - 0.5) * 18;
        branch.push([bx, by]);
      }
      bolts.push(
        { pts, age: 0, max: 0.16 + Math.random() * 0.12 },
        { pts: branch, age: 0, max: 0.12 + Math.random() * 0.08 },
      );
    };

    let intensity = 0;
    let raf = 0;
    let last = performance.now();
    let lastBolt = 0;
    let spawnAcc = 0;
    let lastHx = -999;
    let lastHy = -999;
    let cleared = true;

    const strokeBolt = (pts: Array<[number, number]>, alpha: number) => {
      const passes: Array<[number, string]> = [
        [8, `rgba(70, 24, 150, ${0.55 * alpha})`],
        [4.5, `rgba(168, 104, 255, ${0.85 * alpha})`],
        [2.4, `rgba(255, 64, 86, ${0.95 * alpha})`],
        [1, `rgba(255, 236, 240, ${alpha})`],
      ];
      for (const [lineWidth, color] of passes) {
        ctx.beginPath();
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = color;
        pts.forEach(([px, py], index) => {
          if (index === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }
    };

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const target = activeRef.current ? 1 : 0;
      intensity += (target - intensity) * Math.min(1, dt * (target ? 4.5 : 3));

      if (intensity < 0.004 && target === 0) {
        if (!cleared) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          cleared = true;
        }
        return;
      }
      cleared = false;

      // Origin = centre of the character, in stage coordinates.
      const sRect = stage.getBoundingClientRect();
      const aRect = anchorRef.current?.getBoundingClientRect();
      const ox = aRect ? aRect.left - sRect.left + aRect.width * 0.5 : width * 0.5;
      const oy = aRect ? aRect.top - sRect.top + aRect.height * 0.5 : height * 0.45;
      const hx = (ox / Math.max(1, sRect.width)) * 100;
      const hy = (oy / Math.max(1, sRect.height)) * 100;
      if (Math.abs(hx - lastHx) > 0.15 || Math.abs(hy - lastHy) > 0.15) {
        lastHx = hx;
        lastHy = hy;
        stage.style.setProperty("--hx", `${hx.toFixed(2)}%`);
        stage.style.setProperty("--hy", `${hy.toFixed(2)}%`);
      }

      const minDim = Math.min(width, height);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1) Soft violet core aura behind the body.
      const pulse = 1 + Math.sin(now / 380) * 0.07;
      const auraRadius = minDim * 0.54 * pulse;
      const aura = ctx.createRadialGradient(ox, oy, 0, ox, oy, auraRadius);
      aura.addColorStop(0, `rgba(158, 96, 255, ${0.42 * intensity})`);
      aura.addColorStop(0.35, `rgba(104, 44, 226, ${0.3 * intensity})`);
      aura.addColorStop(0.7, `rgba(46, 14, 110, ${0.14 * intensity})`);
      aura.addColorStop(1, "rgba(20, 6, 50, 0)");
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = aura;
      ctx.fillRect(ox - auraRadius, oy - auraRadius, auraRadius * 2, auraRadius * 2);
      ctx.restore();

      // 2) Orbit sparks circling the body.
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const orbit of orbits) {
        orbit.angle += orbit.speed * dt * (0.55 + 0.45 * intensity);
        const ex = ox + Math.cos(orbit.angle) * minDim * 0.36 * orbit.radius;
        const ey =
          oy +
          Math.sin(orbit.angle) * minDim * 0.15 * orbit.radius +
          Math.sin(orbit.angle * 2 + now / 700) * minDim * 0.012;
        const alpha = Math.max(0, intensity * (0.5 + 0.4 * Math.sin(orbit.angle * 3 + now / 260)));
        ctx.fillStyle = orbit.red ? `rgba(255, 84, 104, ${alpha})` : `rgba(190, 140, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(ex, ey, orbit.size, 0, TAU);
        ctx.fill();
      }
      ctx.restore();

      // 3) Embers: spawn, drift, repel from the pointer, then draw.
      spawnAcc += dt * 46 * intensity;
      while (spawnAcc > 1) {
        spawnAcc -= 1;
        spawnEmber(ox, oy);
      }

      for (let i = embers.length - 1; i >= 0; i -= 1) {
        const ember = embers[i];
        ember.life += dt;
        if (ember.life >= ember.max) {
          embers.splice(i, 1);
          continue;
        }
        ember.x += (ember.vx + Math.sin(ember.life * 2.4 + ember.phase) * 16) * dt;
        ember.y += ember.vy * dt;
        ember.vy *= 1 - 0.25 * dt;
        if (pointer.active) {
          const dx = ember.x - pointer.x;
          const dy = ember.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 150 * 150 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 150) * 260 * dt;
            ember.x += (dx / dist) * push;
            ember.y += (dy / dist) * push;
          }
        }
      }

      // Black ink smoke first (normal blending darkens the backdrop).
      ctx.save();
      for (const ember of embers) {
        if (ember.kind !== 2) continue;
        const t = ember.life / ember.max;
        const alpha = Math.sin(Math.min(1, t * 1.4) * Math.PI) * 0.34 * intensity;
        if (alpha <= 0.004) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "rgb(8, 3, 20)";
        ctx.beginPath();
        ctx.ellipse(ember.x, ember.y, ember.size * 0.62, ember.size, ember.phase, 0, TAU);
        ctx.fill();
      }
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const ember of embers) {
        if (ember.kind === 2) continue;
        const t = ember.life / ember.max;
        const fade = Math.sin(Math.min(1, t * 1.25) * Math.PI) * intensity;
        if (fade <= 0.004) continue;
        const radius = ember.size * (0.7 + 0.5 * (1 - t));
        ctx.fillStyle =
          ember.kind === 1
            ? `rgba(255, 64, 86, ${fade})`
            : ember.kind === 3
              ? `rgba(246, 226, 255, ${fade})`
              : `rgba(170, 110, 255, ${fade * 0.9})`;
        ctx.beginPath();
        ctx.arc(ember.x, ember.y, radius, 0, TAU);
        ctx.fill();
      }
      ctx.restore();

      // 4) Red lightning accents around the character.
      if (now - lastBolt > 150 + Math.random() * 240) {
        lastBolt = now;
        if (intensity > 0.55) spawnBolt(ox, oy, minDim);
      }
      for (let i = bolts.length - 1; i >= 0; i -= 1) {
        const bolt = bolts[i];
        bolt.age += dt;
        if (bolt.age >= bolt.max) {
          bolts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        strokeBolt(bolt.pts, (1 - bolt.age / bolt.max) * intensity);
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    const startAnimation = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    startAnimationRef.current = startAnimation;
    if (activeRef.current) startAnimation();

    return () => {
      startAnimationRef.current = null;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [anchorRef, stageRef, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
