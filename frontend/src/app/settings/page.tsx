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
  save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8",
  plug: "M12 22v-5M9 8V2M15 8V2M18 8H6a1 1 0 0 0-1 1v3a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V9a1 1 0 0 0-1-1z",
  key: "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4",
  plus: "M12 5v14M5 12h14",
  copy: "M20 9h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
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
  { label: "Audit Log", href: "/audit-log", icon: icons.database },
  { label: "Settings", href: "/settings", icon: icons.settings, active: true },
];

type Tab = "general" | "team" | "integrations" | "notifications" | "api_keys";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "general", label: "General", icon: icons.settings },
  { id: "team", label: "Team", icon: icons.users },
  { id: "integrations", label: "Integrations", icon: icons.plug },
  { id: "notifications", label: "Notifications", icon: icons.bell },
  { id: "api_keys", label: "API Keys", icon: icons.key },
];

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${enabled ? "bg-blue-600" : "bg-slate-700"}`}
    >
      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-4" : "translate-x-0.5"}`} />
    </button>
  );
}

function SliderInput({ label, description, value, min, max, step, onChange, format }: {
  label: string;
  description: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  return (
    <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800/40">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-slate-200 text-sm font-medium">{label}</label>
        <span className="text-blue-400 font-bold text-sm font-mono bg-blue-950/40 border border-blue-800/40 px-3 py-1 rounded-lg">{format(value)}</span>
      </div>
      <p className="text-slate-500 text-xs mb-3">{description}</p>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full accent-blue-500 h-1.5 rounded-full"
      />
      <div className="flex justify-between mt-1 text-[9px] text-slate-600">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("general");

  // General settings state
  const [lowThreshold, setLowThreshold] = useState(0.3);
  const [mediumThreshold, setMediumThreshold] = useState(0.6);
  const [highThreshold, setHighThreshold] = useState(0.8);
  const [autoBlockThreshold, setAutoBlockThreshold] = useState(0.9);
  const [retentionDays, setRetentionDays] = useState(365);

  // Feature flags
  const [features, setFeatures] = useState({
    mlFraudClassifier: true,
    anomalyDetector: true,
    behavioralProfiler: true,
    networkAnalysis: false,
    autoRetraining: true,
    realTimeStreaming: true,
    watchlistScreening: true,
    velocityChecks: true,
  });

  const toggleFeature = (key: keyof typeof features) => {
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const teamMembers = [
    { id: "USR-001", name: "Admin User", email: "admin@finshield.local", role: "admin", lastLogin: "2 min ago" },
    { id: "USR-002", name: "James T.", email: "james.t@finshield.local", role: "analyst", lastLogin: "1h ago" },
    { id: "USR-003", name: "Sarah K.", email: "sarah.k@finshield.local", role: "analyst", lastLogin: "1h ago" },
    { id: "USR-004", name: "Maria L.", email: "maria.l@finshield.local", role: "investigator", lastLogin: "30 min ago" },
    { id: "USR-005", name: "Tom R.", email: "tom.r@finshield.local", role: "analyst", lastLogin: "2h ago" },
    { id: "USR-006", name: "Read User", email: "reader@finshield.local", role: "viewer", lastLogin: "1d ago" },
  ];

  const integrations = [
    { name: "Azure AD SSO", desc: "Single sign-on via Azure Active Directory", connected: true, icon: "🔷" },
    { name: "Slack", desc: "Critical alert notifications to Slack channels", connected: true, icon: "💬" },
    { name: "PagerDuty", desc: "On-call escalation for critical fraud events", connected: false, icon: "🚨" },
    { name: "Splunk SIEM", desc: "Forward audit logs to Splunk SIEM", connected: false, icon: "📊" },
    { name: "SendGrid", desc: "Email alert delivery", connected: true, icon: "📧" },
    { name: "Twilio", desc: "SMS notifications for critical alerts", connected: true, icon: "📱" },
  ];

  const apiKeys = [
    { id: "key1", name: "Production API", prefix: "fsk_live_****", created: "Jan 15, 2024", lastUsed: "2 min ago", permissions: ["read", "write"] },
    { id: "key2", name: "Analytics Integration", prefix: "fsk_live_****", created: "Feb 3, 2024", lastUsed: "1h ago", permissions: ["read"] },
    { id: "key3", name: "Staging Test Key", prefix: "fsk_test_****", created: "Mar 1, 2024", lastUsed: "3d ago", permissions: ["read", "write", "admin"] },
  ];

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
            <h1 className="text-white font-bold text-lg">Settings</h1>
            <p className="text-slate-500 text-xs">System configuration &amp; administration</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-slate-400 hover:text-white w-9 h-9 rounded-lg border border-slate-700 hover:border-slate-600 flex items-center justify-center transition-colors">
              <Icon d={icons.bell} size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">A</div>
          </div>
        </header>

        <div className="p-6">
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-slate-900/60 border border-slate-800/60 rounded-xl p-1 mb-6 w-fit">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-[#0f172a] text-white border border-slate-700/60 shadow-sm"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                <Icon d={tab.icon} size={14} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* General tab */}
          {activeTab === "general" && (
            <div className="space-y-6">
              {/* Risk thresholds */}
              <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-6">
                <h2 className="text-white font-semibold text-sm mb-1">Risk Score Thresholds</h2>
                <p className="text-slate-500 text-xs mb-5">Configure the boundaries that determine risk classification levels. Changes take effect immediately.</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <SliderInput
                    label="Low → Medium Boundary"
                    description="Transactions below this score are classified as Low risk"
                    value={lowThreshold}
                    min={0.1}
                    max={0.5}
                    step={0.01}
                    onChange={setLowThreshold}
                    format={v => v.toFixed(2)}
                  />
                  <SliderInput
                    label="Medium → High Boundary"
                    description="Transactions below this score are classified as Medium risk"
                    value={mediumThreshold}
                    min={0.3}
                    max={0.75}
                    step={0.01}
                    onChange={setMediumThreshold}
                    format={v => v.toFixed(2)}
                  />
                  <SliderInput
                    label="High → Critical Boundary"
                    description="Transactions below this score are classified as High risk"
                    value={highThreshold}
                    min={0.6}
                    max={0.95}
                    step={0.01}
                    onChange={setHighThreshold}
                    format={v => v.toFixed(2)}
                  />
                  <SliderInput
                    label="Auto-Block Threshold"
                    description="Transactions at or above this score are automatically blocked"
                    value={autoBlockThreshold}
                    min={0.7}
                    max={1.0}
                    step={0.01}
                    onChange={setAutoBlockThreshold}
                    format={v => v.toFixed(2)}
                  />
                </div>

                {/* Risk tier preview */}
                <div className="mt-4 p-3 bg-slate-900/60 rounded-lg border border-slate-800/40">
                  <p className="text-slate-500 text-[10px] font-semibold uppercase tracking-wider mb-2">Current Risk Tier Boundaries</p>
                  <div className="flex items-center gap-1 h-6 rounded overflow-hidden text-[9px] font-bold">
                    <div className="bg-emerald-600/80 flex items-center justify-center text-white" style={{ width: `${lowThreshold * 100}%` }}>Low</div>
                    <div className="bg-yellow-600/80 flex items-center justify-center text-white" style={{ width: `${(mediumThreshold - lowThreshold) * 100}%` }}>Med</div>
                    <div className="bg-orange-600/80 flex items-center justify-center text-white" style={{ width: `${(highThreshold - mediumThreshold) * 100}%` }}>High</div>
                    <div className="bg-red-600/80 flex items-center justify-center text-white flex-1">Critical</div>
                  </div>
                  <div className="flex justify-between mt-0.5 text-[8px] text-slate-600">
                    <span>0.0</span>
                    <span>{lowThreshold.toFixed(2)}</span>
                    <span>{mediumThreshold.toFixed(2)}</span>
                    <span>{highThreshold.toFixed(2)}</span>
                    <span>1.0</span>
                  </div>
                </div>
              </div>

              {/* Data retention */}
              <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-6">
                <h2 className="text-white font-semibold text-sm mb-1">Data Retention</h2>
                <p className="text-slate-500 text-xs mb-5">Configure how long data is kept before archival or deletion.</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <SliderInput
                    label="Transaction Retention"
                    description="Days to retain raw transaction data"
                    value={retentionDays}
                    min={90}
                    max={1825}
                    step={30}
                    onChange={setRetentionDays}
                    format={v => `${v}d`}
                  />
                  <SliderInput
                    label="Audit Log Retention"
                    description="Days to retain audit log entries (min. 365 for compliance)"
                    value={730}
                    min={365}
                    max={2555}
                    step={30}
                    onChange={() => {}}
                    format={v => `${v}d`}
                  />
                </div>
              </div>

              {/* Feature flags */}
              <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-6">
                <h2 className="text-white font-semibold text-sm mb-1">Feature Flags</h2>
                <p className="text-slate-500 text-xs mb-5">Enable or disable ML models, rules, and integrations.</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {(Object.entries(features) as [keyof typeof features, boolean][]).map(([key, enabled]) => {
                    const labels: Record<keyof typeof features, { label: string; desc: string }> = {
                      mlFraudClassifier: { label: "ML Fraud Classifier", desc: "XGBoost ensemble model for fraud scoring" },
                      anomalyDetector: { label: "Anomaly Detector", desc: "Isolation Forest outlier detection" },
                      behavioralProfiler: { label: "Behavioral Profiler", desc: "Per-entity baseline deviation detection" },
                      networkAnalysis: { label: "Network Analysis", desc: "Graph-based fraud ring detection (beta)" },
                      autoRetraining: { label: "Auto Model Retraining", desc: "Trigger retraining when performance degrades" },
                      realTimeStreaming: { label: "Real-Time Streaming", desc: "Azure Event Hubs transaction ingestion" },
                      watchlistScreening: { label: "Watchlist Screening", desc: "Automatic sanctions / PEP screening" },
                      velocityChecks: { label: "Velocity Checks", desc: "Transaction frequency rule evaluation" },
                    };
                    const meta = labels[key];
                    return (
                      <div key={key} className="flex items-center justify-between bg-slate-900/60 rounded-lg p-4 border border-slate-800/40">
                        <div>
                          <p className="text-slate-200 text-xs font-semibold">{meta.label}</p>
                          <p className="text-slate-600 text-[10px] mt-0.5">{meta.desc}</p>
                        </div>
                        <ToggleSwitch enabled={enabled} onChange={() => toggleFeature(key)} />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end">
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors">
                  <Icon d={icons.save} size={14} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Team tab */}
          {activeTab === "team" && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="text-slate-400 text-xs">{teamMembers.length} team members</p>
                <button className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                  <Icon d={icons.plus} size={13} />
                  Invite Member
                </button>
              </div>
              <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-800/60">
                      {["Name", "Email", "Role", "Last Login", "Actions"].map(h => (
                        <th key={h} className="text-left text-slate-500 text-xs font-medium px-5 py-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {teamMembers.map(m => (
                      <tr key={m.id} className="hover:bg-slate-800/20 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                              {m.name[0]}
                            </div>
                            <div>
                              <p className="text-white text-xs font-semibold">{m.name}</p>
                              <p className="text-slate-500 font-mono text-[10px]">{m.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4"><span className="text-slate-400 text-xs">{m.email}</span></td>
                        <td className="px-5 py-4">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            m.role === "admin" ? "bg-purple-950/60 text-purple-300 border-purple-800/60" :
                            m.role === "analyst" ? "bg-blue-950/60 text-blue-300 border-blue-800/60" :
                            m.role === "investigator" ? "bg-emerald-950/60 text-emerald-300 border-emerald-800/60" :
                            "bg-slate-800/60 text-slate-400 border-slate-700/60"
                          }`}>{m.role.toUpperCase()}</span>
                        </td>
                        <td className="px-5 py-4"><span className="text-slate-500 text-xs">{m.lastLogin}</span></td>
                        <td className="px-5 py-4">
                          <div className="flex gap-2">
                            <button className="text-xs text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600 px-2.5 py-1 rounded transition-colors">Edit</button>
                            <button className="text-xs text-red-400 hover:text-red-300 border border-red-900/40 hover:border-red-800 px-2.5 py-1 rounded transition-colors">Deactivate</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Integrations tab */}
          {activeTab === "integrations" && (
            <div className="grid md:grid-cols-2 gap-4">
              {integrations.map(i => (
                <div key={i.name} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-800/80 rounded-xl flex items-center justify-center text-xl">{i.icon}</div>
                    <div>
                      <p className="text-white text-sm font-semibold">{i.name}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{i.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      i.connected ? "bg-emerald-950/60 text-emerald-300 border-emerald-800/60" : "bg-slate-800/60 text-slate-500 border-slate-700/60"
                    }`}>{i.connected ? "Connected" : "Not connected"}</span>
                    <button className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                      i.connected ? "text-slate-400 border-slate-700 hover:border-slate-600 hover:text-white" : "bg-blue-600 hover:bg-blue-700 text-white border-blue-700"
                    }`}>{i.connected ? "Configure" : "Connect"}</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Notifications tab */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-6">
                <h2 className="text-white font-semibold text-sm mb-5">Notification Channels</h2>
                <div className="space-y-4">
                  {[
                    { channel: "In-App", desc: "Browser notifications and notification center", critical: true, high: true, medium: true, low: false },
                    { channel: "Email", desc: "Email notifications via SendGrid", critical: true, high: true, medium: false, low: false },
                    { channel: "SMS", desc: "SMS via Twilio (critical only)", critical: true, high: false, medium: false, low: false },
                    { channel: "Slack", desc: "#fraud-alerts channel", critical: true, high: true, medium: false, low: false },
                  ].map(n => (
                    <div key={n.channel} className="bg-slate-900/60 rounded-xl p-4 border border-slate-800/40">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-white text-sm font-semibold">{n.channel}</p>
                          <p className="text-slate-500 text-xs">{n.desc}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {(["critical", "high", "medium", "low"] as const).map(sev => {
                          const defaultVal = sev === "critical" ? n.critical : sev === "high" ? n.high : sev === "medium" ? n.medium : n.low;
                          const colors: Record<string, string> = { critical: "text-red-400", high: "text-orange-400", medium: "text-yellow-400", low: "text-slate-400" };
                          return (
                            <label key={sev} className="flex items-center gap-2 cursor-pointer">
                              <ToggleSwitch enabled={defaultVal} onChange={() => {}} />
                              <span className={`text-xs capitalize ${colors[sev]}`}>{sev}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end">
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors">
                  <Icon d={icons.save} size={14} />
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {/* API Keys tab */}
          {activeTab === "api_keys" && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="text-slate-400 text-xs">{apiKeys.length} API keys</p>
                <button className="flex items-center gap-2 text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium">
                  <Icon d={icons.plus} size={13} />
                  Generate New Key
                </button>
              </div>
              <div className="space-y-3">
                {apiKeys.map(k => (
                  <div key={k.id} className="bg-[#0f172a] border border-slate-800/60 rounded-xl p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-white font-semibold text-sm">{k.name}</p>
                          <div className="flex gap-1">
                            {k.permissions.map(p => (
                              <span key={p} className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                                p === "admin" ? "bg-purple-950/60 text-purple-300 border-purple-800/60" :
                                p === "write" ? "bg-blue-950/60 text-blue-300 border-blue-800/60" :
                                "bg-slate-800/60 text-slate-400 border-slate-700/60"
                              }`}>{p.toUpperCase()}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800/40 rounded-lg px-3 py-2 w-fit">
                          <Icon d={icons.key} size={12} className="text-slate-500" />
                          <span className="text-slate-400 font-mono text-xs">{k.prefix}••••••••••••••••</span>
                          <button className="ml-2 text-slate-600 hover:text-slate-400 transition-colors">
                            <Icon d={icons.copy} size={12} />
                          </button>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-600">
                          <span>Created: {k.created}</span>
                          <span>Last used: {k.lastUsed}</span>
                        </div>
                      </div>
                      <button className="text-xs text-red-400 hover:text-red-300 border border-red-900/40 hover:border-red-800 px-3 py-1.5 rounded-lg transition-colors">
                        Revoke
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
