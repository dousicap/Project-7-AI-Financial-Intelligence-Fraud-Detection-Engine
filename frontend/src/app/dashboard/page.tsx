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
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  check: "M20 6 9 17l-5-5",
  arrow: "M5 12h14M12 5l7 7-7 7",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  database: "M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5z",
  search: "M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4zM21 21l-4.35-4.35",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home, active: true },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert },
  { label: "Risk Scoring", href: "/risk-scoring", icon: icons.chart },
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

const stats = [
  { label: "Transactions Today", value: "142,847", delta: "+12.4%", up: true, icon: icons.activity, color: "text-blue-400", bg: "bg-blue-950/40" },
  { label: "Active Alerts", value: "38", delta: "-8 resolved", up: false, icon: icons.alert, color: "text-red-400", bg: "bg-red-950/40" },
  { label: "Avg Fraud Score", value: "0.247", delta: "+0.03 vs yesterday", up: false, icon: icons.zap, color: "text-yellow-400", bg: "bg-yellow-950/40" },
  { label: "Fraud Rate", value: "1.94%", delta: "-0.2% vs last week", up: true, icon: icons.shield, color: "text-emerald-400", bg: "bg-emerald-950/40" },
];

const recentAlerts = [
  { id: "ALT-4821", type: "Velocity", severity: "critical", entity: "ENT-0042", amount: "$14,200", time: "2 min ago" },
  { id: "ALT-4820", type: "ML Detection", severity: "high", entity: "ENT-1183", amount: "$3,800", time: "8 min ago" },
  { id: "ALT-4819", type: "Geo Anomaly", severity: "high", entity: "ENT-0091", amount: "$890", time: "15 min ago" },
  { id: "ALT-4818", type: "Rule Trigger", severity: "medium", entity: "ENT-2247", amount: "$220", time: "22 min ago" },
  { id: "ALT-4817", type: "Watchlist", severity: "critical", entity: "ENT-0017", amount: "$67,000", time: "31 min ago" },
];

const quickAccess = [
  { label: "Risk Scoring", desc: "Entity risk profiles & score history", href: "/risk-scoring", icon: icons.chart, gradient: "from-blue-500 to-indigo-600" },
  { label: "ML Models", desc: "Registry, inference & retraining", href: "/ml-models", icon: icons.brain, gradient: "from-indigo-500 to-violet-600" },
  { label: "Fraud Alerts", desc: "Investigate & resolve alerts", href: "/fraud-alerts", icon: icons.alert, gradient: "from-red-500 to-orange-600" },
  { label: "Analytics", desc: "Trends, heatmaps & reports", href: "/analytics", icon: icons.trending, gradient: "from-emerald-500 to-teal-600" },
];

function severityBadge(s: string) {
  const cfg: Record<string, string> = {
    critical: "bg-red-950/60 text-red-300 border-red-800/60",
    high: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    medium: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    low: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[s] ?? cfg.low;
}

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#020817] flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} shrink-0 bg-[#0b1628] border-r border-slate-800/60 flex flex-col transition-all duration-300 fixed inset-y-0 left-0 z-40`}>
        {/* Logo */}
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
        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map(item => (
            <a key={item.label} href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors mb-0.5 group ${
                item.active
                  ? "bg-blue-600/20 text-blue-300 border border-blue-600/30"
                  : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/60"
              }`}>
              <Icon d={item.icon} size={16} className="shrink-0" />
              {sidebarOpen && <span className="truncate font-medium">{item.label}</span>}
            </a>
          ))}
        </nav>
        {/* User */}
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

      {/* Main content */}
      <main className={`flex-1 ${sidebarOpen ? "ml-60" : "ml-16"} transition-all duration-300`}>
        {/* Topbar */}
        <header className="h-16 bg-[#0b1628]/80 backdrop-blur border-b border-slate-800/60 flex items-center justify-between px-6 sticky top-0 z-30">
          <div>
            <h1 className="text-white font-bold text-lg">Overview Dashboard</h1>
            <p className="text-slate-500 text-xs">Real-time fraud intelligence · {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live · 1,247 tx/s
            </div>
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stat cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map(s => (
              <div key={s.label} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-5 hover:border-slate-700/60 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-400 text-sm">{s.label}</span>
                  <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center`}>
                    <Icon d={s.icon} size={16} className={s.color} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
                <div className={`text-xs font-medium ${s.up ? "text-emerald-400" : "text-red-400"}`}>{s.delta}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent alerts */}
            <div className="lg:col-span-2 bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60">
                <h2 className="text-white font-semibold text-sm">Recent Fraud Alerts</h2>
                <a href="/fraud-alerts" className="text-blue-400 hover:text-blue-300 text-xs font-medium transition-colors">View all →</a>
              </div>
              <div className="divide-y divide-slate-800/40">
                {recentAlerts.map(alert => (
                  <div key={alert.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-800/20 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-white text-xs font-mono font-bold">{alert.id}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityBadge(alert.severity)}`}>
                          {alert.severity.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-slate-500 text-xs">{alert.type} · {alert.entity}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-white text-sm font-semibold">{alert.amount}</div>
                      <div className="text-slate-600 text-[10px]">{alert.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick access */}
            <div className="space-y-3">
              <h2 className="text-white font-semibold text-sm px-1">Quick Access</h2>
              {quickAccess.map(item => (
                <a key={item.label} href={item.href}
                  className="flex items-center gap-4 bg-[#0f172a] border border-slate-800/60 hover:border-slate-700/60 rounded-xl p-4 transition-all hover:bg-slate-800/20 group">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon d={item.icon} size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{item.label}</p>
                    <p className="text-slate-500 text-xs">{item.desc}</p>
                  </div>
                  <Icon d={icons.arrow} size={14} className="text-slate-600 ml-auto group-hover:text-slate-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* System status */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-5">
            <h2 className="text-white font-semibold text-sm mb-4">System Status</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "ML Inference", status: "Operational", latency: "8ms", ok: true },
                { label: "Rules Engine", status: "Operational", latency: "3ms", ok: true },
                { label: "Event Stream", status: "Operational", latency: "12ms", ok: true },
                { label: "Risk Scorer", status: "Operational", latency: "5ms", ok: true },
              ].map(s => (
                <div key={s.label} className="bg-slate-900/60 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-2 h-2 rounded-full ${s.ok ? "bg-emerald-400" : "bg-red-400"} animate-pulse`} />
                    <span className="text-slate-300 text-xs font-semibold">{s.label}</span>
                  </div>
                  <p className={`text-xs ${s.ok ? "text-emerald-400" : "text-red-400"} font-medium`}>{s.status}</p>
                  <p className="text-slate-600 text-[10px] mt-0.5">Avg latency: {s.latency}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
