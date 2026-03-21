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
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  maximize: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  zoomIn: "M11 8v6M8 11h6M21 21l-4.35-4.35M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4z",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert },
  { label: "Risk Scoring", href: "/risk-scoring", icon: icons.chart },
  { label: "ML Models", href: "/ml-models", icon: icons.brain },
  { label: "Analytics", href: "/analytics", icon: icons.trending },
  { label: "Case Management", href: "/case-management", icon: icons.search },
  { label: "Entities", href: "/entities", icon: icons.users },
  { label: "Rules Engine", href: "/rules-engine", icon: icons.settings },
  { label: "Network Graph", href: "/network-graph", icon: icons.network, active: true },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

// Static SVG nodes and edges for the placeholder
const nodes = [
  { id: "ENT-0042", x: 320, y: 200, r: 22, risk: "critical", label: "ENT-0042" },
  { id: "ENT-0017", x: 500, y: 140, r: 18, risk: "critical", label: "ENT-0017" },
  { id: "ENT-1183", x: 180, y: 300, r: 14, risk: "high", label: "ENT-1183" },
  { id: "ENT-0091", x: 440, y: 320, r: 12, risk: "high", label: "ENT-0091" },
  { id: "ENT-2247", x: 260, y: 420, r: 10, risk: "medium", label: "ENT-2247" },
  { id: "ENT-3301", x: 580, y: 280, r: 10, risk: "low", label: "ENT-3301" },
  { id: "ENT-0884", x: 650, y: 180, r: 12, risk: "low", label: "ENT-0884" },
  { id: "ENT-0563", x: 140, y: 170, r: 10, risk: "high", label: "ENT-0563" },
  { id: "ENT-2891", x: 380, y: 400, r: 8, risk: "low", label: "ENT-2891" },
  { id: "ENT-1102", x: 520, y: 420, r: 8, risk: "medium", label: "ENT-1102" },
];

const edges = [
  { s: "ENT-0042", t: "ENT-0017", w: 3 },
  { s: "ENT-0042", t: "ENT-1183", w: 2 },
  { s: "ENT-0042", t: "ENT-0091", w: 2.5 },
  { s: "ENT-0017", t: "ENT-0884", w: 1.5 },
  { s: "ENT-0017", t: "ENT-3301", w: 1 },
  { s: "ENT-1183", t: "ENT-2247", w: 1 },
  { s: "ENT-0091", t: "ENT-2891", w: 1 },
  { s: "ENT-0563", t: "ENT-1183", w: 1.5 },
  { s: "ENT-3301", t: "ENT-1102", w: 1 },
  { s: "ENT-2891", t: "ENT-1102", w: 1 },
  { s: "ENT-0042", t: "ENT-2247", w: 1.5 },
];

function nodeColor(risk: string) {
  if (risk === "critical") return { fill: "#7f1d1d", stroke: "#ef4444" };
  if (risk === "high") return { fill: "#431407", stroke: "#f97316" };
  if (risk === "medium") return { fill: "#422006", stroke: "#eab308" };
  return { fill: "#0c1a0e", stroke: "#22c55e" };
}

function getNode(id: string) {
  return nodes.find(n => n.id === id)!;
}

