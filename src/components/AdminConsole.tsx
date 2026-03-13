import { Settings, Shield, HardDrive, Database, History, RefreshCcw, Download, Trash2, AlertTriangle, Activity } from 'lucide-react';
import { Vendor, Purchase } from '../types';

interface AdminConsoleProps {
  vendors: Vendor[];
  purchases: Purchase[];
}

export function AdminConsole({ vendors, purchases }: AdminConsoleProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* System Health */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-2xl">
                  <HardDrive className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">System Diagnostics</h2>
                  <p className="text-sm font-medium text-slate-500">Real-time infrastructure overview</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                Systems Operational
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-[var(--glass-border)]">
                <p className="text-xs font-black text-slate-500 uppercase mb-2">Database Records</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">{(vendors.length + purchases.length).toLocaleString()}</span>
                  <Database className="w-4 h-4 text-emerald-500 mb-1.5" />
                </div>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-[var(--glass-border)]">
                <p className="text-xs font-black text-slate-500 uppercase mb-2">Memory Usage</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">14.2 MB</span>
                  <Activity className="w-4 h-4 text-blue-500 mb-1.5" />
                </div>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-[var(--glass-border)]">
                <p className="text-xs font-black text-slate-500 uppercase mb-2">Last Audit</p>
                <div className="flex items-end gap-2">
                  <span className="text-lg font-black text-slate-900 dark:text-white">2 min ago</span>
                  <History className="w-4 h-4 text-indigo-500 mb-1.5" />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6">Security & Governance</h3>
            <div className="space-y-4">
              {[
                { label: 'Role-Based Access Control', status: 'Active', icon: Shield },
                { label: 'Automatic Cloud Sync', status: 'Connected', icon: RefreshCcw },
                { label: 'Data Encryption (AES-256)', status: 'Enabled', icon: Shield },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-[var(--glass-border)]">
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-slate-400" />
                    <span className="font-bold text-slate-700 dark:text-slate-200">{item.label}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                    item.status === 'Active' || item.status === 'Connected' || item.status === 'Enabled' 
                      ? 'bg-emerald-500/10 text-emerald-500' 
                      : 'bg-slate-500/10 text-slate-500'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="space-y-6">
          <div className="glass-card p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <h3 className="text-lg font-black mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-sm font-bold">
                Generate Audit Log
                <Download className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-sm font-bold">
                Run Consistency Check
                <RefreshCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="glass-card p-6 border-red-500/20">
            <h3 className="text-lg font-black text-red-500 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Danger Zone
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-4 italic">Irreversible system operations perform with extreme caution.</p>
            <button className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all font-bold text-sm border border-red-500/50">
              <Trash2 className="w-4 h-4" />
              Purge All Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
