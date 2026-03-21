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
  folder: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z",
  chevronRight: "M9 18l6-6-6-6",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert },
  { label: "Risk Scoring", href: "/risk-scoring", icon: icons.chart },
  { label: "ML Models", href: "/ml-models", icon: icons.brain },
  { label: "Analytics", href: "/analytics", icon: icons.trending },
  { label: "Case Management", href: "/case-management", icon: icons.search, active: true },
  { label: "Entities", href: "/entities", icon: icons.users },
  { label: "Rules Engine", href: "/rules-engine", icon: icons.settings },
  { label: "Network Graph", href: "/network-graph", icon: icons.network },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

type CaseStatus = "open" | "in_progress" | "pending_review" | "escalated" | "closed_confirmed_fraud" | "closed_false_positive";
type CasePriority = "critical" | "high" | "medium" | "low";

interface Case {
  id: string;
  caseNumber: string;
  title: string;
  status: CaseStatus;
  priority: CasePriority;
  assignee: string | null;
  alertCount: number;
  amountAtRisk: string;
  entities: string[];
  created: string;
  lastUpdated: string;
}

const casesData: Case[] = [
  { id: "c1", caseNumber: "CASE-20240315-0042", title: "Coordinated Card Testing Ring — ENT-0042 Network", status: "in_progress", priority: "critical", assignee: "Maria L.", alertCount: 8, amountAtRisk: "$142,800", entities: ["ENT-0042", "ENT-0091", "ENT-1183"], created: "Mar 15, 2024", lastUpdated: "2 min ago" },
  { id: "c2", caseNumber: "CASE-20240314-0041", title: "Suspected Account Takeover — ENT-0017", status: "escalated", priority: "critical", assignee: "James T.", alertCount: 3, amountAtRisk: "$67,000", entities: ["ENT-0017"], created: "Mar 14, 2024", lastUpdated: "1h ago" },
  { id: "c3", caseNumber: "CASE-20240313-0040", title: "Cross-Border Money Mule Scheme", status: "pending_review", priority: "high", assignee: "Sarah K.", alertCount: 12, amountAtRisk: "$284,500", entities: ["ENT-2247", "ENT-3301", "ENT-0884"], created: "Mar 13, 2024", lastUpdated: "3h ago" },
  { id: "c4", caseNumber: "CASE-20240312-0039", title: "Synthetic Identity Fraud — Business Account", status: "open", priority: "high", assignee: null, alertCount: 2, amountAtRisk: "$28,500", entities: ["ENT-0563"], created: "Mar 12, 2024", lastUpdated: "6h ago" },
  { id: "c5", caseNumber: "CASE-20240311-0038", title: "Velocity Fraud — Rapid Sequential Transactions", status: "in_progress", priority: "medium", assignee: "Tom R.", alertCount: 5, amountAtRisk: "$15,200", entities: ["ENT-2891", "ENT-1102"], created: "Mar 11, 2024", lastUpdated: "1d ago" },
  { id: "c6", caseNumber: "CASE-20240310-0037", title: "OFAC Sanctions Match — Wire Transfer", status: "closed_confirmed_fraud", priority: "critical", assignee: "Maria L.", alertCount: 1, amountAtRisk: "$450,000", entities: ["ENT-0017"], created: "Mar 10, 2024", lastUpdated: "2d ago" },
  { id: "c7", caseNumber: "CASE-20240309-0036", title: "Anomalous ATM Withdrawal Pattern", status: "closed_false_positive", priority: "low", assignee: "James T.", alertCount: 1, amountAtRisk: "$1,500", entities: ["ENT-4102"], created: "Mar 9, 2024", lastUpdated: "3d ago" },
];

function statusBadge(s: CaseStatus) {
  const cfg: Record<CaseStatus, string> = {
    open: "bg-blue-950/60 text-blue-300 border-blue-800/60",
    in_progress: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    pending_review: "bg-purple-950/60 text-purple-300 border-purple-800/60",
    escalated: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    closed_confirmed_fraud: "bg-red-950/60 text-red-300 border-red-800/60",
    closed_false_positive: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60",
  };
  return cfg[s];
}

