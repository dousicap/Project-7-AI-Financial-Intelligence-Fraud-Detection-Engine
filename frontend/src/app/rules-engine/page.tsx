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
  chevronRight: "M9 18l6-6-6-6",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  trash: "M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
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
  { label: "Rules Engine", href: "/rules-engine", icon: icons.settings, active: true },
  { label: "Network Graph", href: "/network-graph", icon: icons.network },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

type RuleCategory = "velocity" | "amount" | "geography" | "pattern" | "device" | "custom";
type Severity = "critical" | "high" | "medium" | "low";

interface Rule {
  id: string;
  name: string;
  description: string;
  category: RuleCategory;
  severity: Severity;
  active: boolean;
  priority: number;
  hitCount: number;
  fpRate: number;
  action: string;
  createdBy: string;
  lastTriggered: string;
}

const rulesData: Rule[] = [
  { id: "RULE-VEL-001", name: "High Frequency Transaction Burst", description: "Flag entities with >10 transactions in 60 seconds", category: "velocity", severity: "critical", active: true, priority: 1, hitCount: 18420, fpRate: 0.032, action: "Block + Alert", createdBy: "System", lastTriggered: "2 min ago" },
  { id: "RULE-GEO-002", name: "Impossible Travel Detection", description: "Flag transactions that are geographically impossible given prior location and elapsed time", category: "geography", severity: "high", active: true, priority: 2, hitCount: 9841, fpRate: 0.047, action: "Flag + Alert", createdBy: "Maria L.", lastTriggered: "15 min ago" },
  { id: "RULE-AMT-003", name: "Large Amount Threshold", description: "Flag transactions exceeding $50,000 from accounts with <90 days history", category: "amount", severity: "high", active: true, priority: 3, hitCount: 5204, fpRate: 0.121, action: "Flag + Review", createdBy: "System", lastTriggered: "31 min ago" },
  { id: "RULE-AMT-007", name: "Structured Amount Pattern", description: "Detect multiple transactions just below reporting thresholds ($250, $1,000, $10,000)", category: "amount", severity: "medium", active: true, priority: 4, hitCount: 12840, fpRate: 0.068, action: "Flag + Alert", createdBy: "James T.", lastTriggered: "22 min ago" },
  { id: "RULE-DEV-004", name: "New Device High Amount", description: "Flag transactions >$5,000 from a device seen for the first time", category: "device", severity: "high", active: true, priority: 5, hitCount: 3621, fpRate: 0.089, action: "Flag + Review", createdBy: "Sarah K.", lastTriggered: "1h ago" },
  { id: "RULE-GEO-005", name: "High-Risk Country Block", description: "Block transactions originating from OFAC-sanctioned countries", category: "geography", severity: "critical", active: true, priority: 1, hitCount: 2104, fpRate: 0.008, action: "Block + Alert", createdBy: "System", lastTriggered: "25 min ago" },
  { id: "RULE-PAT-006", name: "Round Amount Velocity", description: "Flag sequences of round-amount transactions (e.g., $100, $100, $100) within 1 hour", category: "pattern", severity: "medium", active: false, priority: 8, hitCount: 4120, fpRate: 0.142, action: "Flag", createdBy: "Tom R.", lastTriggered: "2d ago" },
  { id: "RULE-VEL-008", name: "Cross-Border Velocity", description: "Flag >3 cross-border transactions to different countries within 24 hours", category: "velocity", severity: "high", active: true, priority: 6, hitCount: 1847, fpRate: 0.055, action: "Flag + Alert", createdBy: "Maria L.", lastTriggered: "4h ago" },
  { id: "RULE-DEV-009", name: "VPN / TOR Exit Node Detection", description: "Flag transactions originating from known VPN or TOR exit nodes", category: "device", severity: "medium", active: true, priority: 7, hitCount: 6420, fpRate: 0.203, action: "Flag + Score Boost", createdBy: "System", lastTriggered: "8 min ago" },
  { id: "RULE-CUS-010", name: "KYC Expired High Amount", description: "Block transactions >$1,000 for entities with expired KYC verification", category: "custom", severity: "high", active: false, priority: 9, hitCount: 892, fpRate: 0.015, action: "Block", createdBy: "Admin", lastTriggered: "1w ago" },
];

