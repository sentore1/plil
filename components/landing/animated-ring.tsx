"use client";

import { useEffect, useRef } from "react";

export function AnimatedRing() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);
  const ringAngleRef = useRef<number>(0);
  const colorAngleRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 600;
    canvas.width = SIZE;
    canvas.height = SIZE;

    const cx = SIZE / 2;
    const cy = SIZE / 2;
    const majorR = 160;
    const minorR = 100;
    const RINGS = 200;

    const smooth = (x: number) => x * x * (3 - 2 * x);
    const darkR = 146, darkG = 135, darkB = 129;
    const orR = 227, orG = 215, orB = 201;

    function getColor(phi: number, colorT: number) {
      const colorPhase = ((phi - colorT) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const t = colorPhase / (Math.PI * 2);
      let r, g, b, a;
      if (t < 0.4) {
        r = darkR; g = darkG; b = darkB; a = 0.92;
      } else if (t < 0.58) {
        const f = smooth((t - 0.4) / 0.18);
        r = Math.round(darkR + f * (orR - darkR));
        g = Math.round(darkG + f * (orG - darkG));
        b = Math.round(darkB + f * (orB - darkB));
        a = 0.92 + f * 0.08;
      } else if (t < 0.72) {
        r = orR; g = orG; b = orB; a = 1.0;
      } else {
        const f = smooth(1 - (t - 0.72) / 0.28);
        r = Math.round(darkR + f * (orR - darkR));
        g = Math.round(darkG + f * (orG - darkG));
        b = Math.round(darkB + f * (orB - darkB));
        a = 0.92 + f * 0.08;
      }
      return { r, g, b, a };
    }

    function draw(ringT: number, colorT: number) {
      ctx!.clearRect(0, 0, SIZE, SIZE);

      // Correct torus rendering without seams.
      // We draw each stripe twice: once clipped to the "back" region of the canvas,
      // once clipped to the "front" region, with back pass first.
      //
      // For this top-down torus, the dividing line between back and front is the
      // horizontal line through the center (cy). Points with screen-Y < cy are the
      // back of the torus (drawn first); points with screen-Y > cy are the front.
      // We use canvas clipping to enforce this per-pass.

      const phiList: number[] = [];
      for (let i = 0; i < RINGS; i++) {
        phiList.push((i / RINGS) * Math.PI * 2 + ringT);
      }

      const drawStripes = () => {
        for (const phi of phiList) {
          const ox = cx + majorR * Math.cos(phi);
          const oy = cy + majorR * Math.sin(phi);
          const tilt = phi + Math.PI / 2;
          const { r, g, b, a } = getColor(phi, colorT);

          ctx!.save();
          ctx!.translate(ox, oy);
          ctx!.rotate(tilt);
          ctx!.beginPath();
          ctx!.ellipse(0, 0, minorR, minorR * 0.32, 0, 0, Math.PI * 2);
          ctx!.strokeStyle = `rgba(${r},${g},${b},${a})`;
          ctx!.lineWidth = 2.5;
          ctx!.stroke();
          ctx!.restore();
        }
      };

      // Pass 1: clip to top half of canvas (back of torus)
      ctx!.save();
      ctx!.beginPath();
      ctx!.rect(0, 0, SIZE, cy);
      ctx!.clip();
      drawStripes();
      ctx!.restore();

      // Pass 2: clip to bottom half of canvas (front of torus, paints over back)
      ctx!.save();
      ctx!.beginPath();
      ctx!.rect(0, cy, SIZE, SIZE - cy);
      ctx!.clip();
      drawStripes();
      ctx!.restore();
    }

    function loop() {
      ringAngleRef.current  -= 0.0005;
      colorAngleRef.current -= 0.009;
      draw(ringAngleRef.current, colorAngleRef.current);
      frameRef.current = requestAnimationFrame(loop);
    }

    loop();
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ imageRendering: "auto" }}
        aria-hidden="true"
      />
    </div>
  );
}
