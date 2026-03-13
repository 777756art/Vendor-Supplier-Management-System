import { ShieldCheck, Users, ArrowRight, Sparkles } from 'lucide-react';

interface RoleSelectionProps {
  onSelectRole: (role: 'admin' | 'staff') => void;
}

export function RoleSelection({ onSelectRole }: RoleSelectionProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--surface-bg)] overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-4xl w-full px-4 text-center">
        <div className="mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest mb-6">
            <Sparkles className="w-4 h-4" />
            Next-Gen Enterprise Suite
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-4 tracking-tighter">
            Vendor<span className="text-emerald-500">Pro</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 font-medium">Select your workspace access level</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Admin Option */}
          <button
            onClick={() => onSelectRole('admin')}
            className="group relative p-8 glass-card text-left hover:scale-[1.05] transition-all duration-500 hover:border-emerald-500/50"
          >
            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight className="w-6 h-6 text-emerald-500" />
            </div>
            <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl w-fit mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-500">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Systems Director</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Full administrative access, audit logs, and system configuration.</p>
          </button>

          {/* Staff Option */}
          <button
            onClick={() => onSelectRole('staff')}
            className="group relative p-8 glass-card text-left hover:scale-[1.05] transition-all duration-500 hover:border-blue-500/50"
          >
            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight className="w-6 h-6 text-blue-500" />
            </div>
            <div className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl w-fit mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-500">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Procurement Officer</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Manage vendors, record purchases, and view standard reports.</p>
          </button>
        </div>
      </div>
    </div>
  );
}
