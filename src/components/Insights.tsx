import React from 'react';
import { TrendingUp, Award, AlertCircle, ShoppingBag, PieChart, Activity, Zap, ShieldCheck } from 'lucide-react';
import { Vendor, Purchase } from '../types';

interface InsightsProps {
    vendors: Vendor[];
    purchases: Purchase[];
}

export function Insights({ vendors, purchases }: InsightsProps) {
    // Calculate analytics
    const vendorStats = vendors.map(v => {
        const vPurchases = purchases.filter(p => p.vendorName === v.name);
        const totalSpent = vPurchases.reduce((sum, p) => sum + (p.quantity * p.price), 0);
        const reliability = vPurchases.length > 0 ? (vPurchases.filter(p => p.status === 'paid').length / vPurchases.length) * 100 : 0;
        return { name: v.name, totalSpent, reliability, count: vPurchases.length };
    }).sort((a, b) => b.totalSpent - a.totalSpent);

    const topSpending = vendorStats.slice(0, 5);
    const maxSpent = Math.max(...topSpending.map(v => v.totalSpent), 1);

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Expenditure Analysis */}
                <div className="lg:col-span-2 glass-card p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl">
                                <PieChart className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-900 dark:text-white">Expenditure Profile</h3>
                                <p className="text-sm font-medium text-slate-500 tracking-tight">Top 5 Vendors by Volume</p>
                            </div>
                        </div>
                        <Zap className="w-6 h-6 text-yellow-500 animate-pulse" />
                    </div>

                    <div className="space-y-6">
                        {topSpending.map((v, i) => (
                            <div key={v.name} className="space-y-2">
                                <div className="flex justify-between items-end">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-black text-slate-400 w-4">0{i + 1}</span>
                                        <span className="font-bold text-slate-700 dark:text-slate-200">{v.name}</span>
                                    </div>
                                    <span className="text-sm font-black text-slate-900 dark:text-white">₹{v.totalSpent.toLocaleString()}</span>
                                </div>
                                <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-[var(--glass-border)]">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: `${(v.totalSpent / maxSpent) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                        {topSpending.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                                <Activity className="w-12 h-12 mb-4 opacity-20" />
                                <p className="font-bold">No procurement data available</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Reliability Score */}
                <div className="glass-card p-8 flex flex-col">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-2xl">
                            <Award className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white">Vendor Trust</h3>
                            <p className="text-sm font-medium text-slate-500 tracking-tight">Trust Index Score</p>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center text-center">
                        {vendorStats.length > 0 ? (
                            <>
                                <div className="relative mb-6">
                                    <svg className="w-32 h-32 transform -rotate-90">
                                        <circle
                                            cx="64"
                                            cy="64"
                                            r="58"
                                            stroke="currentColor"
                                            strokeWidth="10"
                                            fill="transparent"
                                            className="text-slate-100 dark:text-slate-800"
                                        />
                                        <circle
                                            cx="64"
                                            cy="64"
                                            r="58"
                                            stroke="currentColor"
                                            strokeWidth="10"
                                            fill="transparent"
                                            strokeDasharray={364.4}
                                            strokeDashoffset={364.4 - (364.4 * (vendorStats[0].reliability / 100))}
                                            className="text-emerald-500 transition-all duration-1000 ease-out"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-2xl font-black text-slate-900 dark:text-white">{Math.round(vendorStats[0].reliability)}%</span>
                                    </div>
                                </div>
                                <h4 className="font-black text-lg text-slate-900 dark:text-white mb-2">{vendorStats[0].name}</h4>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-full text-xs font-black uppercase tracking-widest">
                                    <ShieldCheck className="w-3 h-3" />
                                    Most Reliable Partner
                                </div>
                            </>
                        ) : (
                            <div className="text-slate-400">
                                <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-20" />
                                <p className="font-bold">Awaiting Transaction History</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* AI Performance Tips */}
            <div className="glass-card p-8 bg-gradient-to-br from-indigo-600 to-violet-700 text-white relative overflow-hidden group">
                <div className="absolute right-[-20px] bottom-[-20px] transform rotate-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <Sparkles className="w-64 h-64" />
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-black tracking-tight uppercase">Smart Procurement Advisor</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                                <TrendingUp className="w-6 h-6 flex-shrink-0 text-emerald-300" />
                                <div>
                                    <p className="font-black text-sm uppercase mb-1">Cost Efficiency</p>
                                    <p className="text-sm font-medium text-emerald-50/80">Batching purchases from {topSpending[0]?.name || 'primary vendor'} could save up to 8% in logistics costs.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                                <AlertCircle className="w-6 h-6 flex-shrink-0 text-orange-300" />
                                <div>
                                    <p className="font-black text-sm uppercase mb-1">Financial Health</p>
                                    <p className="text-sm font-medium text-emerald-50/80">You have {purchases.filter(p => p.status === 'pending').length} pending payments. Clearing them would improve your reliability score.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center items-center p-8 bg-white/10 rounded-3xl border border-white/10 text-center">
                            <ShoppingBag className="w-12 h-12 mb-4 text-emerald-300" />
                            <p className="font-black text-2xl mb-1">Smart Restock</p>
                            <p className="text-sm font-bold text-emerald-50/60 uppercase tracking-widest leading-none">Automated recommendation active</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
