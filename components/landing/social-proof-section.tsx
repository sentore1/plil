"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    num: "01",
    quote:
      "aplil has been an exceptional partner, bringing speed, quality, and technical excellence to every deployment. It's the first platform our team actually enjoys working with.",
    author: "Anton Boner",
    role: "Co-Founder of Screenloop",
  },
  {
    num: "02",
    quote:
      "aplil led the development of our new infrastructure, updating all our pipelines and migrating from legacy systems. The team was fantastic at working through different stages of feedback, capturing all our requirements from engineering, product, and ops.",
    author: "Shay Powerdy",
    role: "Director of Marketing, Layer",
    long: true,
  },
  {
    num: "03",
    quote:
      "Beyond just delivering great developer tooling, they were true collaborators who took the time to understand our community and mission. The end result perfectly captures our spirit — technical yet approachable.",
    author: "Qingyun Wu",
    role: "Founder of AG2 (formerly AutoGen)",
  },
];

const logos: string[] = [
  "Cisco", "Webex", "AG2", "Layer", "NPC Labs", "IO.NET",
  "Instanto", "Doconomy", "Screenloop", "Framer", "Ozone", "Brainbase",
];

export function SocialProofSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 border-b border-foreground/10">
      <div className="w-full px-3 lg:px-4">

        {/* ── Heading ── */}
        <div className="mb-12 lg:mb-16">
          <h2
            className={`text-5xl lg:text-7xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Testimonials
          </h2>
        </div>

        {/* ── Quote cards row ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-foreground/10 mb-px">
          {testimonials.map((t, i) => (
            <div
              key={t.num}
              className={`bg-background flex flex-col justify-between p-8 lg:p-10 min-h-[320px] transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex flex-col gap-6">
                <span className="font-mono text-xs text-foreground/30">{t.num}</span>
                <p
                  className={`leading-relaxed text-foreground/80 ${
                    t.long ? "text-sm" : "text-base"
                  }`}
                >
                  {t.quote}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-foreground/8">
                <p className="text-xs font-mono text-foreground/60 uppercase tracking-wider">
                  {t.author}
                </p>
                <p className="text-xs font-mono text-foreground/30 uppercase tracking-wider mt-0.5">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Logo grid — two rows of 6 ── */}
        <div className="mt-20 lg:mt-28 pt-16 lg:pt-20 border-t border-foreground/10">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-px bg-foreground/10">
            {logos.map((logo, i) => (
              <div
                key={logo}
                className={`bg-background flex items-center justify-center h-20 lg:h-24 transition-all duration-500 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: `${300 + i * 40}ms` }}
              >
                <span className="font-display text-base lg:text-lg text-foreground/35 hover:text-foreground/70 transition-colors duration-300 select-none">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
