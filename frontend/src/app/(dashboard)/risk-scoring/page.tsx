"use client";

import React, { useState } from "react";

// ── Icon primitive ─────────────────────────────────────────────────────────────
function Icon({ d, size = 20, className = "" }: { d: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

const icons = {
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01",
  brain: "M9.5 2a2.5 2.5 0 0 1 5 0v.5M12 2v20",
  chart: "M18 20V10M12 20V4M6 20v-6",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  settings: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  network: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4",
  lock: "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4",
  trending: "M23 6l-9.5 9.5-5-5L1 18",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  database: "M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5z",
  search: "M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4zM21 21l-4.35-4.35",
  refresh: "M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15",
  chevronLeft: "M15 18l-6-6 6-6",
  chevronRight: "M9 18l6-6-6-6",
  triangle: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
  trendUp: "M23 6l-9.5 9.5-5-5L1 18M17 6h6v6",
  info: "M12 16v-4M12 8h.01M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert },
  { label: "Risk Scoring", href: "/risk-scoring", icon: icons.chart, active: true },
  { label: "ML Models", href: "/ml-models", icon: icons.brain },
  { label: "Analytics", href: "/analytics", icon: icons.trending },
  { label: "Case Management", href: "/case-management", icon: icons.search },
  { label: "Entities", href: "/entities", icon: icons.users },
  { label: "Rules Engine", href: "/rules-engine", icon: icons.settings },
  { label: "Network Graph", href: "/network-graph", icon: icons.network },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

// ── Mock data ──────────────────────────────────────────────────────────────────

const RISK_CONFIG = {
  critical: { label: "Critical", color: "#ef4444", bg: "bg-red-950/60", text: "text-red-400", border: "border-red-500/30", bar: "bg-red-500" },
  high:     { label: "High",     color: "#f97316", bg: "bg-orange-950/60", text: "text-orange-400", border: "border-orange-500/30", bar: "bg-orange-500" },
  medium:   { label: "Medium",   color: "#eab308", bg: "bg-yellow-950/60", text: "text-yellow-400", border: "border-yellow-500/30", bar: "bg-yellow-500" },
  low:      { label: "Low",      color: "#22c55e", bg: "bg-emerald-950/60", text: "text-emerald-400", border: "border-emerald-500/30", bar: "bg-emerald-500" },
};

type RiskLevel = keyof typeof RISK_CONFIG;

const topEntities = [
  { rank: 1, id: "ENT-0042", name: "Drago Volkov", type: "Individual", score: 0.9421, level: "critical" as RiskLevel, alerts: 14, txns: 287 },
  { rank: 2, id: "ENT-1183", name: "NovaTech Ltd.", type: "Business",  score: 0.8876, level: "critical" as RiskLevel, alerts: 9,  txns: 1043 },
  { rank: 3, id: "ENT-0091", name: "Marta Kowalski", type: "Individual", score: 0.7934, level: "high" as RiskLevel,     alerts: 6,  txns: 154 },
  { rank: 4, id: "ENT-0558", name: "FastPay Merchant", type: "Merchant", score: 0.7512, level: "high" as RiskLevel,    alerts: 4,  txns: 2891 },
  { rank: 5, id: "ENT-2201", name: "Lena Marchetti",  type: "Individual", score: 0.7018, level: "high" as RiskLevel,   alerts: 3,  txns: 89 },
  { rank: 6, id: "ENT-0303", name: "SkyBridge Corp",  type: "Business",  score: 0.6441, level: "high" as RiskLevel,    alerts: 2,  txns: 567 },
  { rank: 7, id: "ENT-0774", name: "Andrei Petrov",   type: "Individual", score: 0.5823, level: "medium" as RiskLevel,  alerts: 1,  txns: 43 },
  { rank: 8, id: "ENT-1902", name: "QuickTransfer",   type: "Merchant",  score: 0.5210, level: "medium" as RiskLevel,  alerts: 1,  txns: 1223 },
];

const distributionTiers = [
  { level: "critical" as RiskLevel, count: 42,   pct: 0.8,  range: "0.8 – 1.0" },
  { level: "high" as RiskLevel,     count: 287,  pct: 5.7,  range: "0.6 – 0.8" },
  { level: "medium" as RiskLevel,   count: 914,  pct: 18.3, range: "0.3 – 0.6" },
  { level: "low" as RiskLevel,      count: 3757, pct: 75.1, range: "0.0 – 0.3" },
];

const trendData = [
  { day: "Mar 15", critical: 38, high: 271, medium: 892 },
  { day: "Mar 16", critical: 40, high: 279, medium: 901 },
  { day: "Mar 17", critical: 35, high: 265, medium: 887 },
  { day: "Mar 18", critical: 44, high: 290, medium: 918 },
  { day: "Mar 19", critical: 41, high: 283, medium: 909 },
  { day: "Mar 20", critical: 45, high: 288, medium: 913 },
  { day: "Mar 21", critical: 42, high: 287, medium: 914 },
];

const componentLabels: Record<string, string> = {
  ml_score: "ML Model Score",
  rule_score: "Rule Engine Score",
  velocity_score: "Velocity Score",
  behavioral_score: "Behavioral Score",
  network_score: "Network Score",
};

const profileData: Record<string, {
  score: number; level: RiskLevel;
  components: Record<string, number>;
  factors: string[];
  history: number[];
}> = {
  "ENT-0042": {
    score: 0.9421, level: "critical",
    components: { ml_score: 0.96, rule_score: 0.91, velocity_score: 0.98, behavioral_score: 0.89, network_score: 0.93 },
    factors: ["17 transactions in 1h (threshold: 5)", "Cross-border wires to 4 high-risk countries", "Behavioural deviation: +8.2σ on amount", "Connected to 3 confirmed fraud rings", "New device + VPN detected"],
    history: [0.41, 0.55, 0.63, 0.72, 0.80, 0.86, 0.91, 0.94, 0.9421],
  },
  "ENT-1183": {
    score: 0.8876, level: "critical",
    components: { ml_score: 0.88, rule_score: 0.84, velocity_score: 0.79, behavioral_score: 0.92, network_score: 0.94 },
    factors: ["Sanctions list partial match (87%)", "Unusual wire activity: $2.1M in 24h", "PEP-connected beneficial owner", "Shell company structure detected"],
    history: [0.30, 0.42, 0.58, 0.71, 0.78, 0.83, 0.87, 0.8876],
  },
  "ENT-0091": {
    score: 0.7934, level: "high",
    components: { ml_score: 0.82, rule_score: 0.74, velocity_score: 0.81, behavioral_score: 0.76, network_score: 0.69 },
    factors: ["Impossible travel: 2 transactions 4,200 km apart in 45 min", "New merchant category never used before", "Card present + online same minute"],
    history: [0.22, 0.35, 0.52, 0.64, 0.72, 0.7934],
  },
};

// ── Sub-components ─────────────────────────────────────────────────────────────

function RiskBadge({ level }: { level: RiskLevel }) {
  const cfg = RISK_CONFIG[level];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
      {cfg.label}
    </span>
  );
}

function ScoreBar({ score, level, showValue = true }: { score: number; level: RiskLevel; showValue?: boolean }) {
  const cfg = RISK_CONFIG[level];
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-slate-700/50 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full transition-all duration-700 ${cfg.bar}`} style={{ width: `${score * 100}%` }} />
      </div>
      {showValue && <span className="text-xs font-mono text-slate-300 w-12 text-right">{score.toFixed(4)}</span>}
    </div>
  );
}

function MiniLineChart({ data, color }: { data: number[]; color: string }) {
  const h = 60, w = 260, pad = 6;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 0.01;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / range) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" points={pts} />
      {data.map((v, i) => {
        const x = pad + (i / (data.length - 1)) * (w - pad * 2);
        const y = h - pad - ((v - min) / range) * (h - pad * 2);
        return i === data.length - 1
          ? <circle key={i} cx={x} cy={y} r={3.5} fill={color} />
          : null;
      })}
    </svg>
  );
}

function DistributionBar() {
  const total = distributionTiers.reduce((s, t) => s + t.count, 0);
  return (
    <div className="space-y-3">
      <div className="flex rounded-full overflow-hidden h-3 gap-0.5">
        {distributionTiers.map((t) => (
          <div key={t.level} className={`${RISK_CONFIG[t.level].bar} transition-all duration-500`}
            style={{ width: `${(t.count / total) * 100}%` }} title={`${t.level}: ${t.count}`} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {distributionTiers.map((t) => {
          const cfg = RISK_CONFIG[t.level];
          return (
            <div key={t.level} className={`flex items-center gap-2 px-3 py-2 rounded-lg ${cfg.bg} border ${cfg.border}`}>
              <div className={`w-2 h-2 rounded-full ${cfg.bar} flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <span className={`text-xs font-semibold ${cfg.text}`}>{cfg.label}</span>
                  <span className="text-xs text-slate-300 font-mono">{t.count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
                </div>
                <div className="text-xs text-slate-500">{t.range} · {t.pct}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TrendBars() {
  const maxVal = Math.max(...trendData.map(d => d.critical + d.high + d.medium));
  return (
    <div className="flex items-end gap-1 h-28">
      {trendData.map((d, i) => {
        const total = d.critical + d.high + d.medium;
        const pct = total / maxVal;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex flex-col justify-end rounded-sm overflow-hidden" style={{ height: `${pct * 100}px` }}>
              <div className="bg-red-500" style={{ height: `${(d.critical / total) * 100}%` }} />
              <div className="bg-orange-500" style={{ height: `${(d.high / total) * 100}%` }} />
              <div className="bg-yellow-500" style={{ height: `${(d.medium / total) * 100}%` }} />
            </div>
            <span className="text-[9px] text-slate-500">{d.day.split(" ")[1]}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function RiskScoringPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedEntity, setSelectedEntity] = useState<string | null>(null);
  const [lookupId, setLookupId] = useState("");
  const [calcEntityId, setCalcEntityId] = useState("");
  const [calcAmount, setCalcAmount] = useState("");
  const [calcWatchlist, setCalcWatchlist] = useState(false);
  const [calcResult, setCalcResult] = useState<null | { score: number; level: RiskLevel; components: Record<string, number> }>(null);
  const [calcLoading, setCalcLoading] = useState(false);
  const [autoEntityId, setAutoEntityId] = useState("");
  const [autoTrigger, setAutoTrigger] = useState("new_transaction");
  const [autoResult, setAutoResult] = useState<null | { prev: number; next: number; level: RiskLevel }>(null);
  const [topN, setTopN] = useState(8);

  const profile = selectedEntity ? profileData[selectedEntity] ?? null : null;

  function handleCalculate() {
    if (!calcEntityId) return;
    setCalcLoading(true);
    setTimeout(() => {
      const base = Math.random() * 0.6 + 0.15;
      const watchBonus = calcWatchlist ? 0.2 : 0;
      const amountBonus = parseFloat(calcAmount) > 10000 ? 0.1 : 0;
      const score = Math.min(0.999, base + watchBonus + amountBonus);
      const level: RiskLevel = score >= 0.8 ? "critical" : score >= 0.6 ? "high" : score >= 0.3 ? "medium" : "low";
      setCalcResult({
        score,
        level,
        components: {
          ml_score: Math.min(0.99, score + (Math.random() - 0.5) * 0.1),
          rule_score: Math.min(0.99, score + (Math.random() - 0.5) * 0.15),
          velocity_score: Math.min(0.99, score + (Math.random() - 0.5) * 0.12),
          behavioral_score: Math.min(0.99, score + (Math.random() - 0.5) * 0.08),
          network_score: Math.min(0.99, score + (Math.random() - 0.5) * 0.18),
        },
      });
      setCalcLoading(false);
    }, 900);
  }

  function handleAutoUpdate() {
    if (!autoEntityId) return;
    const prev = Math.random() * 0.7;
    const delta = (Math.random() - 0.2) * 0.25;
    const next = Math.max(0, Math.min(0.999, prev + delta));
    const level: RiskLevel = next >= 0.8 ? "critical" : next >= 0.6 ? "high" : next >= 0.3 ? "medium" : "low";
    setAutoResult({ prev, next, level });
  }

  const shown = topEntities.slice(0, topN);

  return (
    <div className="flex h-screen bg-[#020817] text-slate-100 overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className={`flex-shrink-0 flex flex-col border-r border-slate-800 bg-[#0a1628] transition-all duration-300 ${sidebarOpen ? "w-56" : "w-14"}`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-slate-800">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
            <Icon d={icons.shield} size={15} className="text-white" />
          </div>
          {sidebarOpen && <span className="font-bold text-sm text-white tracking-wide">FinShield AI</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}
              className={`flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-all ${
                item.active
                  ? "bg-blue-600/20 text-blue-400 border border-blue-500/20"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
              }`}>
              <Icon d={item.icon} size={16} className="flex-shrink-0" />
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </a>
          ))}
        </nav>

        {/* Collapse toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)}
          className="flex items-center justify-center gap-2 px-4 py-3 border-t border-slate-800 text-slate-400 hover:text-slate-200 text-xs transition-colors">
          <Icon d={sidebarOpen ? icons.chevronLeft : icons.chevronRight} size={14} />
          {sidebarOpen && "Collapse"}
        </button>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-[#0a1628]/60 backdrop-blur-sm flex-shrink-0">
          <div>
            <h1 className="text-lg font-bold text-white">Risk Scoring</h1>
            <p className="text-xs text-slate-400">F5 — Composite risk scoring across all entities</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live · Updated 12s ago
            </div>
            <button className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors">
              <Icon d={icons.refresh} size={13} />
              Refresh
            </button>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* ── Stat Cards ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Entities", value: "5,000", sub: "tracked entities", icon: icons.users, color: "text-blue-400", ring: "border-blue-500/20 bg-blue-950/20" },
              { label: "Critical Risk", value: "42", sub: "score > 0.8", icon: icons.triangle, color: "text-red-400", ring: "border-red-500/20 bg-red-950/20" },
              { label: "High Risk", value: "287", sub: "score 0.6 – 0.8", icon: icons.trendUp, color: "text-orange-400", ring: "border-orange-500/20 bg-orange-950/20" },
              { label: "Top Score", value: "0.9421", sub: "ENT-0042 · Drago Volkov", icon: icons.zap, color: "text-yellow-400", ring: "border-yellow-500/20 bg-yellow-950/20" },
            ].map((s) => (
              <div key={s.label} className={`rounded-xl border p-4 ${s.ring}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-slate-400">{s.label}</span>
                  <Icon d={s.icon} size={16} className={s.color} />
                </div>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-500 mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* ── Row 1: Distribution + Trend + Calculate ── */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Distribution */}
            <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-1">Risk Distribution</h2>
              <p className="text-xs text-slate-400 mb-4">5,000 entities across all tiers</p>
              <DistributionBar />
            </div>

            {/* Trend chart */}
            <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-1">7-Day Risk Trend</h2>
              <p className="text-xs text-slate-400 mb-3">Critical · High · Medium escalations</p>
              <TrendBars />
              <div className="flex gap-4 mt-3">
                {(["critical","high","medium"] as RiskLevel[]).map((l) => (
                  <div key={l} className="flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${RISK_CONFIG[l].bar}`} />
                    <span className="text-xs text-slate-400 capitalize">{l}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculate form */}
            <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-1">Calculate Risk Score</h2>
              <p className="text-xs text-slate-400 mb-4">On-demand scoring · F5.1</p>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-slate-400 mb-1 block">Entity ID</label>
                  <input type="text" value={calcEntityId} onChange={(e) => setCalcEntityId(e.target.value)}
                    placeholder="e.g. ENT-0042"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-400 mb-1 block">Transaction Amount (USD)</label>
                  <input type="number" value={calcAmount} onChange={(e) => setCalcAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors" />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
                  <input type="checkbox" checked={calcWatchlist} onChange={(e) => setCalcWatchlist(e.target.checked)}
                    className="w-3.5 h-3.5 rounded accent-blue-500" />
                  Watchlist match detected
                </label>
                <button onClick={handleCalculate} disabled={!calcEntityId || calcLoading}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-semibold py-2 rounded-lg transition-colors">
                  {calcLoading ? "Calculating…" : "Calculate Score"}
                </button>

                {calcResult && (
                  <div className="mt-2 p-3 rounded-lg bg-slate-900 border border-slate-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Overall Score</span>
                      <RiskBadge level={calcResult.level} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white mb-1">{calcResult.score.toFixed(4)}</div>
                      <ScoreBar score={calcResult.score} level={calcResult.level} />
                    </div>
                    <details className="group">
                      <summary className="text-xs text-blue-400 hover:text-blue-300 cursor-pointer">Component breakdown ▾</summary>
                      <div className="mt-2 space-y-2">
                        {Object.entries(calcResult.components).map(([k, v]) => (
                          <div key={k}>
                            <div className="flex justify-between text-xs text-slate-400 mb-1">
                              <span>{componentLabels[k] ?? k}</span>
                              <span className="font-mono">{(v as number).toFixed(4)}</span>
                            </div>
                            <ScoreBar score={v as number} level={calcResult.level} showValue={false} />
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Row 2: Top-N leaderboard + Entity Profile ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Top-N leaderboard */}
            <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-sm font-semibold text-white">Top Risk Entities</h2>
                  <p className="text-xs text-slate-400">Highest composite scores · F5.6</p>
                </div>
                <select value={topN} onChange={(e) => setTopN(Number(e.target.value))}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-blue-500">
                  {[5, 8, 10, 20].map((n) => <option key={n} value={n}>Top {n}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                {shown.map((entity) => {
                  const cfg = RISK_CONFIG[entity.level];
                  const isSelected = selectedEntity === entity.id;
                  return (
                    <button key={entity.id} onClick={() => setSelectedEntity(isSelected ? null : entity.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                        isSelected ? "bg-blue-600/10 border border-blue-500/30" : "hover:bg-slate-800/60 border border-transparent"
                      }`}>
                      <div className={`w-6 h-6 flex-shrink-0 rounded-full flex items-center justify-center text-xs font-bold ${
                        entity.rank <= 3 ? "bg-yellow-500/20 text-yellow-400" : "bg-slate-700 text-slate-400"
                      }`}>{entity.rank}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-sm font-medium text-white truncate">{entity.name}</span>
                            <span className="text-xs text-slate-500 flex-shrink-0">{entity.id}</span>
                          </div>
                          <RiskBadge level={entity.level} />
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <ScoreBar score={entity.score} level={entity.level} />
                          </div>
                          <span className="text-xs text-slate-500 flex-shrink-0">{entity.alerts} alerts</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Entity Risk Profile */}
            <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-white mb-1">Entity Risk Profile</h2>
              <p className="text-xs text-slate-400 mb-4">Score history, components & risk factors · F5.3 F5.4</p>

              {/* Lookup */}
              <div className="flex gap-2 mb-4">
                <input type="text" value={lookupId} onChange={(e) => setLookupId(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") setSelectedEntity(lookupId.trim() || null); }}
                  placeholder="Enter entity ID (e.g. ENT-0042)"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors" />
                <button onClick={() => setSelectedEntity(lookupId.trim() || null)}
                  className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm rounded-lg transition-colors font-semibold">
                  Load
                </button>
              </div>

              {!selectedEntity && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-3">
                    <Icon d={icons.users} size={22} className="text-slate-500" />
                  </div>
                  <p className="text-sm text-slate-400">Select an entity from the leaderboard</p>
                  <p className="text-xs text-slate-500 mt-1">or enter an ID above</p>
                </div>
              )}

              {selectedEntity && !profile && (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <p className="text-sm text-red-400">No profile found for "{selectedEntity}"</p>
                  <p className="text-xs text-slate-500 mt-1">Try ENT-0042, ENT-1183, or ENT-0091</p>
                </div>
              )}

              {profile && (
                <div className="space-y-5">
                  {/* Score header */}
                  <div className={`flex items-center justify-between p-4 rounded-xl border ${RISK_CONFIG[profile.level].border} ${RISK_CONFIG[profile.level].bg}`}>
                    <div>
                      <div className={`text-3xl font-black ${RISK_CONFIG[profile.level].text}`}>{profile.score.toFixed(4)}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{selectedEntity}</div>
                    </div>
                    <div className="text-right">
                      <RiskBadge level={profile.level} />
                      <div className="text-xs text-slate-500 mt-1">Updated just now</div>
                    </div>
                  </div>

                  {/* Score trend sparkline */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-medium text-slate-300">Score History (last {profile.history.length} readings)</span>
                      <span className={`text-xs font-mono ${RISK_CONFIG[profile.level].text}`}>
                        {profile.history[0].toFixed(2)} → {profile.score.toFixed(4)}
                      </span>
                    </div>
                    <div className="bg-slate-900 rounded-lg px-2 py-1">
                      <MiniLineChart data={profile.history} color={RISK_CONFIG[profile.level].color} />
                    </div>
                  </div>

                  {/* Component breakdown */}
                  <div>
                    <p className="text-xs font-medium text-slate-300 mb-2">Component Scores · F5.3</p>
                    <div className="space-y-2">
                      {Object.entries(profile.components).map(([k, v]) => (
                        <div key={k}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-400">{componentLabels[k] ?? k}</span>
                            <span className={`font-mono font-semibold ${RISK_CONFIG[profile.level].text}`}>{(v as number).toFixed(4)}</span>
                          </div>
                          <ScoreBar score={v as number} level={profile.level} showValue={false} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risk factors */}
                  <div>
                    <p className="text-xs font-medium text-slate-300 mb-2">Risk Factors</p>
                    <ul className="space-y-1.5">
                      {profile.factors.map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                          <span className={`mt-0.5 flex-shrink-0 ${RISK_CONFIG[profile.level].text}`}>▸</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── F5.7 Auto-update ── */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-xl p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-white">Auto-Update Risk Score</h2>
                <p className="text-xs text-slate-400">Trigger real-time score recalculation on events · F5.7</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-blue-400 bg-blue-950/30 border border-blue-500/20 px-2.5 py-1 rounded-full">
                <Icon d={icons.zap} size={11} className="text-blue-400" />
                Auto-updates enabled
              </div>
            </div>
            <div className="flex flex-wrap gap-3 items-end">
              <div>
                <label className="text-xs font-medium text-slate-400 mb-1 block">Entity ID</label>
                <input type="text" value={autoEntityId} onChange={(e) => setAutoEntityId(e.target.value)}
                  placeholder="e.g. ENT-0042"
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors w-48" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400 mb-1 block">Trigger Event</label>
                <select value={autoTrigger} onChange={(e) => setAutoTrigger(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-colors">
                  <option value="new_transaction">New Transaction</option>
                  <option value="alert_resolution">Alert Resolution</option>
                  <option value="watchlist_match">Watchlist Match</option>
                </select>
              </div>
              <button onClick={handleAutoUpdate} disabled={!autoEntityId}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-semibold rounded-lg transition-colors">
                Trigger Update
              </button>

              {autoResult && (
                <div className="flex items-center gap-4 px-4 py-2.5 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-sm">
                  <span className="text-emerald-400 font-semibold">Updated</span>
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="font-mono text-slate-400">{autoResult.prev.toFixed(4)}</span>
                    <span className="text-slate-500">→</span>
                    <span className={`font-mono font-bold ${RISK_CONFIG[autoResult.level].text}`}>{autoResult.next.toFixed(4)}</span>
                  </div>
                  <RiskBadge level={autoResult.level} />
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
