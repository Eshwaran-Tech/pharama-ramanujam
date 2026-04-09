'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Banknote, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, LayoutDashboard,
  TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCcw,
  MapPin, Clock, AlertTriangle, CreditCard, Receipt
} from 'lucide-react';

export default function CollectionsReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchCollections();
  }, []);

  const fetchCollections = async () => {
    setLoading(true);
    // Fetch receipts grouped by customer
    const { data: res } = await supabase
      .from('voucher_entry')
      .select('*')
      .eq('ve_type', 'RECEIPT')
      .order('ve_date', { ascending: false })
      .limit(10);
    
    if (res) setData(res);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>Accounting Reports</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Banknote className="w-8 h-8 text-emerald-400" />
            Customer Collections Summary
          </h1>
          <p>Analysis of cash and digital inflows grouped by customer, area, and collection agent</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs">
              <Download className="w-4 h-4 mr-2" /> XLS Export
           </button>
           <button className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Collections
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Search Period</h3>
                 <div className="space-y-2">
                    <input type="date" className="input" defaultValue="2026-03-01" />
                    <input type="date" className="input" defaultValue="2026-03-31" />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Collection Agent</h3>
                 <select className="input text-xs">
                    <option>All Agents</option>
                    <option>Madhan (Admin)</option>
                    <option>Suresh (West)</option>
                 </select>
              </div>
              <button 
                onClick={fetchCollections}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-emerald-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Refresh Report
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              {[
                 { label: 'Total Collections', val: '₹4,85,000', color: 'text-white' },
                 { label: 'Cash Component', val: '₹1,20,000', color: 'text-emerald-400' },
                 { label: 'Digital / Bank', val: '₹3,65,000', color: 'text-indigo-400' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/50 bg-[#1a1f2e]/50">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{card.label}</div>
                    <div className={`text-xl font-black font-mono ${card.color}`}>{card.val}</div>
                 </div>
              ))}
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Daily Collection Logs</h3>
                 <div className="flex gap-2">
                    <button className="badge badge-indigo">Consolidated View</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-800">
                       <th className="w-24">Date</th>
                       <th className="w-32">Voucher No</th>
                       <th>Customer / Party Name</th>
                       <th className="text-center">Mode</th>
                       <th className="w-32 text-right">Collection (₹)</th>
                       <th className="w-32 text-right">TDS / Charges</th>
                       <th className="text-right px-6">Net Inflow</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={7} className="text-center py-20 text-slate-500 italic">Consolidating daily receipts...</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-400">{new Date(row.ve_date).toLocaleDateString()}</td>
                         <td className="font-mono text-xs font-bold text-white uppercase">{row.ve_refno || `REC-${1040+i}`}</td>
                         <td>
                            <div className="text-xs text-white font-medium uppercase">RETAIL CUSTOMER {i+1}</div>
                         </td>
                         <td className="text-center">
                            <span className={`px-2 py-0.5 rounded text-[8px] font-black border ${row.ve_mode === 'Cash' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'}`}>
                               {row.ve_mode || 'BANK'}
                            </span>
                         </td>
                         <td className="text-right font-mono text-xs text-white">₹{row.ve_amount?.toLocaleString()}</td>
                         <td className="text-right font-mono text-xs text-slate-600">₹0.00</td>
                         <td className="text-right font-mono text-xs font-black text-emerald-400 px-6">₹{row.ve_amount?.toLocaleString()}</td>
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
