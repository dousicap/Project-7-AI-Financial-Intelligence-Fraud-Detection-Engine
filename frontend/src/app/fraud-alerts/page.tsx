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
  chevronRight: "M9 18l6-6-6-6",
  arrowUp: "M12 19V5M5 12l7-7 7 7",
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  userCheck: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M17 11l2 2 4-4M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert, active: true },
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

type AlertStatus = "open" | "investigating" | "escalated" | "resolved_fraud" | "resolved_false_positive" | "dismissed";

interface Alert {
  id: string;
  type: string;
  severity: "critical" | "high" | "medium" | "low";
  status: AlertStatus;
  entity: string;
  amount: string;
  confidence: number;
  assignee: string | null;
  created: string;
  description: string;
  ruleMatch?: string;
}

const alertsData: Alert[] = [
  { id: "ALT-4821", type: "Velocity Check", severity: "critical", status: "open", entity: "ENT-0042", amount: "$14,200.00", confidence: 0.97, assignee: null, created: "2 min ago", description: "Entity exceeded 10 transactions in 60 seconds. Velocity threshold breached.", ruleMatch: "RULE-VEL-001" },
  { id: "ALT-4820", type: "ML Detection", severity: "high", status: "investigating", entity: "ENT-1183", amount: "$3,800.00", confidence: 0.84, assignee: "Sarah K.", created: "8 min ago", description: "XGBoost fraud classifier flagged transaction pattern matching known fraud ring behavior." },
  { id: "ALT-4819", type: "Geo Anomaly", severity: "high", status: "open", entity: "ENT-0091", amount: "$890.00", confidence: 0.79, assignee: null, created: "15 min ago", description: "Impossible travel detected. Last transaction 4,200km away 23 minutes prior." },
  { id: "ALT-4818", type: "Rule Trigger", severity: "medium", status: "investigating", entity: "ENT-2247", amount: "$220.50", confidence: 0.61, assignee: "James T.", created: "22 min ago", description: "Structured amount pattern detected (multiple transactions just below $250 threshold).", ruleMatch: "RULE-AMT-007" },
  { id: "ALT-4817", type: "Watchlist Match", severity: "critical", status: "escalated", entity: "ENT-0017", amount: "$67,000.00", confidence: 0.99, assignee: "Maria L.", created: "31 min ago", description: "Entity name matched OFAC SDN list with 94% fuzzy match score. Transaction blocked." },
  { id: "ALT-4816", type: "Anomaly Detection", severity: "medium", status: "open", entity: "ENT-3301", amount: "$1,540.00", confidence: 0.58, assignee: null, created: "47 min ago", description: "Isolation Forest model flagged transaction as statistical outlier (anomaly score: -0.42)." },
  { id: "ALT-4815", type: "ML Detection", severity: "low", status: "resolved_false_positive", entity: "ENT-0884", amount: "$28,500.00", confidence: 0.34, assignee: "Sarah K.", created: "1h ago", description: "Fraud classifier flagged large wire transfer. Confirmed legitimate business transfer." },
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

function statusBadge(s: AlertStatus) {
  const cfg: Record<AlertStatus, string> = {
    open: "bg-blue-950/60 text-blue-300 border-blue-800/60",
    investigating: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    escalated: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    resolved_fraud: "bg-red-950/60 text-red-300 border-red-800/60",
    resolved_false_positive: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60",
    dismissed: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[s];
}

function statusLabel(s: AlertStatus) {
  const labels: Record<AlertStatus, string> = {
    open: "Open",
    investigating: "Investigating",
    escalated: "Escalated",
    resolved_fraud: "Confirmed Fraud",
    resolved_false_positive: "False Positive",
    dismissed: "Dismissed",
  };
  return labels[s];
}

export default function FraudAlertsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [alerts, setAlerts] = useState<Alert[]>(alertsData);

  const updateStatus = (id: string, newStatus: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  const filtered = alerts.filter(a => {
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    const matchSeverity = severityFilter === "all" || a.severity === severityFilter;
    return matchStatus && matchSeverity;
  });

  const counts = {
    open: alerts.filter(a => a.status === "open").length,
    investigating: alerts.filter(a => a.status === "investigating").length,
    escalated: alerts.filter(a => a.status === "escalated").length,
    critical: alerts.filter(a => a.severity === "critical").length,
  };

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
            <h1 className="text-white font-bold text-lg">Fraud Alerts</h1>
            <p className="text-slate-500 text-xs">Active alerts requiring investigation</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-red-400 bg-red-950/40 border border-red-800/40 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              {counts.open} Open · {counts.critical} Critical
            </div>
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
              { label: "Open", value: counts.open, color: "text-blue-400", bg: "bg-blue-950/40", border: "border-blue-900/40" },
              { label: "Investigating", value: counts.investigating, color: "text-yellow-400", bg: "bg-yellow-950/40", border: "border-yellow-900/40" },
              { label: "Escalated", value: counts.escalated, color: "text-orange-400", bg: "bg-orange-950/40", border: "border-orange-900/40" },
              { label: "Critical Severity", value: counts.critical, color: "text-red-400", bg: "bg-red-950/40", border: "border-red-900/40" },
            ].map(c => (
              <div key={c.label} className={`bg-[#0f172a] border ${c.border} rounded-xl p-4`}>
                <p className="text-slate-400 text-xs mb-2">{c.label}</p>
                <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4 flex items-center gap-3">
            <div className="relative flex-1">
              <Icon d={icons.search} size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input placeholder="Search alerts..." className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-600/60" />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="investigating">Investigating</option>
              <option value="escalated">Escalated</option>
              <option value="resolved_fraud">Confirmed Fraud</option>
              <option value="resolved_false_positive">False Positive</option>
            </select>
            <select value={severityFilter} onChange={e => setSeverityFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <button className="text-xs text-slate-400 hover:text-white px-3 py-2 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors">Bulk Actions</button>
          </div>

          {/* Alert cards */}
          <div className="space-y-3">
            {filtered.map(alert => (
              <div key={alert.id} className="bg-[#0f172a] border border-slate-800/60 hover:border-slate-700/60 rounded-xl p-5 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-white font-mono font-bold text-sm">{alert.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityBadge(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadge(alert.status)}`}>
                        {statusLabel(alert.status)}
                      </span>
                      <span className="text-[10px] text-slate-500 bg-slate-800/60 border border-slate-700/40 px-2 py-0.5 rounded-full">{alert.type}</span>
                      {alert.ruleMatch && (
                        <span className="text-[10px] text-purple-400 bg-purple-950/40 border border-purple-800/40 px-2 py-0.5 rounded-full font-mono">{alert.ruleMatch}</span>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs mb-3 leading-relaxed">{alert.description}</p>
                    <div className="flex items-center gap-4 text-[11px] text-slate-500">
                      <span>Entity: <span className="text-slate-300 font-mono">{alert.entity}</span></span>
                      <span>Amount: <span className="text-white font-semibold">{alert.amount}</span></span>
                      <span>Confidence: <span className={`font-bold ${alert.confidence >= 0.8 ? "text-red-400" : alert.confidence >= 0.6 ? "text-yellow-400" : "text-slate-300"}`}>{(alert.confidence * 100).toFixed(0)}%</span></span>
                      <span>Created: <span className="text-slate-400">{alert.created}</span></span>
                      {alert.assignee && <span>Assigned to: <span className="text-blue-400">{alert.assignee}</span></span>}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    {alert.status === "open" && (
                      <>
                        <button
                          onClick={() => updateStatus(alert.id, "investigating")}
                          className="flex items-center gap-1.5 text-xs bg-blue-600/20 hover:bg-blue-600/40 text-blue-300 border border-blue-700/40 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Icon d={icons.search} size={12} />
                          Investigate
                        </button>
                        <button
                          onClick={() => updateStatus(alert.id, "dismissed")}
                          className="flex items-center gap-1.5 text-xs bg-slate-800/60 hover:bg-slate-700/60 text-slate-400 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Icon d={icons.x} size={12} />
                          Dismiss
                        </button>
                      </>
                    )}
                    {alert.status === "investigating" && (
                      <>
                        <button
                          onClick={() => updateStatus(alert.id, "escalated")}
                          className="flex items-center gap-1.5 text-xs bg-orange-950/40 hover:bg-orange-950/60 text-orange-300 border border-orange-800/40 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Icon d={icons.arrowUp} size={12} />
                          Escalate
                        </button>
                        <button
                          onClick={() => updateStatus(alert.id, "resolved_fraud")}
                          className="flex items-center gap-1.5 text-xs bg-red-950/40 hover:bg-red-950/60 text-red-300 border border-red-800/40 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Icon d={icons.check} size={12} />
                          Confirm Fraud
                        </button>
                        <button
                          onClick={() => updateStatus(alert.id, "resolved_false_positive")}
                          className="flex items-center gap-1.5 text-xs bg-emerald-950/40 hover:bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Icon d={icons.check} size={12} />
                          False Positive
                        </button>
                      </>
                    )}
                    {alert.status === "escalated" && (
                      <button
                        onClick={() => updateStatus(alert.id, "resolved_fraud")}
                        className="flex items-center gap-1.5 text-xs bg-red-950/40 hover:bg-red-950/60 text-red-300 border border-red-800/40 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <Icon d={icons.check} size={12} />
                        Resolve
                      </button>
                    )}
                    <a href={`/fraud-alerts/${alert.id}`} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600 px-3 py-1.5 rounded-lg transition-colors">
                      <Icon d={icons.chevronRight} size={12} />
                      Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-12 text-center">
              <Icon d={icons.check} size={32} className="text-emerald-500 mx-auto mb-3" />
              <p className="text-slate-300 font-semibold">No alerts match your filters</p>
              <p className="text-slate-600 text-sm mt-1">Adjust the filters above to see more results</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
