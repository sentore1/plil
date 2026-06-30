"use client";

import { useEffect, useRef } from "react";

// ─── palette (matches site theme) ────────────────────────────────────────────
const FG   = "42,33,24";      // --foreground #2A2218

export function AnimatedDualOrbit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0, t = 0;

    // ── resize ──────────────────────────────────────────────────────────────
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initDots();
    };

    // ── geometry (recomputed on resize) ─────────────────────────────────────
    // Centres placed at 28% / 72% of width so they overlap nicely
    const cx = () => [W * 0.30, W * 0.70];
    const cy = () => H / 2;

    const RINGS = 4;
    const baseR = () => Math.min(W, H) * 0.085;
    const stepR = () => Math.min(W, H) * 0.075;

    // ── orbiting dot state ────────────────────────────────────────────────
    interface Dot {
      angle: number;
      speed: number;
      ringIdx: number;
      trail: { x: number; y: number }[];
    }

    // Two dots per ring (one per direction) → 8 dots per node × 2 nodes
    let dots1: Dot[] = [];
    let dots2: Dot[] = [];

    const initDots = () => {
      const make = (): Dot[] => {
        const out: Dot[] = [];
        for (let i = 0; i < RINGS; i++) {
          // forward dot
          out.push({
            angle:    Math.random() * Math.PI * 2,
            speed:    0.0055 + i * 0.0018,
            ringIdx:  i,
            trail:    [],
          });
          // reverse dot (offset 180°)
          out.push({
            angle:    Math.random() * Math.PI * 2 + Math.PI,
            speed:    -(0.004 + i * 0.0015),
            ringIdx:  i,
            trail:    [],
          });
        }
        return out;
      };
      dots1 = make();
      dots2 = make();
    };

    initDots();
    resize();
    window.addEventListener("resize", resize);

    // ── draw a single ring with gradient stroke ───────────────────────────
    const drawRing = (cx: number, cy: number, r: number, idx: number) => {
      // rings get subtler toward the outside
      const alpha = 0.30 - idx * 0.05;

      // Create a conic gradient for a shimmer on the ring
      const shimmerAngle = t * 0.4 + idx * 0.9;
      const grd = ctx.createConicGradient(shimmerAngle, cx, cy);
      grd.addColorStop(0,    `rgba(${FG},${alpha * 0.4})`);
      grd.addColorStop(0.25, `rgba(${FG},${alpha})`);
      grd.addColorStop(0.5,  `rgba(${FG},${alpha * 0.3})`);
      grd.addColorStop(0.75, `rgba(${FG},${alpha})`);
      grd.addColorStop(1,    `rgba(${FG},${alpha * 0.4})`);

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = grd;
      ctx.lineWidth   = 1.4;
      ctx.stroke();
    };

    // ── draw orbiting dots with trails ───────────────────────────────────
    const drawDots = (
      cxVal: number, cyVal: number,
      dots: Dot[]
    ) => {
      dots.forEach(d => {
        const r = baseR() + d.ringIdx * stepR();
        d.angle += d.speed;

        const x = cxVal + Math.cos(d.angle) * r;
        const y = cyVal + Math.sin(d.angle) * r;

        // Keep a trail of positions
        d.trail.push({ x, y });
        if (d.trail.length > 18) d.trail.shift();

        // Draw trail — all dark, tiny
        d.trail.forEach((pt, i) => {
          const frac  = i / d.trail.length;
          const alpha = frac * 0.30;
          const size  = 0.6 + frac * 1.0;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${FG},${alpha})`;
          ctx.fill();
        });

        // Outer glow — subtle dark
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 5);
        glow.addColorStop(0, `rgba(${FG},0.12)`);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Dot body — small, dark
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${FG},0.80)`;
        ctx.fill();

        // Specular highlight
        ctx.beginPath();
        ctx.arc(x - 0.5, y - 0.5, 0.7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fill();
      });
    };

    // ── draw a centre node ────────────────────────────────────────────────
    const drawCenter = (
      cxVal: number, cyVal: number,
      isLeft: boolean,
      pulse: number
    ) => {
      const r     = baseR() * 0.70;
      const color = FG;

      // Outer pulse ring
      const pR = r + 8 + pulse * 14;
      ctx.beginPath();
      ctx.arc(cxVal, cyVal, pR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${color},${0.18 * (1 - pulse)})`;
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      // Ambient glow
      const amb = ctx.createRadialGradient(cxVal, cyVal, 0, cxVal, cyVal, r * 2.6);
      amb.addColorStop(0, `rgba(${color},0.12)`);
      amb.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(cxVal, cyVal, r * 2.6, 0, Math.PI * 2);
      ctx.fillStyle = amb;
      ctx.fill();

      // Body fill
      const body = ctx.createRadialGradient(
        cxVal - r * 0.25, cyVal - r * 0.25, 0,
        cxVal, cyVal, r
      );
      body.addColorStop(0, `rgba(${color},0.18)`);
      body.addColorStop(1, `rgba(${color},0.07)`);
      ctx.beginPath();
      ctx.arc(cxVal, cyVal, r, 0, Math.PI * 2);
      ctx.fillStyle   = body;
      ctx.fill();
      ctx.strokeStyle = `rgba(${color},0.45)`;
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      // Icon
      if (isLeft) {
        drawIconBolt(cxVal, cyVal, r);
      } else {
        drawIconCpu(cxVal, cyVal, r, t);
      }
    };

    // ── icon: thin circle (matches nav logo icon) ─────────────────────────
    const drawIconBolt = (x: number, y: number, r: number) => {
      const s = r * 0.52;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${FG},0.80)`;
      ctx.lineWidth   = r * 0.12;
      ctx.stroke();
      ctx.restore();
    };

    // ── icon: cpu chip (right) ────────────────────────────────────────────
    const drawIconCpu = (x: number, y: number, r: number, time: number) => {
      const s = r * 0.42;
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = `rgba(${FG},0.75)`;
      ctx.lineWidth   = 1.4;

      // Square body
      ctx.beginPath();
      ctx.roundRect(-s, -s, s * 2, s * 2, s * 0.2);
      ctx.stroke();

      // Inner square
      ctx.beginPath();
      ctx.roundRect(-s * 0.52, -s * 0.52, s * 1.04, s * 1.04, s * 0.12);
      ctx.stroke();

      // Pins — 3 per side, animated subtle glow on one
      const PIN = 3;
      const pinSpacing = (s * 1.6) / (PIN + 1);
      const pinLen = s * 0.38;
      const sides = [
        { dx: 0,  dy: -1, axis: "x" },
        { dx: 0,  dy:  1, axis: "x" },
        { dx: -1, dy:  0, axis: "y" },
        { dx:  1, dy:  0, axis: "y" },
      ] as const;

      sides.forEach(({ dx, dy, axis }) => {
        for (let p = 0; p < PIN; p++) {
          const offset = -s * 0.8 + pinSpacing * (p + 1);
          const sx = axis === "x" ? offset : dx * s;
          const sy = axis === "y" ? offset : dy * s;
          const ex = sx + dx * pinLen;
          const ey = sy + dy * pinLen;

          // Highlight one pin with a travelling pulse
          const activeFrac = ((time * 0.5 + p * 0.33 + (dx + dy) * 0.5) % 1);
          const isActive   = activeFrac < 0.12;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = isActive
            ? `rgba(${FG},0.90)`
            : `rgba(${FG},0.35)`;
          ctx.lineWidth = isActive ? 2 : 1.2;
          ctx.stroke();
        }
      });

      ctx.restore();
    };

    // ── main render loop ──────────────────────────────────────────────────
    const render = () => {
      ctx.clearRect(0, 0, W, H);

      const [c1, c2] = cx();
      const cyVal    = cy();
      const pulse    = (Math.sin(t * 1.8) + 1) / 2;

      // Rings — draw all before dots so dots sit on top
      for (let i = RINGS - 1; i >= 0; i--) {
        drawRing(c1, cyVal, baseR() + i * stepR(), i);
        drawRing(c2, cyVal, baseR() + i * stepR(), i);
      }

      // Orbiting dots
      drawDots(c1, cyVal, dots1);
      drawDots(c2, cyVal, dots2);

      // Centre nodes (drawn last so always on top)
      drawCenter(c1, cyVal, true,  pulse);
      drawCenter(c2, cyVal, false, 1 - pulse);

      t += 0.018;
      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}
