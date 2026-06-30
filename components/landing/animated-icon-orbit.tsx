"use client";

import { useEffect, useRef } from "react";

const FG = "42,34,24";

// Network shape: [input, hidden1, hidden2, hidden3, output]
const LAYERS = [4, 6, 7, 6, 4];

interface Neuron {
  x: number;
  y: number;
  activation: number;   // 0–1 current brightness
  fireTimer: number;    // countdown until next fire
  firing: boolean;
  ripple: number;       // ripple radius when firing
}

interface Signal {
  fromLayer: number;
  fromIdx: number;
  toIdx: number;
  t: number;            // 0–1 progress along edge
  speed: number;
  strength: number;
}

export function AnimatedIconOrbit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;
    let neurons: Neuron[][] = [];  // [layer][index]
    let signals: Signal[] = [];

    // ── build network ─────────────────────────────────────────────────────────
    const build = () => {
      neurons = LAYERS.map((count, li) => {
        const xPad = W * 0.08;
        const xStep = (W - xPad * 2) / (LAYERS.length - 1);
        const x = xPad + li * xStep;

        return Array.from({ length: count }, (_, ni) => {
          const yPad = H * 0.1;
          const yStep = count > 1 ? (H - yPad * 2) / (count - 1) : 0;
          const y = count === 1 ? H / 2 : yPad + ni * yStep;
          return {
            x,
            y,
            activation: 0.1 + Math.random() * 0.3,
            fireTimer:  Math.floor(Math.random() * 120),
            firing: false,
            ripple: 0,
          };
        });
      });
      signals = [];
    };

    // ── resize ────────────────────────────────────────────────────────────────
    const resize = () => {
      const dpr  = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      ctx.scale(dpr, dpr);
      build();
    };

    resize();
    window.addEventListener("resize", resize);

    // ── helpers ───────────────────────────────────────────────────────────────
    // weighted connection alpha based on both neuron activations
    const edgeAlpha = (a: Neuron, b: Neuron) =>
      0.04 + (a.activation + b.activation) * 0.06;

    // fire a neuron: boost activation, trigger ripple, spawn signals forward
    const fireNeuron = (li: number, ni: number) => {
      const n = neurons[li]?.[ni];
      if (!n) return;
      n.activation = 1.0;
      n.firing     = true;
      n.ripple     = 0;

      // Spawn signals to every neuron in the next layer
      if (li < LAYERS.length - 1) {
        neurons[li + 1].forEach((_, ti) => {
          if (Math.random() < 0.75) {   // ~75% connectivity
            signals.push({
              fromLayer: li,
              fromIdx:   ni,
              toIdx:     ti,
              t:         0,
              speed:     0.008 + Math.random() * 0.008,
              strength:  0.5 + Math.random() * 0.5,
            });
          }
        });
      }
    };

    // ── render loop ───────────────────────────────────────────────────────────
    const render = () => {
      ctx.clearRect(0, 0, W, H);

      // Update neurons
      neurons.forEach((layer, li) => {
        layer.forEach((n, ni) => {
          // Decay activation
          n.activation *= 0.972;
          if (n.activation < 0.08) n.activation = 0.08;

          // Ripple expand
          if (n.firing) {
            n.ripple += 1.8;
            if (n.ripple > 28) { n.firing = false; n.ripple = 0; }
          }

          // Auto-fire timer (input layer fires spontaneously)
          if (li === 0) {
            n.fireTimer--;
            if (n.fireTimer <= 0) {
              fireNeuron(li, ni);
              n.fireTimer = 60 + Math.floor(Math.random() * 100);
            }
          }
        });
      });

      // Update signals — when they arrive fire the target neuron
      signals = signals.filter(s => s.t <= 1);
      signals.forEach(s => {
        s.t += s.speed;
        if (s.t >= 1) {
          const targetLayer = s.fromLayer + 1;
          const target = neurons[targetLayer]?.[s.toIdx];
          if (target) {
            target.activation = Math.min(1, target.activation + s.strength * 0.6);
            if (s.strength > 0.7 && Math.random() < 0.55) {
              fireNeuron(targetLayer, s.toIdx);
            }
          }
        }
      });

      // ── Draw edges ──────────────────────────────────────────────────────────
      for (let li = 0; li < LAYERS.length - 1; li++) {
        neurons[li].forEach(a => {
          neurons[li + 1].forEach(b => {
            const alpha = edgeAlpha(a, b);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${FG},${alpha})`;
            ctx.lineWidth   = 0.5 + (a.activation + b.activation) * 0.4;
            ctx.stroke();
          });
        });
      }

      // ── Draw signals ────────────────────────────────────────────────────────
      signals.forEach(s => {
        const a = neurons[s.fromLayer]?.[s.fromIdx];
        const b = neurons[s.fromLayer + 1]?.[s.toIdx];
        if (!a || !b) return;

        const t   = Math.min(s.t, 1);
        const px  = a.x + (b.x - a.x) * t;
        const py  = a.y + (b.y - a.y) * t;

        // Tail
        const TAIL = 10;
        for (let i = TAIL; i >= 0; i--) {
          const tt   = Math.max(0, t - (i / TAIL) * 0.12);
          const tx   = a.x + (b.x - a.x) * tt;
          const ty   = a.y + (b.y - a.y) * tt;
          const frac = 1 - i / TAIL;
          ctx.beginPath();
          ctx.arc(tx, ty, 2.2 * frac * s.strength, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${FG},${0.55 * frac * s.strength})`;
          ctx.fill();
        }

        // Head
        ctx.beginPath();
        ctx.arc(px, py, 2.5 * s.strength, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${FG},${0.85 * s.strength})`;
        ctx.fill();
      });

      // ── Draw neurons ────────────────────────────────────────────────────────
      neurons.forEach(layer => {
        layer.forEach(n => {
          const a   = n.activation;
          const r   = 5 + a * 5;

          // Ripple ring when firing
          if (n.firing && n.ripple > 0) {
            ctx.beginPath();
            ctx.arc(n.x, n.y, r + n.ripple, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${FG},${Math.max(0, 0.35 * (1 - n.ripple / 28))})`;
            ctx.lineWidth   = 1;
            ctx.stroke();
          }

          // Outer glow
          const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 2.5);
          grd.addColorStop(0, `rgba(${FG},${0.1 + a * 0.12})`);
          grd.addColorStop(1, `rgba(${FG},0)`);
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();

          // Body
          const body = ctx.createRadialGradient(n.x - r * 0.3, n.y - r * 0.3, 0, n.x, n.y, r);
          body.addColorStop(0, `rgba(250,247,243,${0.96})`);
          body.addColorStop(1, `rgba(238,234,228,${0.9})`);
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fillStyle   = body;
          ctx.fill();
          ctx.strokeStyle = `rgba(${FG},${0.12 + a * 0.22})`;
          ctx.lineWidth   = 1;
          ctx.stroke();

          // Core — bright when activated
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.8 + a * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${FG},${0.2 + a * 0.7})`;
          ctx.fill();
        });
      });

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
