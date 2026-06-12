"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "ABILITIES", href: "#abilities" },
  { name: "HOW IT WORKS", href: "#how-it-works" },
  { name: "STAY CONNECTED", href: "#stay-connected" },
];

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed z-50 top-0 left-0 right-0 border-b border-foreground/15">
      <nav className="bg-background h-12">

        {/* ── Desktop ──
            4-column grid matching the reference proportions:
            col1 (logo ~15%) | col2 (ABILITIES ~35%) | col3 (HOW IT WORKS ~25%) | col4 (STAY CONNECTED ~25%)
            The border between col2/col3 aligns with the hero vertical center line (50%).
            col1+col2 = ~50%, col3+col4 = ~50%  →  "2fr 3fr" left, "2fr 2fr" right won't be exact.
            Simplest: logo=1fr, ABILITIES=2.3fr, HOW IT WORKS=1.7fr, STAY CONNECTED=1.7fr
            which gives logo≈14.6%, ABILITIES≈33.5%, HOW IT WORKS≈24.8%, STAY CONNECTED≈24.8%
            logo+ABILITIES ≈ 48% — close enough to 50% given text padding.
            We use border-r on col1, col2, col3 to create the vertical dividers.
        */}
        <div
          className="hidden lg:grid h-full w-full"
          style={{ gridTemplateColumns: "1fr 2.3fr 1.7fr 1.7fr" }}
        >
          {/* Col 1 — Logo */}
          <div className="flex items-center pl-3 pr-5 border-r border-foreground/15 h-full">
            <a href="#" className="flex items-center gap-1.5">
              <span className="text-[11px] font-mono font-semibold tracking-[0.08em] text-foreground">
                aplil
              </span>
              {/* Circular icon matching reference — small, subtle */}
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" className="opacity-50 flex-shrink-0">
                <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="0.8"/>
                <path
                  d="M3.5 5.5h4M6 4.5L7 5.5 6 6.5"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Col 2 — ABILITIES */}
          <div className="flex items-center px-8 border-r border-foreground/15 h-full">
            <a
              href="#abilities"
              className="text-[9px] font-mono tracking-[0.18em] text-foreground/35 hover:text-foreground/70 transition-colors duration-300"
            >
              ABILITIES
            </a>
          </div>

          {/* Col 3 — HOW IT WORKS */}
          <div className="flex items-center px-8 border-r border-foreground/15 h-full">
            <a
              href="#how-it-works"
              className="text-[9px] font-mono tracking-[0.18em] text-foreground/35 hover:text-foreground/70 transition-colors duration-300"
            >
              HOW IT WORKS
            </a>
          </div>

          {/* Col 4 — STAY CONNECTED, right-aligned */}
          <div className="flex items-center justify-end pr-4 h-full">
            <a
              href="#stay-connected"
              className="text-[9px] font-mono tracking-[0.18em] text-foreground/35 hover:text-foreground/70 transition-colors duration-300"
            >
              STAY CONNECTED
            </a>
          </div>
        </div>

        {/* ── Mobile ── */}
        <div className="flex lg:hidden items-center justify-between px-6 h-full">
          <a href="#" className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-semibold tracking-[0.2em] text-foreground">
              aplil
            </span>
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 48 }}
      >
        <div className="flex flex-col px-8 pt-12 gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-xl font-mono text-foreground transition-all duration-500 ${
                isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
