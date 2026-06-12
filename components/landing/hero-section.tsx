"use client";

import { useEffect, useState } from "react";
import { AnimatedRing } from "./animated-ring";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-background"
      style={{ height: "100dvh", minHeight: "600px" }}
    >
      {/* Nav offset spacer — keeps content below nav */}
      <div style={{ height: "48px" }} />

      {/* Vertical center divider — runs full height */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-foreground/15 pointer-events-none z-10" />

      {/* ══════════════════════════════
          LEFT HALF
      ══════════════════════════════ */}
      <div
        className="absolute bottom-0 left-0 overflow-hidden"
        style={{ top: "48px", width: "50%" }}
      >
        {/* CREATIVITY / POWERED BY CODE
            Aligned with logo position in nav (pl-3 = 12px) */}
        <div
          className={`absolute flex flex-col gap-[2px] transition-opacity duration-700 pl-3 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ 
            left: "0",
            top: "19%" 
          }}
        >
          <span className="text-[8.5px] font-mono tracking-[0.16em] text-foreground/35 uppercase leading-[1.2]">
            CREATIVITY
          </span>
          <span className="text-[8.5px] font-mono tracking-[0.16em] text-foreground/35 uppercase leading-[1.2]">
            POWERED BY CODE
          </span>
        </div>

        {/* Animated Ring
            Positioned to the right side of left panel, slightly above center */}
        <div
          className={`absolute transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{
            /* ring positioned to right side, moved down a bit */
            top: "66%",
            left: "48%",
            transform: isVisible
              ? "translate(-50%, -50%)"
              : "translate(-50%, -45%) scale(0.95)",
            width: "min(45%, 280px)",
            aspectRatio: "1",
          }}
        >
          <AnimatedRing />
        </div>

        {/* Introduce Of5  heading
            Aligned with logo position in nav (pl-3 = 12px) */}
        <div
          className={`absolute pl-3 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ 
            left: "0",
            bottom: "clamp(32px, 4vh, 40px)"
          }}
        >
          <h1
            className="font-display text-foreground leading-[0.88] tracking-[-0.01em]"
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 4.5rem)" }}
          >
            Introduce Of5 
          </h1>
        </div>
      </div>

      {/* ══════════════════════════════
          RIGHT HALF
      ══════════════════════════════ */}
      <div
        className="absolute bottom-0 right-0 flex flex-col"
        style={{ top: "48px", width: "50%" }}
      >
        {/* SCROLL DOWN
            Same vertical position as CREATIVITY (~28% from top),
            right-aligned with padding matching the nav right padding */}
        <div
          className={`absolute right-8 lg:right-14 transition-opacity duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ top: "22%" }}
        >
          <span className="text-[9px] font-mono tracking-[0.18em] text-foreground/40 uppercase">
            SCROLL DOWN
          </span>
        </div>

        {/* Description paragraph
            Moved to bottom right to match design reference */}
        <div
          className={`absolute transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ bottom: "clamp(32px, 4vh, 40px)", left: "24%", right: "4%" }}
        >
          <p className="text-[20px] lg:text-[22px] text-foreground/60 leading-[1.35] font-medium">
            aplil redefines design workflows, empowering you to scale creative, protect
            what matters, and launch faster—unlocking your{" "}
            <span className="text-orange-500 font-normal">revenue potential.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
