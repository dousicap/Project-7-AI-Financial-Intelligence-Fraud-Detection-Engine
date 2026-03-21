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
  { label: "Network Graph", href: "/network-graph", icon: icons.network },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database, active: true },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

type ActionCategory = "auth" | "data_access" | "config_change" | "system" | "crud";

interface AuditEntry {
  id: string;
  userId: string | null;
  userName: string | null;
  action: string;
  actionCategory: ActionCategory;
  resourceType: string;
  resourceId: string | null;
  ipAddress: string;
  details: string;
  timestamp: string;
}

const auditData: AuditEntry[] = [
  { id: "AUD-50000", userId: "USR-001", userName: "Admin User", action: "rule.toggle", actionCategory: "config_change", resourceType: "Rule", resourceId: "RULE-VEL-001", ipAddress: "192.168.1.42", details: "Rule activated", timestamp: "2024-03-15 14:32:01" },
  { id: "AUD-49999", userId: null, userName: null, action: "ml.inference", actionCategory: "system", resourceType: "Transaction", resourceId: "TXN-884201", ipAddress: "10.0.1.8", details: "Fraud score: 0.91", timestamp: "2024-03-15 14:31:58" },
  { id: "AUD-49998", userId: "USR-003", userName: "Sarah K.", action: "alert.status_update", actionCategory: "crud", resourceType: "FraudAlert", resourceId: "ALT-4820", ipAddress: "192.168.1.67", details: "Status: open → investigating", timestamp: "2024-03-15 14:29:44" },
  { id: "AUD-49997", userId: "USR-001", userName: "Admin User", action: "user.login", actionCategory: "auth", resourceType: "User", resourceId: "USR-001", ipAddress: "192.168.1.42", details: "Successful login", timestamp: "2024-03-15 14:25:10" },
  { id: "AUD-49996", userId: null, userName: null, action: "rule.evaluate", actionCategory: "system", resourceType: "Transaction", resourceId: "TXN-884200", ipAddress: "10.0.1.8", details: "5 rules evaluated, 1 triggered", timestamp: "2024-03-15 14:24:55" },
  { id: "AUD-49995", userId: "USR-002", userName: "James T.", action: "case.create", actionCategory: "crud", resourceType: "Case", resourceId: "CASE-20240315-0042", ipAddress: "192.168.1.55", details: "Case created from 3 alerts", timestamp: "2024-03-15 14:22:33" },
  { id: "AUD-49994", userId: "USR-001", userName: "Admin User", action: "settings.update", actionCategory: "config_change", resourceType: "SystemSettings", resourceId: null, ipAddress: "192.168.1.42", details: "Auto-block threshold: 0.85 → 0.90", timestamp: "2024-03-15 14:18:07" },
  { id: "AUD-49993", userId: "USR-004", userName: "Maria L.", action: "alert.resolve", actionCategory: "crud", resourceType: "FraudAlert", resourceId: "ALT-4817", ipAddress: "192.168.1.91", details: "Resolved as: confirmed_fraud", timestamp: "2024-03-15 14:15:42" },
  { id: "AUD-49992", userId: "USR-003", userName: "Sarah K.", action: "transaction.view", actionCategory: "data_access", resourceType: "Transaction", resourceId: "TXN-884197", ipAddress: "192.168.1.67", details: "Transaction detail accessed", timestamp: "2024-03-15 14:12:19" },
  { id: "AUD-49991", userId: null, userName: null, action: "watchlist.match", actionCategory: "system", resourceType: "Entity", resourceId: "ENT-0017", ipAddress: "10.0.1.8", details: "OFAC match: 94% confidence", timestamp: "2024-03-15 14:09:51" },
  { id: "AUD-49990", userId: "USR-001", userName: "Admin User", action: "model.promote", actionCategory: "config_change", resourceType: "MLModel", resourceId: "MOD-FC-024", ipAddress: "192.168.1.42", details: "Model v2.4 promoted to active", timestamp: "2024-03-15 14:05:30" },
  { id: "AUD-49989", userId: "USR-002", userName: "James T.", action: "user.login", actionCategory: "auth", resourceType: "User", resourceId: "USR-002", ipAddress: "192.168.1.55", details: "Successful login (MFA verified)", timestamp: "2024-03-15 13:58:14" },
];

