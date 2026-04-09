'use client';

import { useState } from 'react';
import { 
  Award, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, LayoutDashboard,
  TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCcw,
  Star, Gift, CreditCard, ShoppingBag
} from 'lucide-react';

export default function LoyaltyReport() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);

  const handleFetch = () => {
    setLoading(true);
    // Mocking loyalty data
    const mockData = [
      { code: 'CU-101', name: 'MADHAN KUMAR', points: 450, worth: 45, visits: 12, last: '2026-03-20' },
      { code: 'CU-204', name: 'RAJESHWARI PHARMA', points: 1250, worth: 125, visits: 24, last: '2026-03-26' },
      { code: 'CU-305', name: 'CITY DRUGS', points: 85, worth: 8.5, visits: 3, last: '2026-03-15' },
    ];
    setData(mockData);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>CRM Analytics</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Award className="w-8 h-8 text-amber-500" />
            Customer Loyalty & Points
          </h1>
          <p>Analyze customer retention metrics, earned points, and point-to-value conversion ledger</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-amber-600 hover:bg-amber-700 shadow-amber-500/20">
              <Gift className="w-4 h-4 mr-2" /> Redemption History
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 mt-8">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Search Profile</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input className="input pl-10 text-xs" placeholder="Search by Mobile or Name..." />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tier Filter</h3>
                 <select className="input text-xs">
                    <option>All Customers</option>
                    <option>Platinum (1000+ pts)</option>
                    <option>Gold (500+ pts)</option>
                    <option>Standard</option>
                 </select>
              </div>
              <button 
                onClick={handleFetch}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-amber-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Refresh Analytics
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              {[
                 { label: 'Total Issued Points', val: '1.4 L', icon: Star, color: 'text-amber-500' },
                 { label: 'Redemption Val', val: '₹14,500', icon: CreditCard, color: 'text-emerald-400' },
                 { label: 'Avg Pts / Bill', val: '12', icon: ShoppingBag, color: 'text-indigo-400' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/10 bg-slate-900/50">
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{card.label}</span>
                       <card.icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div className="text-xl font-black text-white font-mono">{card.val}</div>
                 </div>
              ))}
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Loyalty Balance Ledger</h3>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400">
                       <th className="w-24">Code</th>
                       <th>Customer Name</th>
                       <th className="text-center">Total Visits</th>
                       <th className="w-32 text-right">Points Bal</th>
                       <th className="w-32 text-right">Cash Value</th>
                       <th className="text-right px-6">Last Bill Date</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic uppercase font-bold text-[10px]">Projecting CRM Data...</td></tr>
                    ) : data.length === 0 ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-700 italic">No records loaded. Use filters to begin.</td></tr>
                    ) : data.map((row, i) => (
                       <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          <td className="font-mono text-[10px] text-slate-500">{row.code}</td>
                          <td className="text-xs text-white font-bold uppercase">{row.name}</td>
                          <td className="text-center font-mono text-xs text-indigo-400">{row.visits}</td>
                          <td className="text-right font-mono text-xs font-black text-amber-500">{row.points}</td>
                          <td className="text-right font-mono text-xs text-emerald-400">₹{row.worth.toFixed(2)}</td>
                          <td className="text-right font-mono text-xs text-slate-500 px-6">{row.last}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>
    </div>
  );
}
