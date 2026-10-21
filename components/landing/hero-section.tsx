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
      <div style={{ height: "36px" }} />

      {/* ══════════════════════════════
          BACKGROUND GRID LINES
          Dotted lines forming a layout grid across the hero
      ══════════════════════════════ */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Vertical line 1 — 33% */}
        <line x1="33.33%" y1="0" x2="33.33%" y2="100%" stroke="#9a9a9a" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" />
        {/* Vertical line 2 — 50% */}
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#9a9a9a" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" />
        {/* Horizontal line 1 — 33% */}
        <line x1="0" y1="33.33%" x2="100%" y2="33.33%" stroke="#9a9a9a" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" />
        {/* Horizontal line 2 — 66% */}
        <line x1="0" y1="66.66%" x2="100%" y2="66.66%" stroke="#9a9a9a" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 2" />
      </svg>

      {/* ══════════════════════════════
          LEFT HALF
      ══════════════════════════════ */}
      <div
        className="absolute bottom-0 left-0 overflow-hidden"
        style={{ top: "36px", width: "50%" }}
      >
        {/* CREATIVITY / POWERED BY CODE
            Aligned with logo position in nav (pl-3 = 12px) */}
        <div
          className={`absolute flex flex-col gap-[2px] transition-opacity duration-700 pl-4 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ 
            left: "0",
            top: "27%" 
          }}
        >
          <span className="text-[8.5px] font-mono tracking-[0.16em] text-foreground/35 uppercase leading-[1.2]">
            FORESIGHT
          </span>
          <span className="text-[8.5px] font-mono tracking-[0.16em] text-foreground/35 uppercase leading-[1.2]">
            POWERED BY AFRICA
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
          className={`absolute pl-4 transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ 
            left: "0",
            bottom: "clamp(32px, 4vh, 40px)"
          }}
        >
          <h1
            className="text-foreground leading-[0.88] tracking-[-0.01em] group transition-all duration-1000 ease-in-out group-hover:text-[clamp(7rem,15vw,13rem)] group-hover:font-normal"
            style={{ 
              fontSize: "clamp(2.5rem, 6.5vw, 4.5rem)",
              fontWeight: 650 
            }}
          >
            {"Introducing O ".split('').map((char, index) => (
              <span
                key={index}
                className="inline-block font-intore uppercase cursor-pointer transition-all duration-1000 ease-in-out group-hover:font-poppins group-hover:normal-case"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
        </div>

      </div>

      {/* ══════════════════════════════
          RIGHT HALF
      ══════════════════════════════ */}
      <div
        className="absolute bottom-0 right-0 flex flex-col"
        style={{ top: "36px", width: "50%" }}
      >
        {/* SCROLL DOWN
            Same vertical position as CREATIVITY (~28% from top),
            right-aligned with padding matching the nav right padding */}
        <div
          className={`absolute transition-opacity duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ top: "26.5%", right: "18px" }}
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
            Aplil predicts what comes next, empowering you to anticipate events, act
            decisively, and stay ahead delivering{" "}
            <span style={{ color: "#1a0a00" }} className="font-bold"> African technology to the world.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