export default function NetworkGraphPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [riskFilter, setRiskFilter] = useState("all");
  const [zoom, setZoom] = useState(1);

  const visibleNodes = riskFilter === "all" ? nodes : nodes.filter(n => n.risk === riskFilter);
  const visibleNodeIds = new Set(visibleNodes.map(n => n.id));
  const visibleEdges = edges.filter(e => visibleNodeIds.has(e.s) && visibleNodeIds.has(e.t));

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
      <main className={`flex-1 ${sidebarOpen ? "ml-60" : "ml-16"} transition-all duration-300 flex flex-col`}>
        <header className="h-16 bg-[#0b1628]/80 backdrop-blur border-b border-slate-800/60 flex items-center justify-between px-6 sticky top-0 z-30 shrink-0">
          <div>
            <h1 className="text-white font-bold text-lg">Network Graph</h1>
            <p className="text-slate-500 text-xs">Transaction network · {visibleNodes.length} entities · {visibleEdges.length} connections</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Graph canvas */}
          <div className="flex-1 relative bg-[#050d1a] overflow-hidden">
            {/* Grid background */}
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e3a5f" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Network SVG */}
            <svg
              className="absolute inset-0 w-full h-full cursor-grab"
              viewBox="0 0 800 560"
              preserveAspectRatio="xMidYMid meet"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
            >
              {/* Fraud ring highlight */}
              <ellipse cx="385" cy="235" rx="180" ry="130" fill="rgba(239,68,68,0.04)" stroke="rgba(239,68,68,0.15)" strokeWidth="1" strokeDasharray="6 4" />
              <text x="385" y="95" textAnchor="middle" fill="rgba(239,68,68,0.4)" fontSize="10" fontFamily="monospace">Suspected Fraud Ring</text>

              {/* Edges */}
              {visibleEdges.map((e, i) => {
                const s = getNode(e.s);
                const t = getNode(e.t);
                const isSuspect = (e.s === "ENT-0042" || e.t === "ENT-0042") && e.w >= 2;
                return (
                  <line
                    key={i}
                    x1={s.x} y1={s.y} x2={t.x} y2={t.y}
                    stroke={isSuspect ? "rgba(239,68,68,0.5)" : "rgba(99,132,255,0.2)"}
                    strokeWidth={e.w}
                    strokeDasharray={isSuspect ? "0" : "0"}
                  />
                );
              })}

              {/* Nodes */}
              {visibleNodes.map(n => {
                const c = nodeColor(n.risk);
                const isSelected = selectedNode === n.id;
                return (
                  <g key={n.id} onClick={() => setSelectedNode(isSelected ? null : n.id)} className="cursor-pointer">
                    {isSelected && (
                      <circle cx={n.x} cy={n.y} r={n.r + 8} fill="none" stroke="#60a5fa" strokeWidth={1.5} strokeDasharray="4 3" className="animate-spin" style={{ animationDuration: "8s" }} />
                    )}
                    <circle cx={n.x} cy={n.y} r={n.r} fill={c.fill} stroke={c.stroke} strokeWidth={isSelected ? 2.5 : 1.5} />
                    <text x={n.x} y={n.y + n.r + 12} textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">{n.label}</text>
                  </g>
                );
              })}
            </svg>

            {/* Zoom controls */}
            <div className="absolute bottom-4 left-4 flex flex-col gap-1">
              <button onClick={() => setZoom(z => Math.min(z + 0.2, 3))} className="w-8 h-8 bg-slate-800/80 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Icon d={icons.plus} size={14} />
              </button>
              <button onClick={() => setZoom(1)} className="w-8 h-8 bg-slate-800/80 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors text-[10px] font-bold">
                1:1
              </button>
              <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.4))} className="w-8 h-8 bg-slate-800/80 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                <Icon d={icons.minus} size={14} />
              </button>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 bg-slate-900/90 border border-slate-800 rounded-lg p-3 space-y-1.5">
              <p className="text-slate-500 text-[9px] font-semibold uppercase tracking-wider mb-2">Node Risk</p>
              {[
                { label: "Critical", color: "bg-red-500" },
                { label: "High", color: "bg-orange-500" },
                { label: "Medium", color: "bg-yellow-500" },
                { label: "Low", color: "bg-emerald-500" },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                  <span className="text-slate-400 text-[10px]">{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Controls panel */}
          <div className="w-64 shrink-0 bg-[#0b1628] border-l border-slate-800/60 flex flex-col overflow-y-auto">
            <div className="p-4 border-b border-slate-800/60">
              <h3 className="text-white font-semibold text-xs mb-4">Graph Controls</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">Date Range</label>
                  <select className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-600/60">
                    <option>Last 24 hours</option>
                    <option>Last 7 days</option>
                    <option selected>Last 30 days</option>
                    <option>Last 90 days</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">Risk Filter</label>
                  <div className="space-y-1.5">
                    {["all", "critical", "high", "medium", "low"].map(r => (
                      <label key={r} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="risk"
                          checked={riskFilter === r}
                          onChange={() => setRiskFilter(r)}
                          className="accent-blue-500"
                        />
                        <span className="text-slate-400 text-xs capitalize">{r === "all" ? "All Risks" : r}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">Amount Range</label>
                  <div className="space-y-2">
                    <input placeholder="Min ($)" className="w-full bg-slate-900/60 border border-slate-700/60 rounded px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-600/60" />
                    <input placeholder="Max ($)" className="w-full bg-slate-900/60 border border-slate-700/60 rounded px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-blue-600/60" />
                  </div>
                </div>

                <div>
                  <label className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">Display Options</label>
                  <div className="space-y-2">
                    {["Show Fraud Rings", "Show Edge Labels", "Highlight Clusters"].map(opt => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer">
                        <div className="w-8 h-4 bg-blue-600 rounded-full flex items-center px-0.5">
                          <div className="w-3 h-3 bg-white rounded-full translate-x-3.5" />
                        </div>
                        <span className="text-slate-400 text-xs">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Selected node info */}
            {selectedNode && (
              <div className="p-4 border-t border-slate-800/60">
                <h3 className="text-white font-semibold text-xs mb-3">Node Detail</h3>
                <div className="bg-slate-900/60 rounded-lg p-3 space-y-2">
                  <p className="text-blue-400 font-mono text-sm font-bold">{selectedNode}</p>
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Risk Level</span>
                      <span className="text-red-400 font-bold">CRITICAL</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Connections</span>
                      <span className="text-slate-300">4 entities</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Transactions</span>
                      <span className="text-slate-300">284</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Alerts</span>
                      <span className="text-red-400">8 open</span>
                    </div>
                  </div>
                  <a href={`/entities/${selectedNode}`} className="block text-center text-[10px] text-blue-400 hover:text-blue-300 mt-2 border border-blue-800/40 rounded py-1.5 hover:bg-blue-950/40 transition-colors">
                    View Entity Profile
                  </a>
                </div>
              </div>
            )}

            {/* Stats */}
            <div className="p-4 mt-auto border-t border-slate-800/60">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Nodes", value: visibleNodes.length },
                  { label: "Edges", value: visibleEdges.length },
                  { label: "Clusters", value: 2 },
                  { label: "Fraud Rings", value: 1 },
                ].map(s => (
                  <div key={s.label} className="bg-slate-900/60 rounded p-2 text-center">
                    <p className="text-white text-sm font-bold">{s.value}</p>
                    <p className="text-slate-500 text-[9px]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
