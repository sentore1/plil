"use client";

import { useEffect, useState, useRef } from "react";
import { TrendingUp, TrendingDown, Activity, Globe, Zap, Shield } from "lucide-react";

function AnimatedCounter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, hasAnimated]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

// Sparkline bar chart
function Sparkline({ bars, color = "bg-foreground" }: { bars: number[]; color?: string }) {
  const max = Math.max(...bars);
  return (
    <div className="flex items-end gap-0.5 h-8">
      {bars.map((v, i) => (
        <div
          key={i}
          className={`w-1 rounded-sm ${color} transition-all duration-300`}
          style={{ height: `${(v / max) * 100}%`, opacity: i === bars.length - 1 ? 1 : 0.3 + (i / bars.length) * 0.5 }}
        />
      ))}
    </div>
  );
}

const metrics = [
  {
    icon: Activity,
    value: 2847392,
    suffix: "",
    prefix: "",
    label: "API requests today",
    description: "Across all regions",
    trend: +12.4,
    bars: [40, 55, 45, 60, 52, 70, 65, 80, 72, 90, 85, 100],
    color: "bg-foreground/40",
  },
  {
    icon: Shield,
    value: 99,
    suffix: ".99%",
    prefix: "",
    label: "Uptime this quarter",
    description: "Zero critical incidents",
    trend: +0.01,
    bars: [95, 100, 98, 100, 100, 99, 100, 100, 98, 100, 100, 100],
    color: "bg-foreground/40",
  },
  {
    icon: Zap,
    value: 23,
    suffix: "ms",
    prefix: "",
    label: "Average response time",
    description: "p99 latency globally",
    trend: -8.2,
    bars: [60, 50, 45, 55, 40, 35, 30, 28, 25, 24, 23, 23],
    color: "bg-foreground/40",
  },
  {
    icon: Globe,
    value: 184,
    suffix: "",
    prefix: "",
    label: "Countries served",
    description: "6 continents covered",
    trend: +3,
    bars: [100, 110, 120, 130, 140, 150, 158, 165, 170, 175, 180, 184],
    color: "bg-foreground/40",
  },
];

export function MetricsSection() {
  const [time, setTime] = useState<Date | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="studio" ref={sectionRef} className="relative py-24 lg:py-32 border-y border-foreground/10">
      <div className="w-full px-3 lg:px-4">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Live metrics
            </span>
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Performance you
              <br />
              can measure.
            </h2>
          </div>
          <div className="flex items-center gap-3 font-mono text-sm text-muted-foreground border border-foreground/10 rounded-full px-4 py-2 w-fit">
            <span className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse" />
            <span className="text-foreground">Live</span>
            <span className="text-foreground/30">|</span>
            <span>{time ? time.toLocaleTimeString() : "--:--:--"}</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const isPositiveTrend = metric.label === "Average response time"
              ? metric.trend < 0   // lower is better for latency
              : metric.trend > 0;

            return (
              <div
                key={metric.label}
                className={`group relative rounded-none border border-foreground/10 bg-background p-4 flex flex-col gap-2 overflow-hidden transition-all duration-700 hover:border-foreground/20 hover:shadow-sm ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Top row: icon + trend */}
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-foreground/5 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono px-2 py-1 rounded-full bg-foreground/5 text-muted-foreground">
                    {isPositiveTrend
                      ? <TrendingUp className="w-3 h-3" />
                      : <TrendingDown className="w-3 h-3" />
                    }
                    {Math.abs(metric.trend)}%
                  </div>
                </div>

                {/* Value */}
                <div className="text-3xl lg:text-4xl font-display tracking-tight">
                  <AnimatedCounter
                    end={metric.value}
                    suffix={metric.suffix}
                    prefix={metric.prefix}
                  />
                </div>

                {/* Label + description + Sparkline */}
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <div className="text-sm font-medium">{metric.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{metric.description}</div>
                  </div>
                  <div className="shrink-0">
                    <Sparkline bars={metric.bars} color={metric.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
