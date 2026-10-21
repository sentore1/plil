"use client";

import { useEffect, useState, useRef } from "react";

const locations = [
  { city: "San Francisco", region: "US West", latency: "12ms" },
  { city: "New York", region: "US East", latency: "18ms" },
  { city: "London", region: "Europe", latency: "24ms" },
  { city: "Tokyo", region: "Asia Pacific", latency: "32ms" },
  { city: "Sydney", region: "Oceania", latency: "45ms" },
  { city: "Sao Paulo", region: "South America", latency: "38ms" },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLocation, setActiveLocation] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLocation((prev) => (prev + 1) % locations.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="w-full px-3 lg:px-4">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Infrastructure
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Lightning-fast,
              <br />
              everywhere.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Predict once, serve globally. Our intelligent edge network powers 17 strategic data centers 
              across 6 continents, ensuring blazing-fast sub-50ms response times for 99% of users worldwide.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">17+</div>
                <div className="text-sm text-muted-foreground">Edge locations</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">99.99%</div>
                <div className="text-sm text-muted-foreground">Guaranteed uptime</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">&lt;50ms</div>
                <div className="text-sm text-muted-foreground">Avg. response time</div>
              </div>
            </div>
          </div>

          {/* Right: Location list */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Live Status</span>
              <span className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                All operational
              </span>
            </div>

            {/* Locations */}
            <div className="divide-y divide-foreground/5">
              {locations.map((location, index) => {
                const maxLatency = 50;
                const pct = Math.min((parseInt(location.latency) / maxLatency) * 100, 100);
                const isActive = activeLocation === index;
                return (
                  <div
                    key={location.city}
                    className={`py-4 flex items-center justify-between gap-4 transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-1 h-1 rounded-full flex-shrink-0 transition-colors duration-300 ${isActive ? "bg-foreground" : "bg-foreground/30"}`} />
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">{location.city}</div>
                        <div className="text-xs text-muted-foreground">{location.region}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <div className="w-24 h-px bg-foreground/10 relative overflow-hidden">
                        <div
                          className="absolute left-0 top-0 h-full bg-foreground/40 transition-all duration-700"
                          style={{ width: isActive ? `${pct}%` : "0%" }}
                        />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground w-8 text-right">{location.latency}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
