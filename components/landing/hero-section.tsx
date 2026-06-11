"use client";

import { useEffect, useState } from "react";
import { AnimatedRing } from "./animated-ring";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-20">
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
      <div className="relative z-10 flex justify-between px-8 lg:px-20 text-xs font-mono text-foreground/50 mb-8">
        <span>CREATIVITY</span>
        <span>SCROLL DOWN</span>
      </div>

      {/* Main content - flex row layout */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 px-8 lg:px-20 pb-20">
        {/* Left side - Animated ring with bottom label */}
        <div className="lg:w-1/2 flex flex-col items-center lg:items-start justify-between h-full">
          <div
            className={`flex-1 flex items-center justify-center lg:justify-start transition-all duration-1000 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="w-full max-w-md">
              <AnimatedRing />
            </div>
          </div>
          
          {/* Bottom label - POWERED BY CODE */}
          <div className={`text-xs font-mono text-foreground/50 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}>
            <span>POWERED BY CODE</span>
          </div>
        </div>

        {/* Right side - Content */}
        <div className={`lg:w-1/2 flex flex-col justify-center transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          {/* Main headline - much larger */}
          <h1 className="text-7xl lg:text-8xl xl:text-9xl font-display leading-none tracking-tight text-foreground mb-8 lg:mb-12">
            Meet Optikka
          </h1>

          {/* Tagline */}
          <p className="text-base lg:text-lg xl:text-xl text-foreground/65 leading-relaxed max-w-lg font-light">
            Optikka redefines design workflows, empowering you to scale creative, protect what matters, and launch faster—unlocking your{" "}
            <span className="text-orange-500 font-semibold">revenue potential</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
