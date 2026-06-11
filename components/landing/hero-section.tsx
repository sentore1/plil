"use client";

import { useEffect, useState } from "react";
import { AnimatedRing } from "./animated-ring";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24 pb-12">
      {/* Subtle grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{
              top: `${12.5 * (i + 1)}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground/10"
            style={{
              left: `${8.33 * (i + 1)}%`,
              top: 0,
              bottom: 0,
            }}
          />
        ))}
      </div>

      {/* Top labels */}
      <div className="relative z-10 flex justify-between px-8 lg:px-16 text-xs font-mono text-foreground/50 mb-12">
        <span>CREATIVITY</span>
        <div></div>
        <span>SCROLL DOWN</span>
      </div>

      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-12 px-8 lg:px-16 max-w-[1400px] mx-auto w-full">
        {/* Left side - Animated ring */}
        <div
          className={`flex-1 flex items-center justify-center lg:justify-start transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <AnimatedRing />
        </div>

        {/* Center/Right - Content */}
        <div className="flex-1 flex flex-col justify-center">
          {/* Main headline */}
          <h1
            className={`text-6xl lg:text-7xl xl:text-8xl font-display leading-tight tracking-tight mb-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block text-foreground">Meet Optikka</span>
          </h1>

          {/* Tagline */}
          <p
            className={`text-lg lg:text-xl text-foreground/70 leading-relaxed max-w-2xl transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Optikka redefines design workflows, empowering you to scale creative, protect what matters, and launch faster—unlocking your{" "}
            <span className="text-orange-500 font-semibold">revenue potential</span>.
          </p>
        </div>
      </div>

      {/* Bottom label - POWERED BY CODE */}
      <div className="relative z-10 flex justify-start px-8 lg:px-16 text-xs font-mono text-foreground/50 mt-8">
        <div className="flex flex-col gap-1">
          <span>POWERED BY CODE</span>
        </div>
      </div>
    </section>
  );
}
