"use client";

import React, { useState, useEffect, useRef } from "react";
import "./globals.css";

// ── Icon primitives ───────────────────────────────────────────────────────────
const Icon = ({ d, size = 20, className = "" }: { d: string; size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const icons = {
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  brain: "M9.5 2a2.5 2.5 0 0 1 5 0v.5M12 2v20M3.5 14a2.5 2.5 0 0 0 5 0V9a2.5 2.5 0 0 0-5 0v5zm13 0a2.5 2.5 0 0 1-5 0V9a2.5 2.5 0 0 1 5 0v5z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  lock: "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4",
  chart: "M18 20V10M12 20V4M6 20v-6",
  network: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  check: "M20 6 9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  x: "M18 6 6 18M6 6l12 12",
  menu: "M4 6h16M4 12h16M4 18h16",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
  database: "M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zM2 7c0 2.76 4.48 5 10 5s10-2.24 10-5M2 12c0 2.76 4.48 5 10 5s10-2.24 10-5",
  cpu: "M9 3H5a2 2 0 0 0-2 2v4m6-6h6m-6 0v18m6-18h4a2 2 0 0 1 2 2v4m-6-6v18m-6 0H5a2 2 0 0 1-2-2v-4m6 6h6m0 0h4a2 2 0 0 0 2-2v-4M3 9h18M3 15h18",
  trending: "M23 6l-9.5 9.5-5-5L1 18",
  git: "M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 9v3a3 3 0 0 0 3 3h3M18 9v12",
  globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
  settings: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41",
  search: "M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4zM21 21l-4.35-4.35",
};

// ── Utility ───────────────────────────────────────────────────────────────────
function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// ── Counter animation hook ────────────────────────────────────────────────────
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// ── Intersection observer hook ────────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 1 — Navbar
// ═══════════════════════════════════════════════════════════════════════════════
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
  const links = ["Features", "How It Works", "Use Cases", "Pricing", "Docs"];
  return (
    <nav className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300",
      scrolled ? "bg-[#020817]/95 backdrop-blur-xl border-b border-slate-800/60 shadow-lg" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Icon d={icons.shield} size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">FinShield <span className="gradient-text">AI</span></span>
        </a>
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
              {l}
            </a>
          ))}
        </div>
        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a href="/dashboard" className="text-sm text-slate-300 hover:text-white font-medium transition-colors px-4 py-2 rounded-lg hover:bg-white/5">
            Sign In
          </a>
          <a href="/dashboard" className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-5 py-2 rounded-lg transition-all shadow-lg shadow-blue-900/30">
            Request Demo
          </a>
        </div>
        {/* Mobile */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-slate-400 hover:text-white">
          <Icon d={mobileOpen ? icons.x : icons.menu} size={22} />
        </button>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0f172a] border-t border-slate-800/60 px-6 py-4 space-y-3">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setMobileOpen(false)}
              className="block text-slate-300 hover:text-white py-2 text-sm font-medium">
              {l}
            </a>
          ))}
          <a href="/dashboard" className="block bg-blue-600 text-white text-center py-2.5 rounded-lg text-sm font-semibold mt-4">
            Request Demo
          </a>
        </div>
      )}
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 2 — Hero
// ═══════════════════════════════════════════════════════════════════════════════
function PipelineDiagram() {
  const steps = [
    { label: "Ingest", color: "from-blue-500 to-blue-600", icon: icons.database },
    { label: "Features", color: "from-indigo-500 to-indigo-600", icon: icons.cpu },
    { label: "ML Models", color: "from-violet-500 to-violet-600", icon: icons.brain },
    { label: "Risk Score", color: "from-purple-500 to-purple-600", icon: icons.activity },
    { label: "Decision", color: "from-emerald-500 to-emerald-600", icon: icons.check },
  ];
  return (
    <div className="glow-card rounded-2xl p-6 overflow-hidden relative">
      {/* Scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-scan" />
      </div>
      <div className="flex items-center justify-between gap-2 mb-6">
        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE · 1,247 tx/s
        </span>
        <span className="text-xs text-slate-500">P95 latency: 142ms</span>
      </div>
      <div className="flex items-center justify-between">
        {steps.map((s, i) => (
          <React.Fragment key={s.label}>
            <div className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg`}>
                <Icon d={s.icon} size={16} className="text-white" />
              </div>
              <span className="text-[10px] text-slate-400 font-medium">{s.label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 flex items-center justify-center">
                <div className="h-px flex-1 bg-gradient-to-r from-slate-700 to-slate-600 mx-1" />
                <Icon d={icons.arrow} size={12} className="text-slate-600 shrink-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {/* Live transactions */}
      <div className="mt-5 space-y-2">
        {[
          { id: "TXN-9821", amount: "$14,200", score: 0.91, risk: "BLOCK", color: "text-red-400 bg-red-950/40" },
          { id: "TXN-9820", amount: "$340", score: 0.12, risk: "PASS", color: "text-emerald-400 bg-emerald-950/40" },
          { id: "TXN-9819", amount: "$4,800", score: 0.67, risk: "ALERT", color: "text-yellow-400 bg-yellow-950/40" },
        ].map(tx => (
          <div key={tx.id} className="flex items-center justify-between bg-slate-900/60 rounded-lg px-3 py-2">
            <span className="text-xs font-mono text-slate-500">{tx.id}</span>
            <span className="text-xs text-slate-300 font-medium">{tx.amount}</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className={cn("h-full rounded-full transition-all",
                  tx.score > 0.8 ? "bg-red-500" : tx.score > 0.5 ? "bg-yellow-500" : "bg-emerald-500"
                )} style={{ width: `${tx.score * 100}%` }} />
              </div>
              <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded", tx.color)}>{tx.risk}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen hero-grid flex items-center overflow-hidden pt-16">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left copy */}
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-800/40 text-blue-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <Icon d={icons.zap} size={12} />
            Real-time · Sub-200ms · 99.9% Uptime
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-white mb-6">
            Stop Fraud{" "}
            <span className="gradient-text">Before It</span>
            <br />Costs You Millions
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-lg">
            FinShield AI processes every transaction through ML ensembles, behavioral
            analytics, and real-time rules in under <strong className="text-white">200ms</strong> — blocking fraud
            before it happens, not after.
          </p>
          {/* Mini stats */}
          <div className="flex flex-wrap gap-6 mb-10 text-center">
            {[
              { val: "$485B", label: "global fraud losses/yr" },
              { val: "200ms", label: "P95 detection latency" },
              { val: "92%+", label: "AUC-ROC accuracy" },
              { val: "1000 TPS", label: "sustained throughput" },
            ].map(s => (
              <div key={s.val}>
                <div className="text-2xl font-bold gradient-text">{s.val}</div>
                <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <a href="/dashboard"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-7 py-3.5 rounded-xl text-sm shadow-xl shadow-blue-900/40 transition-all hover:scale-105">
              Request Live Demo
              <Icon d={icons.arrow} size={16} />
            </a>
            <a href="#how-it-works"
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-blue-500/60 text-slate-300 hover:text-white font-semibold px-7 py-3.5 rounded-xl text-sm transition-all hover:bg-blue-950/20">
              <Icon d={icons.eye} size={16} />
              See How It Works
            </a>
          </div>
          <p className="text-xs text-slate-600 mt-4">No credit card required · SOC 2 Type II · PCI DSS Compliant</p>
        </div>
        {/* Right — live pipeline */}
        <div className="animate-float">
          <PipelineDiagram />
        </div>
      </div>
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#020817] to-transparent pointer-events-none" />
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 3 — Problem
// ═══════════════════════════════════════════════════════════════════════════════
function Problem() {
  const { ref, inView } = useInView();
  return (
    <section id="features" ref={ref} className="py-24 bg-[#020817] relative">
      <div className="section-divider mb-24" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-red-400 text-xs font-bold uppercase tracking-widest mb-3 block">The Problem</span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Fraud Is Getting <span className="gradient-text-red">Smarter. Faster. Costlier.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Traditional rule-based fraud systems miss 40% of fraud while generating too
            many false positives that block legitimate customers.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { num: "$485B", title: "Annual Global Fraud Losses", desc: "Card fraud, account takeovers, synthetic identities, and money mules drain financial institutions every year.", icon: icons.trending, color: "text-red-400" },
            { num: "40%", title: "Fraud Missed by Legacy Rules", desc: "Static rule engines fail against adaptive fraud patterns, causing billions in undetected losses.", icon: icons.alert, color: "text-orange-400" },
            { num: "5:1", title: "False Positive Ratio", desc: "For every fraud blocked, 5 legitimate customers are incorrectly flagged — damaging trust and revenue.", icon: icons.users, color: "text-yellow-400" },
          ].map(item => (
            <div key={item.title} className={cn("glow-card rounded-2xl p-7 transition-all duration-500", inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")} style={{ transitionDelay: "100ms" }}>
              <Icon d={item.icon} size={28} className={cn(item.color, "mb-4")} />
              <div className={cn("text-4xl font-black mb-2 stat-glow", item.color)}>{item.num}</div>
              <h3 className="text-white font-bold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a href="#solution" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors">
            See how FinShield AI solves this <Icon d={icons.arrow} size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 4 — Features
// ═══════════════════════════════════════════════════════════════════════════════
function Features() {
  const features = [
    { icon: icons.activity, title: "Real-Time Transaction Monitoring", desc: "Ingest via REST or Azure Event Hubs. Process 1,000 TPS with <200ms P95 latency and live WebSocket feed.", tag: "F1", color: "from-blue-500 to-cyan-500" },
    { icon: icons.brain, title: "ML-Powered Fraud Detection", desc: "XGBoost + Neural Network ensemble with 200+ features, Isolation Forest anomaly detection, and ONNX sub-10ms inference.", tag: "F2", color: "from-indigo-500 to-violet-500" },
    { icon: icons.settings, title: "Visual Rules Engine", desc: "Drag-and-drop rule builder with AND/OR logic, velocity checks, geo rules, and dry-run testing before activation.", tag: "F3", color: "from-violet-500 to-purple-500" },
    { icon: icons.bell, title: "Fraud Alert Management", desc: "Full investigation workflow: Open → Investigating → Escalated → Resolved, with SHAP explainability and case linking.", tag: "F4", color: "from-purple-500 to-pink-500" },
    { icon: icons.chart, title: "Composite Risk Scoring", desc: "Weighted ML + rules + behavioral + velocity + network score per entity. Configurable Low/Medium/High/Critical thresholds.", tag: "F5", color: "from-pink-500 to-rose-500" },
    { icon: icons.search, title: "Investigation Case Management", desc: "Structured case timelines, multi-alert linking, resolution notes, and SAR preparation workflows.", tag: "F6", color: "from-rose-500 to-orange-500" },
    { icon: icons.trending, title: "Analytics & Reporting", desc: "Fraud trend charts, geographic heatmaps, model performance dashboards, and scheduled PDF/CSV reports.", tag: "F7", color: "from-orange-500 to-yellow-500" },
    { icon: icons.users, title: "Entity 360 View", desc: "Full customer/merchant profile: risk history, transactions, behavioral patterns, network connections, and watchlist status.", tag: "F8", color: "from-yellow-500 to-green-500" },
    { icon: icons.globe, title: "Watchlist & Sanctions Screening", desc: "OFAC, UN, EU sanctions integration with fuzzy name matching, bulk screening, and confidence-scored alerts.", tag: "F9", color: "from-green-500 to-teal-500" },
    { icon: icons.network, title: "Network Graph Visualization", desc: "Force-directed fraud ring detection. Interactive node expansion, risk-colored clusters, and minimap navigation.", tag: "F10", color: "from-teal-500 to-cyan-500" },
    { icon: icons.lock, title: "Auth & RBAC", desc: "JWT + Azure AD SSO, MFA, 4-tier RBAC (Admin, Analyst, Investigator, Viewer), API keys, and session management.", tag: "F11", color: "from-cyan-500 to-blue-500" },
    { icon: icons.database, title: "Audit Trail & Compliance", desc: "Tamper-proof append-only logs, SOC 2 Type II, PCI DSS, GDPR-ready with export for regulatory reporting.", tag: "F12", color: "from-blue-500 to-indigo-500" },
  ];
  const { ref, inView } = useInView(0.1);
  return (
    <section id="features" ref={ref} className="py-24 bg-gradient-to-b from-[#020817] to-[#050e1a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3 block">Full Platform</span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            14 Features. One Platform. <span className="gradient-text">Zero Blind Spots.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Every component of the fraud lifecycle — from ingestion to resolution — purpose-built for financial institutions.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={f.tag}
              className={cn("glow-card rounded-xl p-5 transition-all duration-500",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
              style={{ transitionDelay: `${i * 40}ms` }}>
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${f.color} flex items-center justify-center mb-3 shadow-md`}>
                <Icon d={f.icon} size={16} className="text-white" />
              </div>
              <div className="flex items-center justify-between mb-1.5">
                <h3 className="text-white text-sm font-bold leading-snug">{f.title}</h3>
                <span className="text-[10px] font-bold text-slate-500 ml-2 shrink-0">{f.tag}</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="/dashboard"
            className="inline-flex items-center gap-2 border border-blue-500/40 hover:border-blue-400 text-blue-400 hover:text-blue-300 font-semibold px-7 py-3 rounded-xl text-sm transition-all hover:bg-blue-950/20">
            Explore Full Feature Documentation
            <Icon d={icons.arrow} size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 5 — How It Works
// ═══════════════════════════════════════════════════════════════════════════════
function HowItWorks() {
  const steps = [
    { num: "01", title: "Transaction Ingested", desc: "REST API or Azure Event Hubs (Kafka) feeds transactions in real time. Batch ingestion up to 10,000 tx/request supported.", icon: icons.database, color: "border-blue-500 text-blue-400" },
    { num: "02", title: "200+ Features Extracted", desc: "Temporal, velocity (1h/6h/24h/30d), entity, geographic, device, behavioral, and graph features computed per transaction.", icon: icons.cpu, color: "border-indigo-500 text-indigo-400" },
    { num: "03", title: "Parallel ML + Rules", desc: "XGBoost/MLP ensemble runs alongside all active rules simultaneously. ONNX Runtime delivers <10ms inference.", icon: icons.brain, color: "border-violet-500 text-violet-400" },
    { num: "04", title: "Risk Score Aggregated", desc: "Composite score combines ML (35%), rules (25%), velocity (15%), behavioral (15%), network (10%) signals.", icon: icons.activity, color: "border-purple-500 text-purple-400" },
    { num: "05", title: "Automated Decision", desc: "PASS (<0.3) / FLAG (0.3–0.6) / ALERT (0.6–0.8) / BLOCK+ALERT (>0.8). Entity profile updated. WebSocket notified.", icon: icons.zap, color: "border-emerald-500 text-emerald-400" },
  ];
  return (
    <section id="how-it-works" className="py-24 bg-[#050e1a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3 block">ML Pipeline</span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            From Transaction to Decision <span className="gradient-text">in 200ms</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Every transaction flows through a deterministic, auditable pipeline designed for sub-second accuracy.
          </p>
        </div>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600/40 via-violet-600/40 to-emerald-600/40 hidden md:block" />
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={s.num} className="flex gap-6 group">
                <div className={cn("w-16 h-16 rounded-2xl border-2 bg-slate-900 flex flex-col items-center justify-center shrink-0 relative transition-all group-hover:scale-105", s.color)}>
                  <Icon d={s.icon} size={18} className={s.color.split(" ")[1]} />
                  <span className="text-[10px] font-black text-slate-600 mt-0.5">{s.num}</span>
                </div>
                <div className="glow-card rounded-xl p-5 flex-1">
                  <h3 className="text-white font-bold mb-1.5">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
          <a href="/dashboard"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-xl shadow-blue-900/40 transition-all hover:scale-105">
            See It Live in the Dashboard
            <Icon d={icons.arrow} size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 6 — Use Cases
// ═══════════════════════════════════════════════════════════════════════════════
function UseCases() {
  const cases = [
    {
      industry: "Banks & Credit Unions",
      icon: "🏦",
      challenges: ["Card-not-present fraud", "Account takeovers", "Money mule networks"],
      solution: "Real-time transaction scoring + behavioral profiling + network graph detection to catch fraud rings before they spread.",
      metrics: [{ val: "94%", label: "fraud catch rate" }, { val: "60%", label: "false positive reduction" }],
    },
    {
      industry: "Fintech Platforms",
      icon: "📱",
      challenges: ["First-party fraud", "Synthetic identities", "Rapid velocity attacks"],
      solution: "ML-powered velocity checks + watchlist screening + SHAP explainability for instant, auditable decisions.",
      metrics: [{ val: "142ms", label: "avg detection latency" }, { val: "99.9%", label: "system uptime" }],
    },
    {
      industry: "Payment Gateways",
      icon: "💳",
      challenges: ["Card testing attacks", "Refund abuse", "Cross-border fraud"],
      solution: "Geographic rules + device fingerprinting + impossible travel detection stop attacks before chargebacks.",
      metrics: [{ val: "1,000+", label: "TPS throughput" }, { val: "<10ms", label: "ONNX inference" }],
    },
    {
      industry: "Insurance & Lending",
      icon: "📋",
      challenges: ["Application fraud", "Claims manipulation", "Identity cycling"],
      solution: "Entity 360 profiling + KYC status checks + case management workflows for compliance-ready investigations.",
      metrics: [{ val: "200+", label: "ML features" }, { val: "SOC 2", label: "Type II compliant" }],
    },
  ];
  return (
    <section id="use-cases" className="py-24 bg-gradient-to-b from-[#050e1a] to-[#020817]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3 block">Use Cases</span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Built For Every <span className="gradient-text">Financial Institution</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Whether you process 100 or 100,000 transactions per second, FinShield AI scales to match your risk surface.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {cases.map(c => (
            <div key={c.industry} className="glow-card rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{c.icon}</span>
                <h3 className="text-white font-bold text-lg">{c.industry}</h3>
              </div>
              <div className="mb-4">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Key challenges</p>
                <div className="flex flex-wrap gap-2">
                  {c.challenges.map(ch => (
                    <span key={ch} className="text-xs bg-red-950/40 border border-red-900/40 text-red-300 px-2.5 py-1 rounded-full">{ch}</span>
                  ))}
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{c.solution}</p>
              <div className="flex gap-6 pt-4 border-t border-slate-800/60">
                {c.metrics.map(m => (
                  <div key={m.label}>
                    <div className="text-xl font-bold gradient-text">{m.val}</div>
                    <div className="text-xs text-slate-500">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="/dashboard"
            className="inline-flex items-center gap-2 border border-slate-700 hover:border-blue-500/60 text-slate-300 hover:text-white font-semibold px-7 py-3 rounded-xl text-sm transition-all hover:bg-blue-950/20">
            Talk to a Fraud Solutions Expert
            <Icon d={icons.arrow} size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 7 — Performance Stats
// ═══════════════════════════════════════════════════════════════════════════════
function PerformanceStats() {
  const { ref, inView } = useInView();
  const tps = useCounter(1000, 2500, inView);
  const latency = useCounter(200, 2000, inView);
  const accuracy = useCounter(92, 2000, inView);
  const uptime = useCounter(999, 2200, inView);
  return (
    <section className="py-20 bg-[#020817]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="glow-border rounded-3xl bg-gradient-to-br from-blue-950/30 to-indigo-950/20 p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Production-Grade Performance, <span className="gradient-text">Proven at Scale</span>
            </h2>
            <p className="text-slate-400">Numbers that matter to CISOs, CTOs, and compliance officers.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { val: `${tps}+`, label: "Transactions/second", sub: "sustained throughput", color: "from-blue-400 to-cyan-400" },
              { val: `<${latency}ms`, label: "P95 Detection Latency", sub: "end-to-end pipeline", color: "from-indigo-400 to-violet-400" },
              { val: `${accuracy}%+`, label: "AUC-ROC Accuracy", sub: "on holdout test set", color: "from-violet-400 to-purple-400" },
              { val: `${(uptime / 1000).toFixed(1)}%`, label: "Uptime SLA", sub: "Azure Container Apps", color: "from-emerald-400 to-teal-400" },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className={`text-4xl lg:text-5xl font-black bg-gradient-to-r ${s.color} bg-clip-text text-transparent mb-2 stat-glow`}>{s.val}</div>
                <div className="text-white font-semibold text-sm mb-1">{s.label}</div>
                <div className="text-slate-500 text-xs">{s.sub}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-10 border-t border-slate-800/60">
            {[
              { icon: icons.lock, label: "SOC 2 Type II" },
              { icon: icons.shield, label: "PCI DSS Compliant" },
              { icon: icons.globe, label: "GDPR Ready" },
              { icon: icons.check, label: "Azure Certified" },
            ].map(b => (
              <div key={b.label} className="flex items-center justify-center gap-2 bg-slate-900/60 rounded-xl py-3 px-4">
                <Icon d={b.icon} size={16} className="text-blue-400" />
                <span className="text-slate-300 text-xs font-semibold">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 8 — Tech Stack
// ═══════════════════════════════════════════════════════════════════════════════
function TechStack() {
  const stack = [
    { layer: "ML Inference", items: ["XGBoost", "ONNX Runtime", "scikit-learn", "PyTorch", "SHAP"], color: "text-violet-400" },
    { layer: "Backend API", items: ["FastAPI", "Python 3.12", "Pydantic v2", "SQLAlchemy 2", "Celery"], color: "text-blue-400" },
    { layer: "Data Layer", items: ["PostgreSQL 16", "Redis 7", "Azure Event Hubs", "Blob Storage"], color: "text-cyan-400" },
    { layer: "Frontend", items: ["Next.js 14", "React 18", "TanStack Query", "Recharts", "Socket.IO"], color: "text-emerald-400" },
    { layer: "Infrastructure", items: ["Azure Container Apps", "Terraform", "GitHub Actions", "Azure Front Door", "Key Vault"], color: "text-orange-400" },
  ];
  return (
    <section className="py-24 bg-[#050e1a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3 block">Technology</span>
            <h2 className="text-4xl font-extrabold text-white mb-5">
              Enterprise-Grade Stack <span className="gradient-text">Built to Last</span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Every technology choice in FinShield AI is deliberate: async FastAPI for
              I/O-bound ML pipelines, ONNX Runtime for cross-platform sub-10ms inference,
              and Azure's managed services for zero-ops scaling.
            </p>
            <div className="space-y-4">
              {stack.map(s => (
                <div key={s.layer} className="flex gap-4 items-start">
                  <span className={cn("text-xs font-bold w-28 shrink-0 pt-0.5", s.color)}>{s.layer}</span>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map(item => (
                      <span key={item} className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-2.5 py-1 rounded-full">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Code snippet */}
          <div className="code-block rounded-2xl p-6 text-xs font-mono overflow-x-auto">
            <div className="flex gap-1.5 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-slate-500 text-[11px]">fraud_pipeline.py</span>
            </div>
            <pre className="text-slate-300 leading-6 whitespace-pre-wrap text-xs">
<span className="text-blue-400">from</span>{" app.ml.onnx_pipeline "}<span className="text-blue-400">import</span>{" get_session\n"}
<span className="text-blue-400">from</span>{" app.ml.risk_scorer "}<span className="text-blue-400">import</span>{" RiskScorer\n\n"}
<span className="text-slate-500"># Sub-10ms ONNX inference</span>{"\n"}
{"session = get_session("}<span className="text-green-400">&quot;models/fraud_classifier.onnx&quot;</span>{")\n"}
{"proba, latency_ms = session.predict_proba(features)\n\n"}
<span className="text-slate-500"># Composite risk score (F5)</span>{"\n"}
{"scorer = RiskScorer()\n"}
{"result = scorer.compute(\n"}
{"    ml_score=proba[0],\n"}
{"    rule_score=rule_engine.evaluate(tx),\n"}
{"    velocity_score=velocity.compute(entity_id),\n"}
{"    behavioral_score=profiler.deviation(entity_id),\n"}
{"    network_score=graph.centrality(entity_id),\n"}
{")\n\n"}
<span className="text-slate-500"># Decision engine</span>{"\n"}
<span className="text-blue-400">if</span>{" result.overall_score >= "}<span className="text-orange-400">0.8</span>{":\n"}
{"    "}<span className="text-slate-500"># BLOCK + emit WebSocket alert</span>{"\n"}
{"    emit_alert(tx, severity="}<span className="text-green-400">&quot;critical&quot;</span>{")\n"}
            </pre>
          </div>
        </div>
        <div className="text-center mt-12">
          <a href="/dashboard"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-7 py-3 rounded-xl text-sm transition-all border border-slate-700">
            <Icon d={icons.code} size={16} className="text-blue-400" />
            Explore API Documentation
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 9 — FAQ
// ═══════════════════════════════════════════════════════════════════════════════
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    { q: "How quickly can FinShield AI be integrated?", a: "REST API integration takes hours with our OpenAPI-documented endpoints. Azure Event Hubs streaming setup is a one-time configuration. Full dashboard access via the Next.js frontend is available on day one." },
    { q: "What happens if the ML service goes down?", a: "FinShield AI implements graceful degradation: if the ML inference layer is unavailable, the rules engine continues scoring independently. Circuit breakers and dead letter queues ensure zero transaction loss." },
    { q: "How does the system handle model drift?", a: "Automated performance monitoring triggers retraining when accuracy degrades below configured thresholds. Feedback from resolved fraud alerts (confirmed fraud vs. false positive) provides ground truth for continuous learning." },
    { q: "Is cardholder data stored securely?", a: "PII is encrypted at the field level (AES-256). All secrets are managed via Azure Key Vault with managed identities — no stored credentials anywhere. Full PCI DSS compliance with immutable audit logs." },
    { q: "What throughput can the system sustain?", a: "The default configuration handles 1,000 TPS with <200ms P95 latency. Azure Container Apps auto-scales from 2 to 20 API replicas, and Event Hub partitioning (32 partitions) supports parallel stream processing beyond that." },
    { q: "Can we run our own ML models?", a: "Yes. The model registry supports any ONNX-compatible model. Register via the API, promote to active in the dashboard, and the inference pipeline automatically routes to it. SHAP explanations work with any model that exposes feature importances." },
  ];
  return (
    <section className="py-24 bg-[#020817]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3 block">FAQ</span>
          <h2 className="text-4xl font-extrabold text-white mb-3">Common Questions</h2>
          <p className="text-slate-400">Everything you need to know before deploying FinShield AI.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="glow-card rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left gap-4">
                <span className="text-white font-semibold text-sm">{faq.q}</span>
                <div className={cn("shrink-0 w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center transition-transform", open === i && "rotate-45 border-blue-500")}>
                  <Icon d="M12 5v14M5 12h14" size={12} className={open === i ? "text-blue-400" : "text-slate-500"} />
                </div>
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <div className="h-px bg-slate-800/60 mb-4" />
                  <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a href="/dashboard" className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors">
            Still have questions? Contact our team →
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 10 — Final CTA Banner
// ═══════════════════════════════════════════════════════════════════════════════
function CTABanner() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#020817] to-[#050e1a]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="relative glow-border rounded-3xl p-14 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-900/40 animate-float">
              <Icon d={icons.shield} size={28} className="text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-5">
              Ready to <span className="gradient-text">Eliminate Fraud</span>?
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">
              Join financial institutions using FinShield AI to detect fraud in real time,
              reduce false positives, and meet compliance requirements — all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/dashboard"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-9 py-4 rounded-xl text-sm shadow-xl shadow-blue-900/40 transition-all hover:scale-105">
                Request Live Demo
                <Icon d={icons.arrow} size={16} />
              </a>
              <a href="/dashboard"
                className="inline-flex items-center justify-center gap-2 border border-slate-700 hover:border-blue-500/60 text-slate-300 hover:text-white font-semibold px-9 py-4 rounded-xl text-sm transition-all hover:bg-blue-950/20">
                <Icon d={icons.code} size={16} />
                Explore API Docs
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-slate-500">
              {["No credit card required", "SOC 2 Type II", "PCI DSS Compliant", "GDPR Ready", "99.9% SLA"].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <Icon d={icons.check} size={12} className="text-emerald-500" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SECTION 11 — Footer
// ═══════════════════════════════════════════════════════════════════════════════
const TEAM = [
  "Sudhanshu", "Anu L Sasidharan", "Abhrajit Pal", "Manish Mishra",
  "Naveen Srikakolapu", "Prodip Sarkar", "Rajiv Ranjan", "Ruthvik Kumar",
];

function Footer() {
  const links = {
    Product: ["Features", "How It Works", "ML Models", "Rules Engine", "Risk Scoring", "Analytics"],
    Developers: ["API Reference", "SDK Documentation", "Webhooks", "Postman Collection", "Changelog"],
    Company: ["About Us", "Blog", "Careers", "Security", "Status Page"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR Compliance", "PCI DSS"],
  };
  return (
    <footer className="bg-[#050e1a] border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Icon d={icons.shield} size={16} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">FinShield <span className="gradient-text">AI</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 max-w-xs">
              AI Financial Intelligence & Fraud Detection Engine for banks, fintechs, and payment gateways.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { label: "GitHub", icon: icons.git },
                { label: "LinkedIn", icon: icons.users },
                { label: "Twitter", icon: icons.globe },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                  <Icon d={s.icon} size={14} className="text-slate-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>
          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Team */}
        <div className="border-t border-slate-800/60 pt-8 pb-6">
          <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 text-center">Built by the Team</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {TEAM.map(name => (
              <span key={name} className="text-xs bg-slate-800/60 border border-slate-700/60 text-slate-400 px-3 py-1.5 rounded-full">
                {name}
              </span>
            ))}
          </div>
        </div>
        {/* Bottom bar */}
        <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} FinShield AI. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
              <a key={l} href="#" className="text-slate-600 hover:text-slate-400 text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Root
// ═══════════════════════════════════════════════════════════════════════════════
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#020817]">
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <UseCases />
      <PerformanceStats />
      <TechStack />
      <FAQ />
      <CTABanner />
      <Footer />
    </div>
  );
}
