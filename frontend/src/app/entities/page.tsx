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
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  building: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  store: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
};

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: icons.home },
  { label: "Transactions", href: "/transactions", icon: icons.activity },
  { label: "Fraud Alerts", href: "/fraud-alerts", icon: icons.alert },
  { label: "Risk Scoring", href: "/risk-scoring", icon: icons.chart },
  { label: "ML Models", href: "/ml-models", icon: icons.brain },
  { label: "Analytics", href: "/analytics", icon: icons.trending },
  { label: "Case Management", href: "/case-management", icon: icons.search },
  { label: "Entities", href: "/entities", icon: icons.users, active: true },
  { label: "Rules Engine", href: "/rules-engine", icon: icons.settings },
  { label: "Network Graph", href: "/network-graph", icon: icons.network },
  { label: "Watchlists", href: "/watchlists", icon: icons.lock },
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings },
];

type EntityType = "individual" | "business" | "merchant";
type KycStatus = "verified" | "pending" | "rejected" | "expired";
type RiskLevel = "critical" | "high" | "medium" | "low";

interface Entity {
  id: string;
  name: string;
  type: EntityType;
  kyc: KycStatus;
  riskScore: number;
  riskLevel: RiskLevel;
  watchlisted: boolean;
  txnCount: number;
  country: string;
  email: string;
  createdAt: string;
}

const entitiesData: Entity[] = [
  { id: "ENT-0042", name: "Marcus J. Thornton", type: "individual", kyc: "verified", riskScore: 0.91, riskLevel: "critical", watchlisted: true, txnCount: 284, country: "US", email: "m.thornton@****", createdAt: "Jan 12, 2024" },
  { id: "ENT-0017", name: "Apex Trade Solutions LLC", type: "business", kyc: "pending", riskScore: 0.88, riskLevel: "critical", watchlisted: true, txnCount: 47, country: "RU", email: "ops@****", createdAt: "Feb 3, 2024" },
  { id: "ENT-1183", name: "Elena K. Vasquez", type: "individual", kyc: "verified", riskScore: 0.72, riskLevel: "high", watchlisted: false, txnCount: 156, country: "DE", email: "e.vasquez@****", createdAt: "Dec 8, 2023" },
  { id: "ENT-0563", name: "QuickMart Express #47", type: "merchant", kyc: "verified", riskScore: 0.68, riskLevel: "high", watchlisted: false, txnCount: 1240, country: "US", email: "store47@****", createdAt: "Nov 15, 2023" },
  { id: "ENT-0091", name: "David A. Chen", type: "individual", kyc: "verified", riskScore: 0.45, riskLevel: "medium", watchlisted: false, txnCount: 89, country: "US", email: "d.chen@****", createdAt: "Mar 1, 2024" },
  { id: "ENT-2247", name: "Global Freight Partners", type: "business", kyc: "expired", riskScore: 0.42, riskLevel: "medium", watchlisted: false, txnCount: 312, country: "CN", email: "billing@****", createdAt: "Oct 22, 2023" },
  { id: "ENT-3301", name: "Priya S. Nair", type: "individual", kyc: "verified", riskScore: 0.12, riskLevel: "low", watchlisted: false, txnCount: 432, country: "US", email: "p.nair@****", createdAt: "Sep 5, 2023" },
  { id: "ENT-0884", name: "TechGadgets Hub", type: "merchant", kyc: "verified", riskScore: 0.08, riskLevel: "low", watchlisted: false, txnCount: 5821, country: "CA", email: "support@****", createdAt: "Aug 14, 2023" },
  { id: "ENT-1102", name: "James W. Morrison", type: "individual", kyc: "rejected", riskScore: 0.56, riskLevel: "medium", watchlisted: false, txnCount: 28, country: "GB", email: "j.morrison@****", createdAt: "Feb 28, 2024" },
  { id: "ENT-2891", name: "Cascade Financial Group", type: "business", kyc: "verified", riskScore: 0.09, riskLevel: "low", watchlisted: false, txnCount: 2104, country: "US", email: "treasury@****", createdAt: "Jul 3, 2023" },
];

