"use client";

import { useEffect, useRef, useState } from "react";

const cards = [
  {
    id: "models",
    title: "Use the best model for every task",
    description:
      "Choose between every cutting-edge model from OpenAI, Anthropic, Gemini, xAI, and more — switched automatically to match the task at hand.",
    link: "Explore models",
    visual: "models",
  },
  {
    id: "codebase",
    title: "Complete codebase understanding",
    description:
      "aplil learns how your entire stack works, no matter the scale or complexity — so every suggestion is grounded in your actual code.",
    link: "Learn about indexing",
    visual: "codebase",
  },
  {
    id: "enterprise",
    title: "Develop enduring software",
    description:
      "Trusted by teams shipping production software at scale. Enterprise-ready from day one, with the security and reliability your org demands.",
    link: "Explore enterprise",
    visual: "enterprise",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Models visual — interactive dropdown picker
// ─────────────────────────────────────────────────────────────────────────────
const MODEL_LIST = [
  { name: "aplil 0f5",     note: "Suggested" },
  { name: "aplil Reason",  note: "New" },
  { name: "aplil Flow",    note: "" },
  { name: "aplil Scout",   note: "" },
  { name: "aplil Forge",   note: "" },
  { name: "aplil Edge",    note: "" },
];

function ModelsVisual() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(true);
  const [hovered, setHovered] = useState<number | null>(null);

  // Auto-cycle through models every 1.8s to demo the animation
  useEffect(() => {
    const t = setInterval(() => {
      setSelected((prev) => {
        const next = (prev + 1) % MODEL_LIST.length;
        return next;
      });
    }, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="w-full h-full p-5 font-mono text-xs flex flex-col gap-0 overflow-hidden select-none">
      {/* Input bar */}
      <div className="flex items-center gap-2 border border-foreground/15 rounded px-3 py-2 mb-3 bg-foreground/[0.03]">
        <span className="text-foreground/35 flex-1 text-[11px] truncate">
          Ask aplil to plan or build anything
        </span>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="border border-foreground/20 rounded px-1.5 py-0.5 text-[9px] text-foreground/50">
            Agent
          </span>
          <button
            onClick={() => setOpen((o) => !o)}
            className="border border-foreground/20 rounded px-1.5 py-0.5 text-[9px] text-foreground/60 hover:border-foreground/40 hover:text-foreground/80 transition-all duration-150 flex items-center gap-0.5"
          >
            {MODEL_LIST[selected].name}
            <svg
              width="7" height="7" viewBox="0 0 7 7" fill="none"
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            >
              <path d="M1 2l2.5 2.5L6 2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Dropdown */}
      <div
        className={`border border-foreground/10 rounded overflow-hidden bg-background shadow-sm transition-all duration-300 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        {MODEL_LIST.map((m, i) => (
          <button
            key={m.name}
            onClick={() => { setSelected(i); setOpen(false); }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={`w-full flex items-center justify-between px-3 py-2 border-b border-foreground/5 last:border-0 text-left transition-colors duration-150 ${
              i === selected
                ? "bg-foreground/[0.07] text-foreground/80"
                : hovered === i
                ? "bg-foreground/[0.04] text-foreground/60"
                : "text-foreground/45"
            }`}
          >
            <span className="text-[11px]">{m.name}</span>
            <div className="flex items-center gap-2">
              {m.note && (
                <span className="text-[9px] text-foreground/30">{m.note}</span>
              )}
              {i === selected && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Codebase visual — typewriter search + animated results
// ─────────────────────────────────────────────────────────────────────────────
const QUERY = "Where are these menu label colors defined?";

const RESULT_LINES = [
  { file: "styles/tokens.css",         match: "  --menu-label-color: #1a1a1a;",    indent: 0 },
  { file: "components/Menu/index.tsx", match: "  color: var(--menu-label-color)",   indent: 0 },
  { file: "theme/dark.ts",             match: "  menuLabel: colors.zinc[900]",      indent: 0 },
];

function CodebaseVisual() {
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<"typing" | "results" | "idle">("typing");
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    // Typing phase
    if (phase === "typing") {
      if (typed < QUERY.length) {
        const t = setTimeout(() => setTyped((n) => n + 1), 38);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("results"), 400);
        return () => clearTimeout(t);
      }
    }
    // Reveal results one by one
    if (phase === "results") {
      if (visibleLines < RESULT_LINES.length) {
        const t = setTimeout(() => setVisibleLines((n) => n + 1), 320);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => {
          // Reset and loop
          setPhase("typing");
          setTyped(0);
          setVisibleLines(0);
        }, 3200);
        return () => clearTimeout(t);
      }
    }
  }, [phase, typed, visibleLines]);

  return (
    <div className="w-full h-full flex flex-col p-5 gap-3 font-mono overflow-hidden">
      {/* Search bar */}
      <div className="border border-foreground/15 rounded px-3 py-2 flex items-center gap-2 bg-foreground/[0.03] flex-shrink-0">
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="opacity-30 flex-shrink-0">
          <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.3"/>
          <path d="M7.5 7.5l2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
        <span className="text-[11px] text-foreground/55 flex-1 min-w-0">
          {QUERY.slice(0, typed)}
          {phase === "typing" && (
            <span className="inline-block w-[1px] h-[11px] bg-foreground/50 ml-px align-middle animate-pulse" />
          )}
        </span>
      </div>

      {/* Status */}
      <div className="text-[9px] text-foreground/30 uppercase tracking-widest flex-shrink-0">
        {phase === "typing" && "Ready"}
        {phase === "results" && visibleLines < RESULT_LINES.length && (
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse" />
            Grepping…
          </span>
        )}
        {phase === "results" && visibleLines === RESULT_LINES.length && (
          <span>{RESULT_LINES.length} matches found</span>
        )}
      </div>

      {/* Result lines */}
      <div className="flex flex-col gap-2 flex-1 overflow-hidden">
        {RESULT_LINES.slice(0, visibleLines).map((line, i) => (
          <div
            key={i}
            className="transition-all duration-300 animate-in fade-in slide-in-from-bottom-1"
          >
            <div className="text-[9px] text-foreground/35 mb-0.5">{line.file}</div>
            <div className="text-[10px] text-foreground/60 bg-foreground/[0.04] px-2 py-1 rounded border-l-2 border-foreground/20">
              {line.match}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Enterprise visual — checklist that fills in row by row
// ─────────────────────────────────────────────────────────────────────────────
const CHECKLIST = [
  { label: "SOC 2 Type II",  value: "✓ Certified",  ok: true  },
  { label: "ISO 27001",      value: "✓ Certified",  ok: true  },
  { label: "GDPR",           value: "✓ Compliant",  ok: true  },
  { label: "HIPAA",          value: "✓ Ready",      ok: true  },
  { label: "Uptime SLA",     value: "99.99%",       ok: true  },
  { label: "Audit logs",     value: "Enabled",      ok: false },
  { label: "SSO / SAML",     value: "Enabled",      ok: false },
];

function EnterpriseVisual() {
  const [checked, setChecked] = useState(0);

  useEffect(() => {
    if (checked >= CHECKLIST.length) {
      const t = setTimeout(() => setChecked(0), 1800);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setChecked((n) => n + 1), 420);
    return () => clearTimeout(t);
  }, [checked]);

  return (
    <div className="w-full h-full p-5 font-mono text-[10px] flex flex-col gap-0 overflow-hidden">
      <div className="text-[9px] uppercase tracking-widest text-foreground/30 mb-4 flex items-center justify-between">
        <span>Enterprise checklist</span>
        <span className="text-foreground/20">{checked}/{CHECKLIST.length}</span>
      </div>
      {CHECKLIST.map((r, i) => {
        const isChecked = i < checked;
        return (
          <div
            key={r.label}
            className={`flex items-center justify-between py-2 border-b border-foreground/6 last:border-0 transition-all duration-300 ${
              isChecked ? "opacity-100" : "opacity-30"
            }`}
          >
            {/* Row left */}
            <div className="flex items-center gap-2">
              <div
                className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isChecked
                    ? "border-foreground/50 bg-foreground/10"
                    : "border-foreground/20"
                }`}
              >
                {isChecked && (
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 4l2 2L6.5 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
              <span className="text-foreground/55">{r.label}</span>
            </div>
            {/* Badge */}
            <span
              className={`text-[9px] px-1.5 py-0.5 rounded transition-all duration-300 ${
                isChecked
                  ? "bg-foreground/10 text-foreground/70"
                  : "bg-foreground/5 text-foreground/25"
              }`}
            >
              {r.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function CardVisual({ type }: { type: string }) {
  switch (type) {
    case "models":     return <ModelsVisual />;
    case "codebase":   return <CodebaseVisual />;
    case "enterprise": return <EnterpriseVisual />;
    default:           return <ModelsVisual />;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Card
// ─────────────────────────────────────────────────────────────────────────────

function FrontierCard({
  card,
  index,
  isVisible,
}: {
  card: (typeof cards)[0];
  index: number;
  isVisible: boolean;
}) {
  return (
    <div
      className={`group flex flex-col h-full border border-foreground/10 hover:border-foreground/25 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Text on top */}
      <div className="flex flex-col p-7 gap-3 flex-shrink-0">
        <h3 className="text-base font-medium leading-snug">{card.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-mono text-foreground/55 hover:text-foreground transition-colors duration-200 mt-1 group/link"
        >
          {card.link}
          <svg
            width="12" height="12" viewBox="0 0 12 12" fill="none"
            className="group-hover/link:translate-x-0.5 transition-transform duration-200"
          >
            <path d="M2.5 6h7M6 2.5L9.5 6 6 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>

      {/* Visual — grows to fill remaining height */}
      <div className="flex-1 min-h-[280px] border-t border-foreground/10 bg-foreground/[0.02] overflow-hidden">
        <CardVisual type={card.visual} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Section
// ─────────────────────────────────────────────────────────────────────────────

export function FrontierSection() {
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
    <section ref={sectionRef} className="relative py-24 lg:py-32 border-b border-foreground/10">
      <div className="w-full px-3 lg:px-4">
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <h2
            className={`text-3xl lg:text-4xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Stay on the frontier
          </h2>
        </div>

        {/* 3-column cards — equal height via grid rows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-foreground/10 md:grid-rows-1">
          {cards.map((card, index) => (
            <div key={card.id} className="bg-background flex">
              <FrontierCard card={card} index={index} isVisible={isVisible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
