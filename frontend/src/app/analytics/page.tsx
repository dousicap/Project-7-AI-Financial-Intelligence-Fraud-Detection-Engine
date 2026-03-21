"use client";

import React, { useState } from "react";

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
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  database: "M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5z",
  search: "M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4zM21 21l-4.35-4.35",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  globe: "M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert },
  { label: "Risk Scoring", href: "/risk-scoring", icon: icons.chart },
  { label: "ML Models", href: "/ml-models", icon: icons.brain },
  { label: "Analytics", href: "/analytics", icon: icons.trending, active: true },
  { label: "Case Management", href: "/case-management", icon: icons.search },
  { label: "Entities", href: "/entities", icon: icons.users },
  { label: "Rules Engine", href: "/rules-engine", icon: icons.settings },
  { label: "Network Graph", href: "/network-graph", icon: icons.network },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

const trendBars = [40, 55, 45, 72, 58, 90, 67, 48, 83, 71, 62, 88, 74, 55, 69, 92, 78, 64, 55, 81, 70, 58, 76, 95, 84, 72, 61, 88, 76, 65];
const volumeBars = [120, 145, 135, 160, 148, 175, 162, 142, 168, 155, 149, 172, 164, 151, 159, 180, 167, 153, 145, 171, 163, 152, 165, 188, 177, 166, 154, 178, 169, 157];
const maxVol = Math.max(...volumeBars);

