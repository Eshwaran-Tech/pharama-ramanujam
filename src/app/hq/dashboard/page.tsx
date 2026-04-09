'use client';

import { useState } from 'react';
import { 
  Building2, TrendingUp, Package, Users, 
  ChevronRight, ArrowUpRight, ArrowDownRight, 
  MapPin, RefreshCcw, LayoutDashboard,
  BarChart3, PieChart, Activity, ShieldCheck
} from 'lucide-react';

export default function HQDashboard() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Enterprise</span>
             <ChevronRight className="w-3 h-3" />
             <span>HQ Operations</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Building2 className="w-8 h-8 text-indigo-400" />
            Consolidated HQ Dashboard
          </h1>
          <p>Real-time performance metrics, multi-store inventory health, and centralized financial oversight</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20">
              <RefreshCcw className="w-4 h-4 mr-2" /> Global Sync
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-12 grid grid-cols-4 gap-6">
           {[
              { label: 'Group Sales (Today)', val: '₹1,45,200', change: '+12.5%', trend: 'up', icon: TrendingUp, color: 'text-emerald-400' },
              { label: 'Active Branches', val: '04', change: 'All Online', trend: 'neutral', icon: MapPin, color: 'text-indigo-400' },
              { label: 'Consolidated Stock', val: '₹4.2 Cr', change: '-2.4%', trend: 'down', icon: Package, color: 'text-blue-400' },
              { label: 'Total Customers', val: '12,450', change: '+45 new', trend: 'up', icon: Users, color: 'text-amber-400' },
           ].map(card => (
              <div key={card.label} className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{card.label}</span>
                    <card.icon className={`w-4 h-4 ${card.color}`} />
                 </div>
                 <div className="text-2xl font-black text-white font-mono">{card.val}</div>
                 <div className="mt-2 flex items-center gap-1.5">
                    {card.trend === 'up' ? <ArrowUpRight className="w-3 h-3 text-emerald-400" /> : card.trend === 'down' ? <ArrowDownRight className="w-3 h-3 text-rose-400" /> : <Activity className="w-3 h-3 text-slate-500" />}
                    <span className={`text-[10px] font-bold ${card.trend === 'up' ? 'text-emerald-400' : card.trend === 'down' ? 'text-rose-400' : 'text-slate-500'}`}>{card.change}</span>
                 </div>
              </div>
           ))}
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
           <div className="card p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Branch-wise Revenue Split</h3>
                 <div className="flex gap-2">
                    <button className="badge badge-secondary">Past 24 Hours</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500">
                       <th className="w-48">Branch Name</th>
                       <th className="text-center">Status</th>
                       <th className="text-right">Today Sales</th>
                       <th className="text-right">Collection</th>
                       <th className="w-32 text-center">Efficiency</th>
                    </tr>
                 </thead>
                 <tbody>
                    {[
                       { name: 'Pharma Main - Madurai', status: 'ONLINE', sales: '85,420', coll: '72,000', eff: 94 },
                       { name: 'Pharma West - Theni', status: 'ONLINE', sales: '42,100', coll: '39,500', eff: 88 },
                       { name: 'Pharma North - Dindigul', status: 'SYNCING', sales: '17,680', coll: '15,200', eff: 91 },
                       { name: 'Retail Outlet - TVS Nagar', status: 'OFFLINE', sales: '0', coll: '0', eff: 0 },
                    ].map((row, i) => (
                       <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          <td className="font-bold text-xs text-white uppercase">{row.name}</td>
                          <td className="text-center">
                             <span className={`px-2 py-0.5 rounded-full text-[8px] font-black ${row.status === 'ONLINE' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : row.status === 'SYNCING' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-slate-800 text-slate-500 border border-slate-700'}`}>
                                {row.status}
                             </span>
                          </td>
                          <td className="text-right font-mono text-xs text-white">₹{row.sales}</td>
                          <td className="text-right font-mono text-xs text-indigo-400">₹{row.coll}</td>
                          <td className="text-center">
                             <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden max-w-[80px] mx-auto">
                                <div className="bg-indigo-500 h-full" style={{ width: `${row.eff}%` }} />
                             </div>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="card border-indigo-500/20 bg-indigo-500/5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-6 flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4" /> Global Compliance Audit
              </h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-500 font-bold uppercase">NRx Sale Registry</span>
                    <span className="text-emerald-500 font-black">VALIDATED</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-500 font-bold uppercase">GSTR-1 Push Status</span>
                    <span className="text-amber-500 font-black">PENDING (3/4)</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-500 font-bold uppercase">Critical Expiry Count</span>
                    <span className="text-rose-500 font-black">42 ITEMS</span>
                 </div>
              </div>
           </div>

           <div className="card border-slate-800 bg-[#0a0e1a]">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Inter-branch Traffic</h3>
              <div className="space-y-3">
                 {[1, 2].map(i => (
                    <div key={i} className="p-3 rounded-lg bg-slate-900/50 border border-slate-800 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                             <RefreshCcw className="w-4 h-4 text-indigo-400" />
                          </div>
                          <div>
                             <div className="text-[10px] font-bold text-white uppercase truncate w-32">Stock Transfer #20{i}</div>
                             <div className="text-[8px] text-slate-600">Main → Theni</div>
                          </div>
                       </div>
                       <ArrowRight className="w-3 h-3 text-slate-700" />
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
