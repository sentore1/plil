"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    number: "01",
    title: "Instant Deployment",
    description: "Push to production in seconds. Our edge network ensures your applications load instantly, anywhere in the world.",
    visual: "deploy",
  },
  {
    number: "02",
    title: "AI-Native Workflows",
    description: "Build intelligent applications with built-in AI capabilities. From inference to training, everything scales automatically.",
    visual: "ai",
  },
  {
    number: "03",
    title: "Real-time Collaboration",
    description: "Work together seamlessly. Live preview, instant feedback, and version control that actually makes sense.",
    visual: "collab",
  },
  {
    number: "04",
    title: "Enterprise Security",
    description: "Bank-grade encryption, SOC 2 compliance, and granular access controls. Your data stays yours.",
    visual: "security",
  },
];

// ─────────────────────────────────────────────────────────────
// 01  Deploy terminal
// ─────────────────────────────────────────────────────────────
function DeployVisual() {
  const allLines = [
    { text: "$ git push origin main",      highlight: false },
    { text: "▸  Resolving dependencies…",  highlight: false },
    { text: "▸  Building image…",          highlight: false },
    { text: "▸  Running 42 tests…",        highlight: false },
    { text: "▸  Deploying to 12 regions…", highlight: false },
    { text: "✓  Live in 2.3s",             highlight: true  },
  ];

  const [visibleCount, setVisibleCount] = useState(0);
  const [phase, setPhase] = useState<"typing"|"reset">("typing");

  useEffect(() => {
    if (phase === "typing") {
      if (visibleCount < allLines.length) {
        const t = setTimeout(() => setVisibleCount(v => v + 1), visibleCount === 0 ? 200 : 420);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("reset"), 2800);
        return () => clearTimeout(t);
      }
    }
    if (phase === "reset") {
      const t = setTimeout(() => { setVisibleCount(0); setPhase("typing"); }, 400);
      return () => clearTimeout(t);
    }
  }, [phase, visibleCount, allLines.length]);

  return (
    <div className="w-full h-full border border-foreground/10 bg-foreground/[0.03] overflow-hidden font-mono text-xs flex flex-col">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-foreground/10 shrink-0">
        <span className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
        <span className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
        <span className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
        <span className="ml-3 text-muted-foreground">deploy.sh</span>
        <span className="ml-auto text-foreground/25 text-[10px]">edge · 12 regions</span>
      </div>
      <div className="flex-1 p-4 space-y-2 overflow-hidden">
        {allLines.map((line, i) => (
          <div key={i} className={`transition-all duration-300 ${i < visibleCount ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"} ${line.highlight ? "text-foreground font-medium" : "text-muted-foreground"}`}>
            {line.text}
            {i === visibleCount - 1 && phase === "typing" && visibleCount < allLines.length && (
              <span className="inline-block w-1.5 h-3 bg-foreground/50 ml-1 align-middle animate-pulse" />
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 02  AI forecast chart (canvas, self-drawing)
// ─────────────────────────────────────────────────────────────
function AIVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DPR = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width  = W * DPR;
    canvas.height = H * DPR;
    ctx.scale(DPR, DPR);

    const pad = { l: 32, r: 20, t: 16, b: 24 };
    const cw = W - pad.l - pad.r;
    const ch = H - pad.t - pad.b;

    const pastRaw:     [number,number][] = [[0,.82],[.08,.74],[.15,.79],[.24,.60],[.33,.65],[.42,.50],[.52,.54],[.60,.44],[.67,.40]];
    const forecastRaw: [number,number][] = [[.67,.40],[.75,.30],[.84,.22],[.92,.16],[1,.10]];
    const upperRaw:    [number,number][] = [[.67,.40],[.75,.20],[.84,.10],[.92,.05],[1,.02]];
    const lowerRaw:    [number,number][] = [[.67,.40],[.75,.42],[.84,.38],[.92,.34],[1,.28]];

    const toC = ([nx,ny]:[number,number]):[number,number] => [pad.l+nx*cw, pad.t+ny*ch];

    const sample = (pts:[number,number][], t:number):[number,number][] => {
      if (t<=0) return [];
      const n = pts.length-1;
      const ci = Math.floor(t*n);
      const fr = t*n - ci;
      const out = pts.slice(0,ci+1).map(toC);
      if (ci<pts.length-1) { const a=pts[ci],b=pts[ci+1]; out.push(toC([a[0]+(b[0]-a[0])*fr, a[1]+(b[1]-a[1])*fr])); }
      return out;
    };

    const line = (pts:[number,number][], op:number, w:number, dash:number[]=[]) => {
      if (pts.length<2) return;
      ctx.save(); ctx.globalAlpha=op; ctx.strokeStyle="#000"; ctx.lineWidth=w;
      ctx.lineJoin="round"; ctx.lineCap="round"; ctx.setLineDash(dash);
      ctx.beginPath(); pts.forEach(([x,y],i)=>i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)); ctx.stroke(); ctx.restore();
    };

    const band = (up:[number,number][], lo:[number,number][], op:number) => {
      if (up.length<2) return;
      ctx.save(); ctx.globalAlpha=op; ctx.fillStyle="#000";
      ctx.beginPath(); up.forEach(([x,y],i)=>i===0?ctx.moveTo(x,y):ctx.lineTo(x,y));
      [...lo].reverse().forEach(([x,y])=>ctx.lineTo(x,y)); ctx.closePath(); ctx.fill(); ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0,0,W,H);
      // grid
      ctx.save(); ctx.globalAlpha=.05; ctx.strokeStyle="#000"; ctx.lineWidth=1;
      [.25,.5,.75,1].forEach(t=>{const y=pad.t+t*ch; ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(pad.l+cw,y); ctx.stroke();});
      ctx.restore();
      // Y labels
      ctx.save(); ctx.globalAlpha=.3; ctx.fillStyle="#000"; ctx.font="9px monospace"; ctx.textAlign="right";
      [["High",0],["Mid",.5],["Low",1]].forEach(([l,t])=>ctx.fillText(l as string,pad.l-4,pad.t+(t as number)*ch+3));
      ctx.restore();
      // X labels
      ctx.save(); ctx.globalAlpha=.3; ctx.fillStyle="#000"; ctx.font="9px monospace"; ctx.textAlign="center";
      ["Jan","Mar","May","Jul","Sep","Nov"].forEach((m,i)=>ctx.fillText(m,pad.l+(i/5)*cw,pad.t+ch+14));
      ctx.restore();

      const p = progressRef.current;
      const hT = Math.min(p,1), fT = Math.max(0,p-1);
      const hPts = sample(pastRaw,hT);
      line(hPts,.65,1.5);
      if (fT>0) { band(sample(upperRaw,fT),sample(lowerRaw,fT),.06); }
      line(sample(forecastRaw,fT),.85,1.5,[5,3]);

      if (hT>=1) {
        const dx=pad.l+.67*cw;
        ctx.save(); ctx.globalAlpha=.15; ctx.strokeStyle="#000"; ctx.lineWidth=1; ctx.setLineDash([3,3]);
        ctx.beginPath(); ctx.moveTo(dx,pad.t); ctx.lineTo(dx,pad.t+ch); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.globalAlpha=.35; ctx.fillStyle="#000"; ctx.font="8px monospace"; ctx.textAlign="left";
        ctx.fillText("forecast →",dx+4,pad.t+10); ctx.restore();
      }

      if (hPts.length>0) {
        const [ex,ey]=hPts[hPts.length-1];
        ctx.save(); ctx.globalAlpha=.9; ctx.fillStyle="#000";
        ctx.beginPath(); ctx.arc(ex,ey,3.5,0,Math.PI*2); ctx.fill(); ctx.restore();
        const pr=6+Math.sin(Date.now()/300)*2;
        ctx.save(); ctx.globalAlpha=.2+Math.sin(Date.now()/300)*.1; ctx.strokeStyle="#000"; ctx.lineWidth=1;
        ctx.beginPath(); ctx.arc(ex,ey,pr,0,Math.PI*2); ctx.stroke(); ctx.restore();
      }

      progressRef.current += .004;
      if (progressRef.current>2.4) progressRef.current=0;
      frameRef.current = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div className="w-full h-full border border-foreground/10 bg-foreground/[0.03] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-foreground/10 shrink-0">
        <span className="text-xs font-intore uppercase text-muted-foreground">growth_forecast.model</span>
        <span className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse" />
          AI · running
        </span>
      </div>
      <div className="flex-1 relative">
        <canvas ref={canvasRef} className="w-full h-full" style={{ display:"block" }} />
      </div>
      <div className="flex items-center gap-4 px-4 pb-3 pt-1 font-mono text-[10px] text-muted-foreground shrink-0">
        <span className="flex items-center gap-1.5"><span className="w-4 h-px bg-foreground/60 inline-block" />Historical</span>
        <span className="flex items-center gap-1.5">
          <svg width="16" height="4" className="inline-block"><line x1="0" y1="2" x2="16" y2="2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 2"/></svg>
          AI Forecast
        </span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm bg-foreground/10 inline-block" />Confidence</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 03  AI Insight cards — cycling business decisions
// ─────────────────────────────────────────────────────────────
function CollabVisual() {
  const insights = [
    { label: "Revenue forecast",  value: "$2.4M",  delta: "+18%",  sub: "Q3 · vs last year",     tag: "GROWTH"    },
    { label: "Best CAC channel",  value: "Referral", delta: "$21",  sub: "vs $142 paid social",   tag: "MARKETING" },
    { label: "EU readiness",      value: "74 / 100", delta: "Go",   sub: "Q4 pilot recommended",  tag: "EXPANSION" },
    { label: "Churn probability", value: "2.1%",    delta: "−0.4%", sub: "vs 30-day average",     tag: "RETENTION" },
  ];

  const [active, setActive]       = useState(0);
  const [visible, setVisible]     = useState(true);
  const [barWidth, setBarWidth]   = useState(0);

  // Cycle every 3 s with a brief fade-out
  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        setActive(i => (i + 1) % insights.length);
        setBarWidth(0);
        setVisible(true);
      }, 260);
    }, 3000);
    return () => clearTimeout(t);
  }, [active, insights.length]);

  // Animate bar fill on each card
  useEffect(() => {
    if (!visible) return;
    let v = 0;
    const end = 72 + (active * 7);          // slightly different per card
    const step = () => { v = Math.min(v + 3, end); setBarWidth(v); if (v < end) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [active, visible]);

  const card = insights[active];

  return (
    <div className="w-full h-full border border-foreground/10 bg-background overflow-hidden flex flex-col font-sans">

      {/* header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-foreground/10 shrink-0">
        <span className="text-[10px] font-mono text-foreground/40 uppercase tracking-widest">aplil AI · Insights</span>
        <span className="flex items-center gap-1.5 text-[10px] font-mono text-foreground/30">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground/35 animate-pulse" />
          live
        </span>
      </div>

      {/* main card */}
      <div className={`flex-1 px-6 py-5 flex flex-col justify-between transition-opacity duration-260 ${visible ? "opacity-100" : "opacity-0"}`}>
        <div className="flex items-start justify-between">
          <span className="text-[9px] font-mono text-foreground/30 uppercase tracking-widest border border-foreground/12 px-2 py-0.5">
            {card.tag}
          </span>
          <span className={`text-xs font-mono font-medium ${card.delta.startsWith("+") || card.delta === "Go" ? "text-foreground/70" : "text-foreground/50"}`}>
            {card.delta}
          </span>
        </div>

        <div>
          <div className="text-[10px] text-foreground/40 mb-1 font-mono">{card.label}</div>
          <div className="text-3xl font-display text-foreground/90 tracking-tight leading-none mb-1">{card.value}</div>
          <div className="text-[10px] text-foreground/30">{card.sub}</div>
        </div>

        {/* confidence bar */}
        <div>
          <div className="flex justify-between text-[9px] font-mono text-foreground/25 mb-1.5">
            <span>Confidence</span>
            <span>{barWidth}%</span>
          </div>
          <div className="h-px w-full bg-foreground/8">
            <div className="h-full bg-foreground/35 transition-none" style={{ width: `${barWidth}%` }} />
          </div>
        </div>
      </div>

      {/* pagination dots */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-foreground/8 shrink-0">
        <div className="flex gap-1.5">
          {insights.map((_, i) => (
            <button key={i} onClick={() => { setVisible(false); setTimeout(() => { setActive(i); setBarWidth(0); setVisible(true); }, 260); }}
              className={`w-4 h-px transition-all duration-300 ${i === active ? "bg-foreground/50" : "bg-foreground/15"}`}
            />
          ))}
        </div>
        <span className="text-[9px] font-mono text-foreground/20">{active + 1} / {insights.length}</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 04  Security — minimal status list
// ─────────────────────────────────────────────────────────────
function SecurityVisual() {
  const checks = [
    { label: "SOC 2 Type II",       sub: "Renewed 14 days ago"         },
    { label: "AES-256 encryption",  sub: "At rest & in transit"        },
    { label: "Zero-knowledge keys", sub: "Keys never leave your tenant" },
    { label: "RBAC enforced",       sub: "47 active rules"             },
  ];

  const events = [
    "AUTH  user@aplil.com — signed in",
    "RBAC  GET /api/v1/forecast — ok",
    "AUDIT model output — logged",
    "AUTH  admin@aplil.com — signed in",
  ];

  const [cc, setCc]   = useState(0);
  const [ec, setEc]   = useState(0);
  const [cur, setCur] = useState(true);

  useEffect(() => {
    if (cc < checks.length) { const t = setTimeout(() => setCc(c => c + 1), 300); return () => clearTimeout(t); }
  }, [cc, checks.length]);

  useEffect(() => {
    if (cc < checks.length) return;
    if (ec < events.length) { const t = setTimeout(() => setEc(c => c + 1), 520); return () => clearTimeout(t); }
    else { const t = setTimeout(() => { setCc(0); setEc(0); }, 3000); return () => clearTimeout(t); }
  }, [cc, ec, checks.length, events.length]);

  useEffect(() => { const t = setInterval(() => setCur(v => !v), 500); return () => clearInterval(t); }, []);

  return (
    <div className="w-full h-full border border-foreground/10 bg-background overflow-hidden font-mono text-[11px] flex flex-col">

      {/* header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-foreground/10 shrink-0">
        <span className="text-[10px] text-foreground/40 uppercase tracking-widest">security.status</span>
        <span className="flex items-center gap-1.5 text-[10px] text-foreground/30">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground/35 animate-pulse" />
          All clear
        </span>
      </div>

      {/* checks */}
      <div className="px-4 pt-3 pb-2 border-b border-foreground/8 shrink-0 space-y-2.5">
        {checks.map((e, i) => (
          <div key={i} className={`flex items-center gap-3 transition-all duration-300 ${i < cc ? "opacity-100" : "opacity-0"}`}>
            <span className="text-foreground/50 shrink-0">✓</span>
            <div>
              <div className="text-foreground/70 leading-tight">{e.label}</div>
              <div className="text-[9px] text-foreground/30 mt-0.5">{e.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* live log */}
      <div className="flex-1 px-4 pt-3 space-y-1.5 overflow-hidden">
        <div className="text-[9px] text-foreground/20 uppercase tracking-widest mb-2">Live log</div>
        {events.slice(0, ec).map((e, i) => (
          <div key={i} className="text-foreground/40 truncate">{e}</div>
        ))}
        {cc >= checks.length && (
          <span className="inline-block w-1.5 h-3 bg-foreground/25 align-middle" style={{ opacity: cur ? 1 : 0 }} />
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Glue
// ─────────────────────────────────────────────────────────────
function AnimatedVisual({ type }: { type: string }) {
  switch (type) {
    case "deploy":   return <DeployVisual />;
    case "ai":       return <AIVisual />;
    case "collab":   return <CollabVisual />;
    case "security": return <SecurityVisual />;
    default:         return <DeployVisual />;
  }
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={cardRef}
      className={`group transition-all duration-700 ${isVisible?"opacity-100 translate-y-0":"opacity-0 translate-y-12"}`}
      style={{ transitionDelay:`${index*100}ms` }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 py-12 lg:py-20 border-b border-foreground/10 items-center">
        <div>
          <span className="text-xs font-mono text-muted-foreground mb-4 block">{feature.number}</span>
          <h3 className="text-3xl lg:text-4xl font-display mb-4 group-hover:translate-x-1 transition-transform duration-500">{feature.title}</h3>
          <p className="text-base text-muted-foreground leading-relaxed max-w-sm">{feature.description}</p>
        </div>
        <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-64">
          <AnimatedVisual type={feature.visual} />
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="w-full px-3 lg:px-4">
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">Capabilities</span>
          <h2 className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${isVisible?"opacity-100 translate-y-0":"opacity-0 translate-y-4"}`}>
            Everything you need.
            <br />
            <span className="text-muted-foreground">Nothing you don&apos;t.</span>
          </h2>
        </div>
        <div>
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