export default function AnalyticsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dateRange, setDateRange] = useState("30d");

  return (
    <div className="min-h-screen bg-[#020817] flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} shrink-0 bg-[#0b1628] border-r border-slate-800/60 flex flex-col transition-all duration-300 fixed inset-y-0 left-0 z-40`}>
        <div className="h-16 flex items-center px-4 border-b border-slate-800/60 gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
            <Icon d={icons.shield} size={16} className="text-white" />
          </div>
          {sidebarOpen && <span className="font-bold text-white text-sm tracking-tight truncate">FinShield <span className="text-blue-400">AI</span></span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-slate-500 hover:text-slate-300 shrink-0">
            <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d={sidebarOpen ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
            </svg>
          </button>
        </div>
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map(item => (
            <a key={item.label} href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors mb-0.5 ${
                item.active
                  ? "bg-blue-600/20 text-blue-300 border border-blue-600/30"
                  : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/60"
              }`}>
              <Icon d={item.icon} size={16} className="shrink-0" />
              {sidebarOpen && <span className="truncate font-medium">{item.label}</span>}
            </a>
          ))}
        </nav>
        {sidebarOpen && (
          <div className="p-4 border-t border-slate-800/60">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
              <div>
                <p className="text-slate-200 text-xs font-semibold">Admin User</p>
                <p className="text-slate-500 text-[10px]">admin@finshield.local</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <main className={`flex-1 ${sidebarOpen ? "ml-60" : "ml-16"} transition-all duration-300`}>
        <header className="h-16 bg-[#0b1628]/80 backdrop-blur border-b border-slate-800/60 flex items-center justify-between px-6 sticky top-0 z-30">
          <div>
            <h1 className="text-white font-bold text-lg">Analytics</h1>
            <p className="text-slate-500 text-xs">Fraud trends, patterns &amp; model performance</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-800/60 border border-slate-700/60 rounded-lg p-0.5 text-xs">
              {["24h", "7d", "30d", "90d"].map(r => (
                <button
                  key={r}
                  onClick={() => setDateRange(r)}
                  className={`px-3 py-1.5 rounded-md transition-colors ${dateRange === r ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
                >
                  {r}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors">
              <Icon d={icons.download} size={13} />
              Export Report
            </button>
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* KPI cards */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total Transactions", value: "4.28M", delta: "+8.3%", up: true, color: "text-blue-400", bg: "bg-blue-950/40" },
              { label: "Fraud Detected", value: "83,247", delta: "-2.1% rate", up: true, color: "text-red-400", bg: "bg-red-950/40" },
              { label: "Avg Fraud Score", value: "0.247", delta: "+0.012 vs prior", up: false, color: "text-yellow-400", bg: "bg-yellow-950/40" },
              { label: "True Positive Rate", value: "94.2%", delta: "+1.4% vs prior", up: true, color: "text-emerald-400", bg: "bg-emerald-950/40" },
            ].map(c => (
              <div key={c.label} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-5">
                <p className="text-slate-400 text-sm mb-3">{c.label}</p>
                <p className={`text-2xl font-bold ${c.color} mb-1`}>{c.value}</p>
                <p className={`text-xs font-medium ${c.up ? "text-emerald-400" : "text-red-400"}`}>{c.delta}</p>
              </div>
            ))}
          </div>

          {/* Fraud Trends + Transaction Volume */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Fraud Trends */}
            <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
                <div>
                  <h2 className="text-white font-semibold text-sm">Fraud Trends</h2>
                  <p className="text-slate-500 text-xs mt-0.5">Daily fraud count — last 30 days</p>
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" />Fraud Count</span>
                  <span className="flex items-center gap-1.5 text-slate-500"><span className="w-2 h-2 rounded-full bg-blue-500" />Fraud Rate</span>
                </div>
              </div>
              <div className="p-5">
                <div className="h-48 flex items-end gap-1 relative">
                  {/* Y-axis labels */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    {[100, 75, 50, 25, 0].map(v => (
                      <div key={v} className="flex items-center gap-2">
                        <span className="text-[9px] text-slate-600 w-5 text-right">{v}</span>
                        <div className="flex-1 border-t border-slate-800/40" />
                      </div>
                    ))}
                  </div>
                  {/* Bars */}
                  <div className="flex-1 flex items-end gap-0.5 ml-7 h-full">
                    {trendBars.map((v, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer">
                        <div
                          className="w-full rounded-t-sm bg-gradient-to-t from-red-700 to-red-500 opacity-80 hover:opacity-100 transition-opacity relative"
                          style={{ height: `${v}%` }}
                        >
                          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{v}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between mt-2 ml-7 text-[9px] text-slate-600">
                  <span>Feb 15</span><span>Feb 22</span><span>Mar 1</span><span>Mar 8</span><span>Mar 15</span>
                </div>
              </div>
            </div>

            {/* Transaction Volume */}
            <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
                <div>
                  <h2 className="text-white font-semibold text-sm">Transaction Volume</h2>
                  <p className="text-slate-500 text-xs mt-0.5">Daily volume (thousands) — last 30 days</p>
                </div>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" />Volume</span>
                  <span className="flex items-center gap-1.5 text-slate-500"><span className="w-2 h-2 rounded-full bg-emerald-500" />Completed</span>
                </div>
              </div>
              <div className="p-5">
                <div className="h-48 flex items-end gap-0.5 ml-7 relative">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none ml-0">
                    {[200, 150, 100, 50, 0].map(v => (
                      <div key={v} className="flex items-center gap-2">
                        <span className="text-[9px] text-slate-600 w-5 text-right">{v}</span>
                        <div className="flex-1 border-t border-slate-800/40" />
                      </div>
                    ))}
                  </div>
                  <div className="flex-1 flex items-end gap-0.5 h-full">
                    {volumeBars.map((v, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end group cursor-pointer">
                        <div
                          className="w-full rounded-t-sm bg-gradient-to-t from-blue-800 to-blue-500 opacity-70 hover:opacity-100 transition-opacity"
                          style={{ height: `${(v / maxVol) * 100}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between mt-2 ml-7 text-[9px] text-slate-600">
                  <span>Feb 15</span><span>Feb 22</span><span>Mar 1</span><span>Mar 8</span><span>Mar 15</span>
                </div>
              </div>
            </div>
          </div>

          {/* Geographic Distribution + Model Performance */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Geographic */}
            <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
                <div>
                  <h2 className="text-white font-semibold text-sm">Geographic Distribution</h2>
                  <p className="text-slate-500 text-xs mt-0.5">Fraud incidents by country</p>
                </div>
                <Icon d={icons.globe} size={16} className="text-slate-600" />
              </div>
              <div className="p-5">
                {/* Placeholder world map */}
                <div className="h-40 relative rounded-lg bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/40 overflow-hidden mb-4 flex items-center justify-center">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, #3b82f6 0%, transparent 40%), radial-gradient(circle at 70% 60%, #ef4444 0%, transparent 30%), radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 35%)" }} />
                  <span className="text-slate-600 text-xs font-medium z-10">World Heatmap — Geographic Risk Distribution</span>
                  {/* Simulated hotspots */}
                  {[
                    { top: "35%", left: "22%", size: 24, color: "bg-red-500", label: "US" },
                    { top: "30%", left: "48%", size: 18, color: "bg-orange-500", label: "EU" },
                    { top: "35%", left: "72%", size: 20, color: "bg-red-600", label: "CN" },
                    { top: "55%", left: "35%", size: 12, color: "bg-yellow-500", label: "BR" },
                    { top: "40%", left: "62%", size: 10, color: "bg-orange-400", label: "RU" },
                  ].map(spot => (
                    <div
                      key={spot.label}
                      className={`absolute ${spot.color} rounded-full opacity-70 animate-pulse flex items-center justify-center`}
                      style={{ top: spot.top, left: spot.left, width: spot.size, height: spot.size }}
                    >
                      <span className="text-white text-[7px] font-bold">{spot.label}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {[
                    { country: "United States", code: "US", count: 28420, pct: 34 },
                    { country: "China", code: "CN", count: 18340, pct: 22 },
                    { country: "Russia", code: "RU", count: 12150, pct: 15 },
                    { country: "Germany", code: "DE", count: 8420, pct: 10 },
                    { country: "Brazil", code: "BR", count: 6120, pct: 7 },
                  ].map(c => (
                    <div key={c.code} className="flex items-center gap-3">
                      <span className="text-slate-500 text-[10px] font-mono w-6">{c.code}</span>
                      <span className="text-slate-300 text-xs flex-1">{c.country}</span>
                      <div className="w-24 h-1.5 bg-slate-800 rounded-full">
                        <div className="h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-400" style={{ width: `${c.pct}%` }} />
                      </div>
                      <span className="text-slate-400 text-[10px] w-14 text-right">{c.count.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Model Performance */}
            <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
                <div>
                  <h2 className="text-white font-semibold text-sm">Model Performance</h2>
                  <p className="text-slate-500 text-xs mt-0.5">Active models · current metrics</p>
                </div>
              </div>
              <div className="p-5 space-y-4">
                {[
                  { name: "Fraud Classifier v2.4", type: "XGBoost", precision: 0.942, recall: 0.887, f1: 0.914, auc: 0.967, status: "active" },
                  { name: "Anomaly Detector v1.8", type: "Isolation Forest", precision: 0.871, recall: 0.823, f1: 0.846, auc: 0.931, status: "active" },
                  { name: "Behavioral Profiler v3.1", type: "Neural Net", precision: 0.908, recall: 0.856, f1: 0.881, auc: 0.948, status: "active" },
                ].map(m => (
                  <div key={m.name} className="bg-slate-900/60 rounded-lg p-4 border border-slate-800/40">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-white text-xs font-semibold">{m.name}</p>
                        <p className="text-slate-500 text-[10px]">{m.type}</p>
                      </div>
                      <span className="text-[10px] text-emerald-300 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full">Active</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: "Precision", value: m.precision },
                        { label: "Recall", value: m.recall },
                        { label: "F1", value: m.f1 },
                        { label: "AUC-ROC", value: m.auc },
                      ].map(metric => (
                        <div key={metric.label}>
                          <p className="text-slate-500 text-[9px] mb-1">{metric.label}</p>
                          <p className="text-white text-xs font-bold">{(metric.value * 100).toFixed(1)}%</p>
                          <div className="w-full h-1 bg-slate-800 rounded-full mt-1">
                            <div className="h-1 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" style={{ width: `${metric.value * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Fraud Patterns */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
              <h2 className="text-white font-semibold text-sm">Top Fraud Patterns</h2>
              <a href="/analytics/patterns" className="text-blue-400 hover:text-blue-300 text-xs font-medium">View all →</a>
            </div>
            <div className="p-5 grid grid-cols-5 gap-4">
              {[
                { pattern: "Card Testing", count: 18420, pct: 82, color: "bg-red-500" },
                { pattern: "Account Takeover", count: 12350, pct: 67, color: "bg-orange-500" },
                { pattern: "Velocity Fraud", count: 9841, pct: 54, color: "bg-yellow-500" },
                { pattern: "Synthetic ID", count: 7420, pct: 41, color: "bg-purple-500" },
                { pattern: "Money Mule", count: 5210, pct: 28, color: "bg-blue-500" },
              ].map(p => (
                <div key={p.pattern} className="bg-slate-900/60 rounded-lg p-4 border border-slate-800/40 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 relative">
                    <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1e293b" strokeWidth="3" />
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="3"
                        strokeDasharray={`${p.pct} ${100 - p.pct}`}
                        className={p.color.replace("bg-", "text-")}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white rotate-0">{p.pct}%</span>
                  </div>
                  <p className="text-white text-xs font-semibold">{p.pattern}</p>
                  <p className="text-slate-500 text-[10px] mt-1">{p.count.toLocaleString()} cases</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
