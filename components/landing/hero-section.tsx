"use client";

import { useEffect, useState } from "react";
import { AnimatedRing } from "./animated-ring";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex overflow-hidden pt-12">
      {/* Subtle grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-15">
        {[...Array(12)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{
              top: `${8.33 * (i + 1)}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
      </div>

      {/* Vertical center dividing line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-foreground/20 pointer-events-none" />

      {/* LEFT SIDE - Ring and Heading */}
      <div className="relative z-10 w-1/2 flex flex-col items-start justify-between px-8 lg:px-16 py-16">
        {/* Top left labels */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-mono text-foreground/50 tracking-widest">CREATIVITY</span>
          <span className="text-[10px] font-mono text-foreground/50 tracking-widest">POWERED BY CODE</span>
        </div>

        {/* Center section with ring and heading */}
        <div className="flex-1 flex flex-col items-start justify-center gap-6 w-full">
          {/* Animated Ring */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="w-80 h-80">
              <AnimatedRing />
            </div>
          </div>

          {/* Meet Optikka Heading */}
          <h1
            className={`text-6xl lg:text-6xl xl:text-7xl font-display leading-tight tracking-tight text-foreground transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Meet<br />Optikka
          </h1>
        </div>
      </div>

      {/* RIGHT SIDE - Description Text */}
      <div className="relative z-10 w-1/2 flex flex-col items-end justify-between px-8 lg:px-16 py-16">
        {/* Top right label */}
        <div className="text-right">
          <span className="text-[10px] font-mono text-foreground/50 tracking-widest">SCROLL DOWN</span>
        </div>

        {/* Center text content */}
        <div
          className={`flex-1 flex items-start lg:items-center justify-center transition-all duration-1000 delay-300 pt-12 lg:pt-0 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm lg:text-base text-foreground/65 leading-relaxed max-w-sm font-light">
            Optikka redefines design workflows, empowering you to scale creative, protect what matters, and launch faster—unlocking your{" "}
            <span className="text-orange-500 font-semibold">revenue potential</span>.
          </p>
        </div>

        <div></div>
      </div>
    </section>
  );
}