function riskBadge(r: RiskLevel) {
  const cfg: Record<RiskLevel, string> = {
    critical: "bg-red-950/60 text-red-300 border-red-800/60",
    high: "bg-orange-950/60 text-orange-300 border-orange-800/60",
    medium: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    low: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[r];
}

function kycBadge(k: KycStatus) {
  const cfg: Record<KycStatus, string> = {
    verified: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60",
    pending: "bg-yellow-950/60 text-yellow-300 border-yellow-800/60",
    rejected: "bg-red-950/60 text-red-300 border-red-800/60",
    expired: "bg-slate-800/60 text-slate-400 border-slate-700/60",
  };
  return cfg[k];
}

function typeIcon(t: EntityType) {
  if (t === "individual") return icons.user;
  if (t === "business") return icons.building;
  return icons.store;
}

function typeColor(t: EntityType) {
  if (t === "individual") return "text-blue-400 bg-blue-950/40";
  if (t === "business") return "text-purple-400 bg-purple-950/40";
  return "text-emerald-400 bg-emerald-950/40";
}

export default function EntitiesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");
  const [kycFilter, setKycFilter] = useState("all");

  const filtered = entitiesData.filter(e => {
    const matchSearch = search === "" || e.id.toLowerCase().includes(search.toLowerCase()) || e.name.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || e.type === typeFilter;
    const matchRisk = riskFilter === "all" || e.riskLevel === riskFilter;
    const matchKyc = kycFilter === "all" || e.kyc === kycFilter;
    return matchSearch && matchType && matchRisk && matchKyc;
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
            <h1 className="text-white font-bold text-lg">Entities</h1>
            <p className="text-slate-500 text-xs">Customer, business &amp; merchant profiles</p>
          </div>
          <div className="flex items-center gap-3">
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
              { label: "Total Entities", value: "5,000", sub: "3,500 individuals", color: "text-blue-400" },
              { label: "High Risk", value: "142", sub: "Requiring attention", color: "text-red-400" },
              { label: "Watchlisted", value: "28", sub: "Active matches", color: "text-orange-400" },
              { label: "KYC Pending", value: "312", sub: "Awaiting verification", color: "text-yellow-400" },
            ].map(s => (
              <div key={s.label} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4">
                <p className="text-slate-400 text-xs mb-2">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-slate-600 text-[10px] mt-1">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Icon d={icons.search} size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                placeholder="Search by entity ID or name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-600/60"
              />
            </div>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Types</option>
              <option value="individual">Individual</option>
              <option value="business">Business</option>
              <option value="merchant">Merchant</option>
            </select>
            <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All Risk Levels</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select value={kycFilter} onChange={e => setKycFilter(e.target.value)} className="bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-600/60">
              <option value="all">All KYC Statuses</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
              <option value="expired">Expired</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-800/60">
              <p className="text-slate-400 text-xs">{filtered.length} entities</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Entity", "Type", "KYC Status", "Risk Score", "Risk Level", "Watchlisted", "Transactions", "Country", "Joined"].map(h => (
                      <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map(e => (
                    <tr key={e.id} className="hover:bg-slate-800/20 transition-colors group">
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-white text-xs font-semibold">{e.name}</p>
                          <p className="text-slate-500 font-mono text-[10px] mt-0.5">{e.id}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-[10px] font-medium ${typeColor(e.type)}`}>
                          <Icon d={typeIcon(e.type)} size={11} />
                          <span className="capitalize">{e.type}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${kycBadge(e.kyc)}`}>
                          {e.kyc.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-slate-800">
                            <div
                              className={`h-1.5 rounded-full ${e.riskScore >= 0.8 ? "bg-red-500" : e.riskScore >= 0.6 ? "bg-orange-500" : e.riskScore >= 0.3 ? "bg-yellow-500" : "bg-emerald-500"}`}
                              style={{ width: `${e.riskScore * 100}%` }}
                            />
                          </div>
                          <span className={`text-xs font-mono font-bold ${e.riskScore >= 0.8 ? "text-red-400" : e.riskScore >= 0.6 ? "text-orange-400" : e.riskScore >= 0.3 ? "text-yellow-400" : "text-emerald-400"}`}>
                            {e.riskScore.toFixed(2)}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${riskBadge(e.riskLevel)}`}>
                          {e.riskLevel.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {e.watchlisted
                          ? <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-red-950/60 text-red-300 border-red-800/60">WATCHLISTED</span>
                          : <span className="text-slate-600 text-[10px]">—</span>}
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-white text-xs font-semibold">{e.txnCount.toLocaleString()}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-400 text-xs font-mono">{e.country}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-slate-500 text-[11px]">{e.createdAt}</span>
                      </td>
                      <td className="px-5 py-4">
                        <a href={`/entities/${e.id}`} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Icon d={icons.chevronRight} size={14} className="text-slate-400 hover:text-white" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800/60">
              <span className="text-slate-500 text-xs">Page 1 of 500</span>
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
