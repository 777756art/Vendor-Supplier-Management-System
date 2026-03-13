import { useState, useEffect } from 'react';
import { VendorList } from './components/VendorList';
import { AddVendor } from './components/AddVendor';
import { PurchaseTracking } from './components/PurchaseTracking';
import { Reports } from './components/Reports';
import { Assistant } from './components/Assistant';
import { Insights } from './components/Insights';
import { RoleSelection } from './components/RoleSelection';
import { AdminConsole } from './components/AdminConsole';
import { 
  Menu, Moon, Sun, LayoutDashboard, Users, 
  ShoppingCart, BarChart3, 
  Sparkles, Shield, LogOut
} from 'lucide-react';
import { Vendor, Purchase } from './types';

export function App() {
  const [userRole, setUserRole] = useState<'admin' | 'staff' | null>(() => {
    return localStorage.getItem('userRole') as 'admin' | 'staff' | null;
  });
  const [activeTab, setActiveTab] = useState<'dashboard' | 'vendors' | 'purchases' | 'reports' | 'insights' | 'admin'>('dashboard');
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  // Theme effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedVendors = localStorage.getItem('vendors');
    const savedPurchases = localStorage.getItem('purchases');
    
    if (savedVendors) setVendors(JSON.parse(savedVendors));
    if (savedPurchases) setPurchases(JSON.parse(savedPurchases));
  }, []);

  // Save userRole to localStorage
  useEffect(() => {
    if (userRole) localStorage.setItem('userRole', userRole);
    else localStorage.removeItem('userRole');
  }, [userRole]);

  // Save vendors to localStorage
  useEffect(() => {
    localStorage.setItem('vendors', JSON.stringify(vendors));
  }, [vendors]);

  // Save purchases to localStorage
  useEffect(() => {
    localStorage.setItem('purchases', JSON.stringify(purchases));
  }, [purchases]);

  const handleAddVendor = (vendor: Vendor) => {
    if (vendor.id) {
      setVendors(vendors.map(v => v.id === vendor.id ? vendor : v));
    } else {
      const newVendor: Vendor = {
        ...vendor,
        id: Date.now().toString(),
      };
      setVendors([...vendors, newVendor]);
    }
    setShowAddVendor(false);
  };

  const handleDeleteVendor = (id: string) => {
    setVendors(vendors.filter(v => v.id !== id));
  };

  const handleAddPurchase = (purchase: Purchase) => {
    const newPurchase: Purchase = {
      ...purchase,
      id: Date.now().toString(),
    };
    setPurchases([...purchases, newPurchase]);
  };

  const handleDeletePurchase = (id: string) => {
    setPurchases(purchases.filter(p => p.id !== id));
  };

  const totalVendors = vendors.length;
  const totalPurchases = purchases.length;
  const totalSpent = purchases.reduce((sum, p) => sum + (p.quantity * p.price), 0);

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Background Orbs for Premium Look */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 glass-morphism border-b border-[var(--glass-border)] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl shadow-lg ring-1 ring-white/20">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                  Vendor<span className="text-emerald-500">Pro</span>
                </h1>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">Smart Procurement</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Role Indicator */}
              {userRole && (
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-[var(--glass-border)]">
                  {userRole === 'admin' ? (
                    <Shield className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Users className="w-4 h-4 text-blue-500" />
                  )}
                  <span className="text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">
                    {userRole === 'admin' ? 'Systems Director' : 'Procure Officer'}
                  </span>
                </div>
              )}

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-[var(--glass-border)] rounded-2xl text-slate-600 dark:text-slate-300 hover:scale-110 transition-transform shadow-sm"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Logout Button */}
              {userRole && (
                <button
                  onClick={() => setUserRole(null)}
                  className="p-3 bg-red-500/10 dark:bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors"
              >
                <Menu className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10">
        {/* Navigation Tabs */}
        <nav className={`flex gap-3 mb-10 overflow-x-auto pb-4 scrollbar-hide ${mobileMenuOpen ? 'flex-col' : 'flex-row'}`}>
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'vendors', icon: Users, label: 'Vendors' },
            { id: 'purchases', icon: ShoppingCart, label: 'Purchases' },
            { id: 'reports', icon: BarChart3, label: 'Reports' },
            { id: 'insights', icon: Sparkles, label: 'AI Insights' },
            ...(userRole === 'admin' ? [{ id: 'admin', icon: Shield, label: 'Admin Console' }] : []),
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setMobileMenuOpen(false);
              }}
              className={`nav-link ${
                activeTab === tab.id
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 ring-1 ring-emerald-400/50'
                  : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 shadow-sm border border-[var(--glass-border)]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Stats Cards */}
              <div className="glass-card p-8 group hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Total Vendors</p>
                    <p className="text-4xl font-black text-slate-900 dark:text-white mt-2">{totalVendors}</p>
                  </div>
                  <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                    <Users className="w-8 h-8" />
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 group hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Transactions</p>
                    <p className="text-4xl font-black text-slate-900 dark:text-white mt-2">{totalPurchases}</p>
                  </div>
                  <div className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 group hover:scale-[1.02] transition-transform">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider">Total Capital Outflow</p>
                    <p className="text-4xl font-black text-slate-900 dark:text-white mt-2">₹{totalSpent.toLocaleString()}</p>
                  </div>
                  <div className="p-4 bg-indigo-500/10 text-indigo-500 rounded-2xl group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                    <BarChart3 className="w-8 h-8" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => {
                  setShowAddVendor(true);
                  setActiveTab('vendors');
                }}
                className="btn-primary group !py-8 flex flex-col items-center justify-center text-center p-6"
              >
                <div className="p-4 bg-white/20 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="font-black text-xl">Onboard New Vendor</h3>
                <p className="text-emerald-50/80 mt-1 font-medium">Expand your supplier network</p>
              </button>

              <button
                onClick={() => {
                  setActiveTab('purchases');
                }}
                className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl !py-8 flex flex-col items-center justify-center text-center p-6 hover:scale-[1.02] transition-transform shadow-xl"
              >
                <div className="p-4 bg-slate-800 dark:bg-slate-100 rounded-2xl mb-4">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h3 className="font-black text-xl">Log Purchase</h3>
                <p className="text-slate-400 dark:text-slate-500 mt-1 font-medium">Record new inventory arrival</p>
              </button>
            </div>

            {/* Recent Activity */}
            {purchases.length > 0 && (
              <div className="glass-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">Recent Procurement Activity</h2>
                  <button className="text-emerald-500 font-bold hover:underline">View All</button>
                </div>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {purchases.slice(-5).reverse().map(purchase => (
                    <div key={purchase.id} className="flex items-center justify-between p-5 bg-white/50 dark:bg-slate-900/50 rounded-2xl border border-[var(--glass-border)] group hover:border-emerald-500/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                          <ShoppingCart className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-black text-slate-900 dark:text-white">{purchase.productName}</p>
                          <p className="text-sm font-medium text-slate-500">{purchase.vendorName} • {new Date(purchase.purchaseDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</p>
                        </div>
                      </div>
                      <p className="font-black text-xl text-slate-900 dark:text-white">₹{(purchase.quantity * purchase.price).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Vendors Tab */}
        {activeTab === 'vendors' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center bg-white/30 dark:bg-slate-800/30 p-8 rounded-3xl border border-[var(--glass-border)] backdrop-blur-sm">
              <div>
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">Vendor Directory</h2>
                <p className="text-slate-500 font-medium">Manage and monitor your suppliers</p>
              </div>
              <button
                onClick={() => setShowAddVendor(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                Add Vendor
              </button>
            </div>

            {showAddVendor && (
              <div className="animate-fade-in">
                <AddVendor onAdd={handleAddVendor} onCancel={() => setShowAddVendor(false)} />
              </div>
            )}

            <VendorList vendors={vendors} onDelete={handleDeleteVendor} onEdit={() => {
              setShowAddVendor(true);
            }} purchases={purchases} />
          </div>
        )}

        {/* Purchases Tab */}
        {activeTab === 'purchases' && (
          <div className="animate-fade-in">
            <PurchaseTracking
              vendors={vendors}
              purchases={purchases}
              onAddPurchase={handleAddPurchase}
              onDeletePurchase={handleDeletePurchase}
            />
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="animate-fade-in">
            <Reports vendors={vendors} purchases={purchases} />
          </div>
        )}

        {/* Insights Tab */}
        {activeTab === 'insights' && (
          <div className="animate-fade-in">
            <Insights vendors={vendors} purchases={purchases} />
          </div>
        )}
        {/* Admin Tab */}
        {activeTab === 'admin' && userRole === 'admin' && (
          <div className="animate-fade-in">
            <AdminConsole vendors={vendors} purchases={purchases} />
          </div>
        )}
      </div>

      {/* Role Selection Overlay */}
      {!userRole && <RoleSelection onSelectRole={setUserRole} />}

      {/* AI Assistant FAB */}
      <Assistant 
        vendors={vendors} 
        purchases={purchases} 
        onNavigate={(tab) => {
          setActiveTab(tab as any);
          setMobileMenuOpen(false);
        }}
      />
    </div>
  );
}
