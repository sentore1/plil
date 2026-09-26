"use client";

import { useEffect, useState, useRef } from "react";
import { Shield, Lock, Eye, FileCheck, Server, Key, AlertTriangle, RefreshCw, Globe, Database, Cpu, Activity } from "lucide-react";

const colLeft = [
  { icon: Shield,        title: "SOC 2 Type II",            description: "Independently audited security controls with continuous monitoring." },
  { icon: Lock,          title: "End-to-end encryption",    description: "AES-256 encryption for data at rest and TLS 1.3 in transit." },
  { icon: Eye,           title: "Zero-trust architecture",  description: "Every request is authenticated and authorized. No exceptions." },
  { icon: FileCheck,     title: "GDPR & HIPAA",             description: "Full compliance with data protection and healthcare regulations." },
  { icon: Server,        title: "Infrastructure isolation", description: "Every tenant runs in a fully isolated environment by default." },
  { icon: Key,           title: "Secret management",        description: "Secrets are encrypted, rotated, and never stored in plaintext." },
  { icon: AlertTriangle, title: "Threat detection",         description: "Real-time anomaly detection across all access and API patterns." },
  { icon: RefreshCw,     title: "Automatic key rotation",   description: "Cryptographic keys are rotated automatically on a set schedule." },
];

const colRight = [
  { icon: Globe,     title: "DDoS protection",       description: "Always-on mitigation at the network edge for all traffic." },
  { icon: Database,  title: "Immutable audit logs",  description: "Tamper-proof logs retained for 12 months with export support." },
  { icon: Cpu,       title: "Secure enclaves",       description: "Sensitive workloads run inside hardware-level trusted execution environments." },
  { icon: Activity,  title: "Uptime SLA",            description: "99.99% availability guaranteed with financial-backed SLA." },
  { icon: Lock,      title: "SSO & MFA",             description: "SAML 2.0, OIDC, and hardware key support out of the box." },
  { icon: Shield,    title: "Penetration testing",   description: "Regular third-party pen tests with published reports." },
  { icon: Eye,       title: "Session recording",     description: "Optional session capture for compliance and audit workflows." },
  { icon: FileCheck, title: "Data residency",        description: "Choose your region — data never leaves your chosen geography." },
];

const certifications = ["SOC 2", "ISO 27001", "HIPAA", "GDPR", "CCPA"];

export function SecuritySection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef   = useRef<HTMLElement>(null);
  const leftColRef   = useRef<HTMLDivElement>(null);
  const rightColRef  = useRef<HTMLDivElement>(null);

  // Intersection observer for fade-in
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Parallax scroll: left col goes DOWN, right col goes UP
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect    = sectionRef.current.getBoundingClientRect();
      const winH    = window.innerHeight;
      // progress: 0 when section top hits bottom of viewport, 1 when section bottom hits top
      const total   = rect.height + winH;
      const elapsed = winH - rect.top;
      const progress = Math.min(Math.max(elapsed / total, 0), 1);
      const range   = 220; // px to travel

      if (leftColRef.current)  leftColRef.current.style.transform  = `translateY(${(progress - 0.5) *  range}px)`;
      if (rightColRef.current) rightColRef.current.style.transform = `translateY(${(progress - 0.5) * -range}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="security" ref={sectionRef} className="relative py-24 lg:py-32 bg-foreground/[0.02] overflow-hidden">
      <div className="w-full px-3 lg:px-4">
        {/* Top row - Dual titles */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16 lg:mb-20">
          {/* Left title - Original style */}
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              Trust is
              <br />
              <span className="text-muted-foreground">non-negotiable.</span>
            </h2>
          </div>
          
          {/* Right title - Intore font duplicate */}
          <div className={`text-right transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <h3 className="text-3xl lg:text-5xl font-intore uppercase tracking-tight font-bold">
              TRUST IS
              <br />
              <span className="text-muted-foreground">NON-NEGOTIABLE.</span>
            </h3>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: Content */}
          <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              Security
            </span>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Enterprise-grade security isn&apos;t optional. It&apos;s built into every layer
              of our platform, from infrastructure to application.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {certifications.map((cert, i) => (
                <span
                  key={cert}
                  className={`px-2.5 py-1 border border-foreground/10 text-xs font-mono transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${i * 50 + 200}ms` }}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Two parallax columns */}
          <div className="grid grid-cols-2 gap-0 overflow-hidden" style={{ maxHeight: "480px" }}>

            {/* Column 1 — scrolls DOWN on page scroll */}
            <div ref={leftColRef} className="flex flex-col gap-0 will-change-transform" style={{ transition: "transform 0.15s cubic-bezier(0.25,0.1,0.25,1)" }}>
              {colLeft.map((f, i) => (
                <div
                  key={f.title}
                  className={`p-5 border border-foreground/10 hover:border-foreground/20 transition-all duration-500 group ${isVisible ? "opacity-100" : "opacity-0"}`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <f.icon className="w-4 h-4 shrink-0 mt-0.5 text-foreground/50" />
                    <div>
                      <h3 className="text-sm font-medium mb-0.5">{f.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Column 2 — scrolls UP on page scroll */}
            <div ref={rightColRef} className="flex flex-col gap-0 will-change-transform mt-10" style={{ transition: "transform 0.15s cubic-bezier(0.25,0.1,0.25,1)" }}>
              {colRight.map((f, i) => (
                <div
                  key={f.title}
                  className={`p-5 border border-foreground/10 hover:border-foreground/20 transition-all duration-500 group ${isVisible ? "opacity-100" : "opacity-0"}`}
                  style={{ transitionDelay: `${i * 60 + 150}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <f.icon className="w-4 h-4 shrink-0 mt-0.5 text-foreground/50" />
                    <div>
                      <h3 className="text-sm font-medium mb-0.5">{f.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
