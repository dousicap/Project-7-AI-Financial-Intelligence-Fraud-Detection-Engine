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
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  database: "M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5z",
  search: "M11 4a7 7 0 1 0 0 14A7 7 0 0 0 11 4zM21 21l-4.35-4.35",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  chevronRight: "M9 18l6-6-6-6",
  externalLink: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity, active: true },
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

const transactions = [
  { id: "TXN-884201", external: "PAY-20240315-00421", entity: "ENT-0042", type: "Payment", channel: "Online", amount: "$14,200.00", currency: "USD", status: "flagged", risk: "critical", score: 0.91, country: "US", time: "2 min ago" },
  { id: "TXN-884200", external: "TRF-20240315-00420", entity: "ENT-1183", type: "Transfer", channel: "Wire", amount: "$3,800.00", currency: "USD", status: "completed", risk: "high", score: 0.72, country: "DE", time: "5 min ago" },
  { id: "TXN-884199", external: "WDR-20240315-00419", entity: "ENT-0091", type: "Withdrawal", channel: "ATM", amount: "$890.00", currency: "USD", status: "completed", risk: "medium", score: 0.45, country: "US", time: "12 min ago" },
  { id: "TXN-884198", external: "PAY-20240315-00418", entity: "ENT-2247", type: "Payment", channel: "POS", amount: "$220.50", currency: "USD", status: "completed", risk: "low", score: 0.08, country: "US", time: "18 min ago" },
  { id: "TXN-884197", external: "DEP-20240315-00417", entity: "ENT-0017", type: "Deposit", channel: "ACH", amount: "$67,000.00", currency: "USD", status: "blocked", risk: "critical", score: 0.97, country: "RU", time: "25 min ago" },
  { id: "TXN-884196", external: "PAY-20240315-00416", entity: "ENT-3301", type: "Payment", channel: "Mobile", amount: "$1,540.00", currency: "USD", status: "completed", risk: "low", score: 0.12, country: "US", time: "31 min ago" },
  { id: "TXN-884195", external: "TRF-20240315-00415", entity: "ENT-0884", type: "Transfer", channel: "Wire", amount: "$28,500.00", currency: "EUR", status: "pending", risk: "high", score: 0.68, country: "CN", time: "38 min ago" },
  { id: "TXN-884194", external: "REF-20240315-00414", entity: "ENT-1102", type: "Refund", channel: "Online", amount: "$350.00", currency: "USD", status: "completed", risk: "low", score: 0.05, country: "CA", time: "44 min ago" },
  { id: "TXN-884193", external: "PAY-20240315-00413", entity: "ENT-0563", type: "Payment", channel: "POS", amount: "$4,125.75", currency: "USD", status: "flagged", risk: "high", score: 0.76, country: "US", time: "51 min ago" },
  { id: "TXN-884192", external: "WDR-20240315-00412", entity: "ENT-2891", type: "Withdrawal", channel: "ATM", amount: "$500.00", currency: "USD", status: "completed", risk: "low", score: 0.09, country: "US", time: "58 min ago" },
];

function statusBadge(s: string) {
  const cfg: Record<string, string> = {
    completed: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60",
    flagged: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    blocked: "bg-red-950/60 text-red-300 border-red-800/60",
    pending: "bg-slate-800/60 text-slate-400 border-slate-700/60",
    reversed: "bg-purple-950/60 text-purple-300 border-purple-800/60",
  };
  return cfg[s] ?? cfg.pending;
}

