"use client";

import { useEffect, useState, useRef } from "react";

const integrations = [
  { name: "GitHub", category: "Version Control" },
  { name: "Slack", category: "Communication" },
  { name: "Stripe", category: "Payments" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "AWS", category: "Cloud" },
  { name: "MongoDB", category: "Database" },
  { name: "Vercel", category: "Hosting" },
  { name: "Figma", category: "Design" },
  { name: "Linear", category: "Project Management" },
  { name: "Notion", category: "Documentation" },
  { name: "OpenAI", category: "AI/ML" },
];

export function IntegrationsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="integrations" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="w-full px-3 lg:px-4">
        {/* Header - Two Column Layout */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16 lg:mb-24 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Left Column - Text Content */}
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Integrations
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
              Works with everything
              <br />
              you already use.
            </h2>
            <p className="text-xl text-muted-foreground">
              200+ pre-built integrations. Connect your entire stack in minutes.
            </p>
          </div>

          {/* Right Column - Integration Grid Preview */}
          <div className="relative flex items-center justify-end">
            <div className="grid grid-cols-3 gap-3 w-full max-w-md">
              {["Slack", "GitHub", "Stripe", "AWS", "Figma", "Notion"].map((name, i) => (
                <div
                  key={name}
                  className="aspect-square border border-foreground/10 rounded-lg bg-foreground/[0.02] flex items-center justify-center text-sm font-medium text-foreground/50 hover:text-foreground/80 hover:border-foreground/20 transition-all duration-300"
                  style={{ 
                    animationDelay: `${i * 0.1}s`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.6s ease ${i * 0.1}s`
                  }}
                >
                  {name}
                </div>
              ))}
            </div>
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background/20 pointer-events-none" />
          </div>
        </div>

      </div>
      
      {/* Full-width marquees outside container */}
      <div className="w-full mb-1">
        <div className="flex gap-1 marquee">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-1 shrink-0">
              {integrations.map((integration) => (
                <div
                  key={`${integration.name}-${setIndex}`}
                  className="shrink-0 w-38 h-36 border border-foreground/10 hover:border-foreground/30 hover:bg-foreground/[0.02] transition-all duration-300 group flex items-center justify-center"
                >
                  <div className="text-base font-medium group-hover:translate-x-1 transition-transform">
                    {integration.name}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Reverse marquee */}
      <div className="w-full">
        <div className="flex gap-1 marquee-reverse">
          {[...Array(2)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-1 shrink-0">
              {[...integrations].reverse().map((integration) => (
                <div
                  key={`${integration.name}-reverse-${setIndex}`}
                  className="shrink-0 w-38 h-36 border border-foreground/10 hover:border-foreground/30 hover:bg-foreground/[0.02] transition-all duration-300 group flex items-center justify-center"
                >
                  <div className="text-base font-medium group-hover:translate-x-1 transition-transform">
                    {integration.name}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
