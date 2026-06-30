"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    num: "01",
    quote:
      "aplil has been an exceptional partner, bringing speed, quality, and technical excellence to every deployment. It's the first platform our team actually enjoys working with.",
    author: "ANTON BONER",
    role: "CO-FOUNDER OF SCREENLOOP",
  },
  {
    num: "02",
    quote:
      "aplil led the development of our new infrastructure, updating all our pipelines and migrating from legacy systems. The team was fantastic at working through different stages of feedback, capturing all our requirements from engineering, product, and ops.",
    author: "SHAY POWERDY",
    role: "DIRECTOR OF MARKETING, LAYER",
  },
  {
    num: "03",
    quote:
      "Beyond just delivering great developer tooling, they were true collaborators who took the time to understand our community and mission. The end result perfectly captures our spirit — technical yet approachable.",
    author: "QINGYUN WU",
    role: "FOUNDER OF AG2 (FORMERLY AUTOGEN)",
  },
  {
    num: "04",
    quote:
      "Switching to aplil cut our release cycle in half. The observability tools alone saved us weeks of debugging time. It's infrastructure that finally gets out of the way.",
    author: "PRIYA NALLAN",
    role: "VP ENGINEERING, DOCONOMY",
  },
  {
    num: "05",
    quote:
      "The DX is unreal. Our engineers stopped complaining about deploys overnight. aplil just works, and when something needs attention, the tooling surfaces it immediately.",
    author: "MARCO FERREIRA",
    role: "CTO, BRAINBASE",
  },
  {
    num: "06",
    quote:
      "We evaluated five platforms before choosing aplil. None of the others came close on reliability or support. Within a month we'd migrated our entire stack with zero incidents.",
    author: "SARAH OKAFOR",
    role: "HEAD OF PLATFORM, NPC LABS",
  },
];

const LOGOS_ROW1 = ["Cisco", "Webex", "AG2", "Layer", "NPC Labs", "IO.NET"];
const LOGOS_ROW2 = ["Instanto", "Doconomy", "Screenloop", "Framer", "Ozone", "Brainbase"];

const PAGE_SIZE = 3;
const TOTAL_PAGES = Math.ceil(TESTIMONIALS.length / PAGE_SIZE);

export function TestimonialsSection() {
  const [page, setPage] = useState(0);

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(TOTAL_PAGES - 1, p + 1));

  const visible = TESTIMONIALS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="py-16 lg:py-24 border-t border-foreground/10">
      <div className="w-full px-3 lg:px-4">

        {/* Header row */}
        <div className="flex items-start justify-between mb-8">
          <h2 className="font-display text-5xl lg:text-6xl tracking-tight">
            Testimonials
          </h2>
          <div className="flex gap-2 mt-2">
            <button
              onClick={prev}
              disabled={page === 0}
              className="w-9 h-9 border border-foreground/20 flex items-center justify-center hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              disabled={page === TOTAL_PAGES - 1}
              className="w-9 h-9 border border-foreground/20 flex items-center justify-center hover:bg-foreground/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Testimonial cards — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-foreground/10">
          {visible.map((t) => (
            <div
              key={t.num}
              className="border-b border-r border-foreground/10 p-8 flex flex-col justify-between"
              style={{ minHeight: "420px" }}
            >
              {/* Number */}
              <div className="flex flex-col flex-1">
                <span className="font-mono text-[10px] tracking-widest text-foreground/30 mb-10 block">
                  {t.num}
                </span>
                {/* Quote — vertically centered in the space */}
                <div className="flex-1 flex items-center">
                  <p className="text-[13px] leading-relaxed text-foreground/70">
                    {t.quote}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logo grid — row 1 */}
        <div className="grid grid-cols-3 md:grid-cols-6 border-l border-foreground/10">
          {LOGOS_ROW1.map((name) => (
            <div
              key={name}
              className="border-b border-r border-foreground/10 h-32 flex items-center justify-center"
            >
              <span className="font-sans text-sm text-foreground/50 tracking-wide">
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Logo grid — row 2 */}
        <div className="grid grid-cols-3 md:grid-cols-6 border-l border-foreground/10">
          {LOGOS_ROW2.map((name) => (
            <div
              key={name}
              className="border-b border-r border-foreground/10 h-32 flex items-center justify-center"
            >
              <span className="font-sans text-sm text-foreground/50 tracking-wide">
                {name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