function riskBadge(r: string) {
  const cfg: Record<string, string> = {
    critical: "bg-red-950/60 text-red-300 border-red-800/60",
    high: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    medium: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    low: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[r] ?? cfg.low;
}

function scoreColor(score: number) {
  if (score >= 0.8) return "text-red-400";
  if (score >= 0.6) return "text-orange-400";
  if (score >= 0.3) return "text-yellow-400";
  return "text-emerald-400";
}

export default function TransactionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const filtered = transactions.filter(t => {
    const matchSearch = search === "" || t.id.toLowerCase().includes(search.toLowerCase()) || t.entity.toLowerCase().includes(search.toLowerCase()) || t.external.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || t.status === statusFilter;
    const matchRisk = riskFilter === "all" || t.risk === riskFilter;
    return matchSearch && matchStatus && matchRisk;
  });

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
            <h1 className="text-white font-bold text-lg">Transactions</h1>
            <p className="text-slate-500 text-xs">Real-time transaction monitoring · 142,847 today</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live · 1,247 tx/s
            </div>
            <button className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors">
              <Icon d={icons.download} size={13} />
              Export
            </button>
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="p-6 space-y-5">
          {/* Summary cards */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total Today", value: "142,847", sub: "+12.4% vs yesterday", color: "text-blue-400", bg: "bg-blue-950/40" },
              { label: "Flagged", value: "284", sub: "Awaiting review", color: "text-yellow-400", bg: "bg-yellow-950/40" },
              { label: "Blocked", value: "47", sub: "Auto-blocked", color: "text-red-400", bg: "bg-red-950/40" },
              { label: "Avg Amount", value: "$1,847", sub: "Per transaction", color: "text-emerald-400", bg: "bg-emerald-950/40" },
            ].map(c => (
              <div key={c.label} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-2">{c.label}</p>
                <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
                <p className="text-slate-600 text-[10px] mt-1">{c.sub}</p>
              </div>
            ))}
          </div>

          {/* Filter bar */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Icon d={icons.search} size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search by ID, entity, reference..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-600/60"
              />
            </div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60"
            >
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="flagged">Flagged</option>
              <option value="blocked">Blocked</option>
              <option value="pending">Pending</option>
            </select>
            <select
              value={riskFilter}
              onChange={e => setRiskFilter(e.target.value)}
              className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60"
            >
              <option value="all">All Risk Levels</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Icon d={icons.filter} size={13} />
              <span>Amount:</span>
              <input placeholder="Min" className="w-20 bg-slate-900/60 border border-slate-700/60 rounded px-2 py-1.5 text-slate-300 focus:outline-none focus:border-blue-600/60" />
              <span>–</span>
              <input placeholder="Max" className="w-20 bg-slate-900/60 border border-slate-700/60 rounded px-2 py-1.5 text-slate-300 focus:outline-none focus:border-blue-600/60" />
            </div>
          </div>

          {/* Table */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800/60">
              <p className="text-slate-400 text-xs">{filtered.length} transactions shown</p>
              <div className="flex gap-2">
                <button className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded border border-slate-700 hover:border-slate-600 transition-colors">Newest First</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Transaction ID", "Reference", "Entity", "Type / Channel", "Amount", "Status", "Risk Level", "Score", "Time"].map(h => (
                      <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map(t => (
                    <tr key={t.id} className="hover:bg-slate-800/20 transition-colors group">
                      <td className="px-5 py-3.5">
                        <span className="text-white font-mono text-xs font-bold">{t.id}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-400 font-mono text-[11px]">{t.external}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-300 text-xs">{t.entity}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="text-slate-300 text-xs">{t.type}</div>
                        <div className="text-slate-600 text-[10px]">{t.channel} · {t.country}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-white font-semibold text-xs">{t.amount}</span>
                        <div className="text-slate-600 text-[10px]">{t.currency}</div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadge(t.status)}`}>
                          {t.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${riskBadge(t.risk)}`}>
                          {t.risk.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 rounded-full bg-slate-800">
                            <div
                              className={`h-1.5 rounded-full ${t.score >= 0.8 ? "bg-red-500" : t.score >= 0.6 ? "bg-orange-500" : t.score >= 0.3 ? "bg-yellow-500" : "bg-emerald-500"}`}
                              style={{ width: `${t.score * 100}%` }}
                            />
                          </div>
                          <span className={`text-xs font-mono font-bold ${scoreColor(t.score)}`}>{t.score.toFixed(2)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-500 text-[11px]">{t.time}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <a href={`/transactions/${t.id}`} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Icon d={icons.chevronRight} size={14} className="text-slate-400 hover:text-white" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800/60">
              <span className="text-slate-500 text-xs">Page 1 of 14,285</span>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs text-slate-400 border border-slate-700 rounded hover:border-slate-600 transition-colors">Previous</button>
                <button className="px-3 py-1.5 text-xs bg-blue-600 text-white border border-blue-700 rounded hover:bg-blue-700 transition-colors">Next</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
