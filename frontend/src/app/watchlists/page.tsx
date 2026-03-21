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
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
  chevronRight: "M9 18l6-6-6-6",
  trash: "M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6",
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
  { label: "Watchlists", href: "/watchlists", icon: icons.lock, active: true },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

type ListType = "sanctions" | "pep" | "adverse_media" | "internal_blacklist" | "custom";

interface WatchlistEntry {
  id: string;
  entityName: string;
  listName: string;
  listType: ListType;
  source: string;
  matchScore: number;
  active: boolean;
  expiresAt: string | null;
  addedAt: string;
  country: string;
  identifiers: string;
}

const watchlistData: WatchlistEntry[] = [
  { id: "WL-0001", entityName: "Apex Trade Solutions LLC", listName: "OFAC SDN List", listType: "sanctions", source: "OFAC", matchScore: 0.94, active: true, expiresAt: null, addedAt: "Mar 14, 2024", country: "RU", identifiers: "EIN: 87-*****31" },
  { id: "WL-0002", entityName: "Vladimir K. Petrov", listName: "UN Consolidated List", listType: "sanctions", source: "United Nations", matchScore: 0.88, active: true, expiresAt: null, addedAt: "Feb 28, 2024", country: "RU", identifiers: "DOB: 1968-**-**" },
  { id: "WL-0003", entityName: "Minister Ahmed Al-Rashid", listName: "PEP Database", listType: "pep", source: "WorldCheck", matchScore: 0.76, active: true, expiresAt: "Dec 31, 2024", addedAt: "Jan 15, 2024", country: "AE", identifiers: "Position: Minister of Finance" },
  { id: "WL-0004", entityName: "Marcus J. Thornton", listName: "Internal Blacklist", listType: "internal_blacklist", source: "FinShield Internal", matchScore: 1.00, active: true, expiresAt: null, addedAt: "Mar 15, 2024", country: "US", identifiers: "ENT-0042" },
  { id: "WL-0005", entityName: "Guangzhou Import Exports Co.", listName: "EU Consolidated Sanctions", listType: "sanctions", source: "European Union", matchScore: 0.91, active: true, expiresAt: null, addedAt: "Feb 10, 2024", country: "CN", identifiers: "Reg: 91440******" },
  { id: "WL-0006", entityName: "NovaTech Capital Ltd", listName: "Adverse Media", listType: "adverse_media", source: "LexisNexis", matchScore: 0.72, active: true, expiresAt: "Jun 30, 2024", addedAt: "Mar 1, 2024", country: "KY", identifiers: "Multiple fraud allegations" },
  { id: "WL-0007", entityName: "Dmitri Volkov", listName: "Internal Blacklist", listType: "internal_blacklist", source: "FinShield Internal", matchScore: 1.00, active: true, expiresAt: null, addedAt: "Jan 8, 2024", country: "UA", identifiers: "Prev. fraud: TXN-812041" },
  { id: "WL-0008", entityName: "Global Freight Partners", listName: "Custom Watch — High Risk Shippers", listType: "custom", source: "Custom", matchScore: 0.65, active: false, expiresAt: "Apr 30, 2024", addedAt: "Dec 20, 2023", country: "CN", identifiers: "ENT-2247" },
];

function listTypeBadge(t: ListType) {
  const cfg: Record<ListType, string> = {
    sanctions: "bg-red-950/60 text-red-300 border-red-800/60",
    pep: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    adverse_media: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    internal_blacklist: "bg-purple-950/60 text-purple-300 border-purple-800/60",
    custom: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[t];
}

function listTypeLabel(t: ListType) {
  const labels: Record<ListType, string> = {
    sanctions: "Sanctions",
    pep: "PEP",
    adverse_media: "Adverse Media",
    internal_blacklist: "Internal",
    custom: "Custom",
  };
  return labels[t];
}

function matchScoreColor(s: number) {
  if (s >= 0.9) return "text-red-400";
  if (s >= 0.75) return "text-orange-400";
  return "text-yellow-400";
}

export default function WatchlistsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = watchlistData.filter(e => {
    const matchSearch = search === "" || e.entityName.toLowerCase().includes(search.toLowerCase()) || e.listName.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || e.listType === typeFilter;
    return matchSearch && matchType;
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
            <h1 className="text-white font-bold text-lg">Watchlists</h1>
            <p className="text-slate-500 text-xs">Sanctions, PEP &amp; adverse media screening</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors">
              <Icon d={icons.upload} size={13} />
              Import CSV
            </button>
            <button className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
              <Icon d={icons.plus} size={13} />
              Add Entry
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
              { label: "Total Entries", value: watchlistData.length, color: "text-blue-400" },
              { label: "Sanctions", value: watchlistData.filter(e => e.listType === "sanctions").length, color: "text-red-400" },
              { label: "PEP Entries", value: watchlistData.filter(e => e.listType === "pep").length, color: "text-orange-400" },
              { label: "Active Matches", value: watchlistData.filter(e => e.active).length, color: "text-yellow-400" },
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
                placeholder="Search by entity name or list..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-600/60"
              />
            </div>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All List Types</option>
              <option value="sanctions">Sanctions</option>
              <option value="pep">PEP</option>
              <option value="adverse_media">Adverse Media</option>
              <option value="internal_blacklist">Internal Blacklist</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Entry ID", "Entity Name", "List Name", "Type", "Source", "Country", "Match Score", "Identifiers", "Expires", "Added", "Status"].map(h => (
                      <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map(e => (
                    <tr key={e.id} className={`hover:bg-slate-800/20 transition-colors group ${!e.active ? "opacity-50" : ""}`}>
                      <td className="px-5 py-4">
                        <span className="text-slate-500 font-mono text-[10px]">{e.id}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-white text-xs font-semibold">{e.entityName}</span>
                      </td>
                      <td className="px-5 py-4 max-w-[160px]">
                        <span className="text-slate-400 text-xs truncate block">{e.listName}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${listTypeBadge(e.listType)}`}>
                          {listTypeLabel(e.listType).toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-400 text-xs">{e.source}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-400 font-mono text-xs">{e.country}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1.5 bg-slate-800 rounded-full">
                            <div
                              className={`h-1.5 rounded-full ${e.matchScore >= 0.9 ? "bg-red-500" : e.matchScore >= 0.75 ? "bg-orange-500" : "bg-yellow-500"}`}
                              style={{ width: `${e.matchScore * 100}%` }}
                            />
                          </div>
                          <span className={`text-xs font-bold ${matchScoreColor(e.matchScore)}`}>{(e.matchScore * 100).toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 max-w-[140px]">
                        <span className="text-slate-500 text-[10px] font-mono truncate block">{e.identifiers}</span>
                      </td>
                      <td className="px-5 py-4">
                        {e.expiresAt
                          ? <span className="text-slate-400 text-xs">{e.expiresAt}</span>
                          : <span className="text-slate-600 text-xs italic">Permanent</span>}
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-500 text-[11px]">{e.addedAt}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${e.active ? "bg-emerald-950/60 text-emerald-300 border-emerald-800/60" : "bg-slate-800/60 text-slate-500 border-slate-700/60"}`}>
                          {e.active ? "ACTIVE" : "INACTIVE"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded text-slate-400 hover:text-red-400 hover:bg-red-950/40">
                          <Icon d={icons.trash} size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800/60">
              <span className="text-slate-500 text-xs">{filtered.length} entries shown</span>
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