function categoryBadge(c: RuleCategory) {
  const cfg: Record<RuleCategory, string> = {
    velocity: "bg-blue-950/60 text-blue-300 border-blue-800/60",
    amount: "bg-purple-950/60 text-purple-300 border-purple-800/60",
    geography: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60",
    pattern: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    device: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    custom: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[c];
}

function severityBadge(s: Severity) {
  const cfg: Record<Severity, string> = {
    critical: "bg-red-950/60 text-red-300 border-red-800/60",
    high: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    medium: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    low: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[s];
}

export default function RulesEnginePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [rules, setRules] = useState<Rule[]>(rulesData);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const filtered = rules.filter(r => {
    const matchCat = categoryFilter === "all" || r.category === categoryFilter;
    const matchStatus = statusFilter === "all" || (statusFilter === "active" ? r.active : !r.active);
    return matchCat && matchStatus;
  });

  const activeCount = rules.filter(r => r.active).length;
  const totalHits = rules.reduce((s, r) => s + r.hitCount, 0);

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
            <h1 className="text-white font-bold text-lg">Rules Engine</h1>
            <p className="text-slate-500 text-xs">{activeCount} active rules · {totalHits.toLocaleString()} total hits</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="/rules-engine/create" className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
              <Icon d={icons.plus} size={13} />
              Create Rule
            </a>
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="p-6 space-y-5">
          {/* Summary */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Active Rules", value: activeCount, color: "text-emerald-400" },
              { label: "Total Hits Today", value: "24,820", color: "text-blue-400" },
              { label: "Avg False Positive Rate", value: "7.8%", color: "text-yellow-400" },
              { label: "Rules Triggering Blocks", value: "2", color: "text-red-400" },
            ].map(s => (
              <div key={s.label} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-2">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4 flex items-center gap-3">
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Categories</option>
              <option value="velocity">Velocity</option>
              <option value="amount">Amount</option>
              <option value="geography">Geography</option>
              <option value="pattern">Pattern</option>
              <option value="device">Device</option>
              <option value="custom">Custom</option>
            </select>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">Active &amp; Inactive</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
            </select>
            <span className="text-slate-600 text-xs ml-auto">{filtered.length} rules shown</span>
          </div>

          {/* Rules table */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Rule ID", "Rule Name", "Category", "Severity", "Priority", "Action", "Hits (All Time)", "False Positive Rate", "Last Triggered", "Status"].map(h => (
                      <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map(r => (
                    <tr key={r.id} className={`hover:bg-slate-800/20 transition-colors group ${!r.active ? "opacity-50" : ""}`}>
                      <td className="px-5 py-4">
                        <span className="text-slate-400 font-mono text-[10px]">{r.id}</span>
                      </td>
                      <td className="px-5 py-4 max-w-[200px]">
                        <p className="text-white text-xs font-semibold truncate">{r.name}</p>
                        <p className="text-slate-600 text-[10px] mt-0.5 truncate">{r.description}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${categoryBadge(r.category)}`}>
                          {r.category.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityBadge(r.severity)}`}>
                          {r.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="w-7 h-7 rounded-lg bg-slate-800/80 flex items-center justify-center">
                          <span className="text-slate-300 text-xs font-bold">{r.priority}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <Icon d={icons.zap} size={11} className="text-yellow-400" />
                          <span className="text-slate-300 text-xs">{r.action}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-white text-xs font-semibold">{r.hitCount.toLocaleString()}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1 bg-slate-800 rounded-full">
                            <div
                              className={`h-1 rounded-full ${r.fpRate > 0.15 ? "bg-red-500" : r.fpRate > 0.08 ? "bg-yellow-500" : "bg-emerald-500"}`}
                              style={{ width: `${r.fpRate * 100 * 4}%`, maxWidth: "100%" }}
                            />
                          </div>
                          <span className={`text-xs font-mono ${r.fpRate > 0.15 ? "text-red-400" : r.fpRate > 0.08 ? "text-yellow-400" : "text-emerald-400"}`}>
                            {(r.fpRate * 100).toFixed(1)}%
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-500 text-[11px]">{r.lastTriggered}</span>
                      </td>
                      <td className="px-5 py-4">
                        {/* Toggle switch */}
                        <button
                          onClick={() => toggleRule(r.id)}
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${r.active ? "bg-blue-600" : "bg-slate-700"}`}
                        >
                          <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${r.active ? "translate-x-4" : "translate-x-0.5"}`} />
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a href={`/rules-engine/${r.id}`} className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors">
                            <Icon d={icons.edit} size={13} />
                          </a>
                          <button className="p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors">
                            <Icon d={icons.trash} size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