function statusLabel(s: CaseStatus) {
  const l: Record<CaseStatus, string> = {
    open: "Open",
    in_progress: "In Progress",
    pending_review: "Pending Review",
    escalated: "Escalated",
    closed_confirmed_fraud: "Confirmed Fraud",
    closed_false_positive: "False Positive",
  };
  return l[s];
}

function priorityBadge(p: CasePriority) {
  const cfg: Record<CasePriority, string> = {
    critical: "bg-red-950/60 text-red-300 border-red-800/60",
    high: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    medium: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    low: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[p];
}

export default function CaseManagementPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = casesData.filter(c => {
    const matchSearch = search === "" || c.caseNumber.toLowerCase().includes(search.toLowerCase()) || c.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    const matchPriority = priorityFilter === "all" || c.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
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
            <h1 className="text-white font-bold text-lg">Case Management</h1>
            <p className="text-slate-500 text-xs">Investigation cases &amp; resolution tracking</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
              <Icon d={icons.plus} size={13} />
              Create Case
            </button>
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
              { label: "Open Cases", value: casesData.filter(c => c.status === "open" || c.status === "in_progress").length, color: "text-blue-400" },
              { label: "Escalated", value: casesData.filter(c => c.status === "escalated").length, color: "text-orange-400" },
              { label: "Pending Review", value: casesData.filter(c => c.status === "pending_review").length, color: "text-purple-400" },
              { label: "Total at Risk", value: "$989.5K", color: "text-red-400" },
            ].map(s => (
              <div key={s.label} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-2">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4 flex items-center gap-3">
            <div className="relative flex-1">
              <Icon d={icons.search} size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                placeholder="Search by case number or title..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-600/60"
              />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="pending_review">Pending Review</option>
              <option value="escalated">Escalated</option>
              <option value="closed_confirmed_fraud">Confirmed Fraud</option>
              <option value="closed_false_positive">False Positive</option>
            </select>
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Cases table */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800/60">
              <p className="text-slate-400 text-xs">{filtered.length} cases</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Case Number", "Title", "Status", "Priority", "Assigned To", "Alerts", "Amount at Risk", "Entities", "Last Updated"].map(h => (
                      <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map(c => (
                    <tr key={c.id} className="hover:bg-slate-800/20 transition-colors group">
                      <td className="px-5 py-4">
                        <span className="text-blue-400 font-mono text-xs font-bold">{c.caseNumber}</span>
                      </td>
                      <td className="px-5 py-4 max-w-[220px]">
                        <p className="text-white text-xs font-medium truncate">{c.title}</p>
                        <p className="text-slate-600 text-[10px] mt-0.5">{c.created}</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadge(c.status)}`}>
                          {statusLabel(c.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${priorityBadge(c.priority)}`}>
                          {c.priority.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {c.assignee
                          ? <span className="text-slate-300 text-xs">{c.assignee}</span>
                          : <span className="text-slate-600 text-xs italic">Unassigned</span>}
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-white text-xs font-semibold">{c.alertCount}</span>
                        <span className="text-slate-600 text-[10px] ml-1">alerts</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-red-400 font-semibold text-xs">{c.amountAtRisk}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-1 flex-wrap">
                          {c.entities.slice(0, 2).map(e => (
                            <span key={e} className="text-[9px] font-mono text-slate-400 bg-slate-800/60 border border-slate-700/40 px-1.5 py-0.5 rounded">{e}</span>
                          ))}
                          {c.entities.length > 2 && <span className="text-[9px] text-slate-600">+{c.entities.length - 2}</span>}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-500 text-[11px]">{c.lastUpdated}</span>
                      </td>
                      <td className="px-5 py-4">
                        <a href={`/case-management/${c.id}`} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Icon d={icons.chevronRight} size={14} className="text-slate-400 hover:text-white" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800/60">
              <span className="text-slate-500 text-xs">Page 1 of 1</span>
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