function categoryBadge(c: ActionCategory) {
  const cfg: Record<ActionCategory, string> = {
    auth: "bg-blue-950/60 text-blue-300 border-blue-800/60",
    data_access: "bg-slate-800/60 text-slate-400 border-slate-700/60",
    config_change: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    system: "bg-purple-950/60 text-purple-300 border-purple-800/60",
    crud: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60",
  };
  return cfg[c];
}

function categoryLabel(c: ActionCategory) {
  const labels: Record<ActionCategory, string> = {
    auth: "Auth",
    data_access: "Data Access",
    config_change: "Config",
    system: "System",
    crud: "CRUD",
  };
  return labels[c];
}

function actionDot(c: ActionCategory) {
  const cfg: Record<ActionCategory, string> = {
    auth: "bg-blue-400",
    data_access: "bg-slate-400",
    config_change: "bg-orange-400",
    system: "bg-purple-400",
    crud: "bg-emerald-400",
  };
  return cfg[c];
}

export default function AuditLogPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");

  const filtered = auditData.filter(e => {
    const matchSearch = search === "" ||
      e.action.toLowerCase().includes(search.toLowerCase()) ||
      e.resourceType.toLowerCase().includes(search.toLowerCase()) ||
      (e.userName ?? "").toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "all" || e.actionCategory === categoryFilter;
    const matchUser = userFilter === "all" || e.userName === userFilter || (userFilter === "system" && !e.userId);
    return matchSearch && matchCat && matchUser;
  });

  const uniqueUsers = Array.from(new Set(auditData.filter(e => e.userName).map(e => e.userName!)));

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
            <h1 className="text-white font-bold text-lg">Audit Log</h1>
            <p className="text-slate-500 text-xs">Tamper-proof system audit trail · 50,000 entries</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors">
              <Icon d={icons.download} size={13} />
              Export Logs
            </button>
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="p-6 space-y-5">
          {/* Compliance notice */}
          <div className="bg-blue-950/30 border border-blue-800/40 rounded-xl px-5 py-3 flex items-center gap-3">
            <Icon d={icons.lock} size={16} className="text-blue-400 shrink-0" />
            <p className="text-blue-300 text-xs">Audit logs are append-only and tamper-proof. All entries are cryptographically signed and stored in compliance with SOC 2 Type II requirements.</p>
          </div>

          {/* Filters */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Icon d={icons.search} size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                placeholder="Search action, resource, user..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-600/60"
              />
            </div>
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Categories</option>
              <option value="auth">Auth</option>
              <option value="data_access">Data Access</option>
              <option value="config_change">Config Change</option>
              <option value="system">System</option>
              <option value="crud">CRUD</option>
            </select>
            <select value={userFilter} onChange={e => setUserFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Users</option>
              <option value="system">System (automated)</option>
              {uniqueUsers.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
            <div className="flex items-center gap-2">
              <input type="date" className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-600/60" defaultValue="2024-03-15" />
              <span className="text-slate-600 text-xs">to</span>
              <input type="date" className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-600/60" defaultValue="2024-03-15" />
            </div>
          </div>

          {/* Timeline table */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-800/60 flex items-center justify-between">
              <p className="text-slate-400 text-xs">{filtered.length} entries</p>
              <span className="text-slate-600 text-[10px]">Newest first</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Entry ID", "Timestamp", "User", "Category", "Action", "Resource Type", "Resource ID", "IP Address", "Details"].map(h => (
                      <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map(e => (
                    <tr key={e.id} className="hover:bg-slate-800/20 transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="text-slate-500 font-mono text-[10px]">{e.id}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-400 font-mono text-[10px] whitespace-nowrap">{e.timestamp}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        {e.userName
                          ? <div>
                              <p className="text-white text-xs font-medium">{e.userName}</p>
                              <p className="text-slate-600 text-[10px]">{e.userId}</p>
                            </div>
                          : <span className="text-purple-400 text-xs italic">System</span>}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${actionDot(e.actionCategory)}`} />
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${categoryBadge(e.actionCategory)}`}>
                            {categoryLabel(e.actionCategory)}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-300 font-mono text-xs">{e.action}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-400 text-xs">{e.resourceType}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-500 font-mono text-[10px]">{e.resourceId ?? "—"}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-500 font-mono text-[10px]">{e.ipAddress}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-slate-400 text-xs">{e.details}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800/60">
              <span className="text-slate-500 text-xs">Page 1 of 4,167</span>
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
