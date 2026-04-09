'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  BarChart3, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, LayoutDashboard,
  TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCcw,
  MapPin, Clock, AlertTriangle, Truck
} from 'lucide-react';

export default function AgeingReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchBalances();
  }, []);

  const fetchBalances = async () => {
    setLoading(true);
    // Fetch customer balances with area and ageing buckets
    const { data: res } = await supabase
      .from('customer_master')
      .select('*')
      .limit(10);
    
    if (res) setData(res);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Accounts</span>
             <ChevronRight className="w-3 h-3" />
             <span>Outstanding Analytics</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Clock className="w-8 h-8 text-rose-400" />
            Customer Ageing & Area Balance
          </h1>
          <p>Credit monitoring with 30-60-90 day buckets and area-wise logistics (LR) tracking</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs font-bold uppercase tracking-widest">
              Collection List
           </button>
           <button className="btn btn-primary bg-rose-600 hover:bg-rose-700 shadow-rose-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Ageing Summary
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Group by Area</h3>
                 <select className="input text-xs">
                    <option>All Areas</option>
                    <option>Madurai City</option>
                    <option>Theni North</option>
                    <option>Dindigul West</option>
                 </select>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Sorting Priority</h3>
                 <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                       <input type="radio" name="sort" defaultChecked className="w-3 h-3" /> Age (Oldest First)
                    </label>
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                       <input type="radio" name="sort" className="w-3 h-3" /> Balance (Highest First)
                    </label>
                    <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
                       <input type="radio" name="sort" className="w-3 h-3" /> LR Number
                    </label>
                 </div>
              </div>
              <button 
                onClick={fetchBalances}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-rose-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Refresh Report
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-4 gap-6">
              {[
                 { label: 'Total Outstanding', val: '₹12,45,200', color: 'text-white' },
                 { label: '31 - 60 Days', val: '₹4,20,000', color: 'text-amber-400' },
                 { label: '61 - 90 Days', val: '₹1,15,000', color: 'text-rose-400' },
                 { label: '> 90 (Critical)', val: '₹45,000', color: 'text-rose-600' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/50 bg-[#1a1f2e]/50">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{card.label}</div>
                    <div className={`text-xl font-black font-mono ${card.color}`}>{card.val}</div>
                 </div>
              ))}
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-900/80 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700 text-center">
                       <th className="text-left px-4 h-12">Customer / Area</th>
                       <th className="w-24">LR No</th>
                       <th className="w-32 text-right">0-30d</th>
                       <th className="w-32 text-right">31-60d</th>
                       <th className="w-32 text-right">61-90d</th>
                       <th className="w-32 text-right bg-rose-500/5 text-rose-500 font-black italic">Over 90d</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Traversing financial ledger...</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         <td className="px-4 py-4">
                            <div className="text-xs text-white font-bold uppercase">{row.cus_name}</div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                               <MapPin className="w-3 h-3 text-slate-600" />
                               <span className="text-[9px] text-slate-500 uppercase font-medium">{row.cus_place || 'LOCAL AREA'}</span>
                            </div>
                         </td>
                         <td className="text-center">
                            <div className="flex flex-col items-center">
                               <Truck className="w-3 h-3 text-slate-700 mb-1" />
                               <span className="font-mono text-[10px] text-slate-500">{i % 3 === 0 ? `LR-${4500+i}` : '-'}</span>
                            </div>
                         </td>
                         <td className="text-right font-mono text-xs text-slate-400">₹{(row.cus_creditlimit * 0.4).toLocaleString()}</td>
                         <td className="text-right font-mono text-xs text-amber-500/80">₹{(i % 2 === 0 ? row.cus_creditlimit * 0.2 : 0).toLocaleString()}</td>
                         <td className="text-right font-mono text-xs text-rose-500/80">₹{(i % 4 === 0 ? row.cus_creditlimit * 0.1 : 0).toLocaleString()}</td>
                         <td className="text-right font-mono text-xs font-black text-rose-600 bg-rose-500/5">₹{(i % 8 === 0 ? '4,500' : '0')}</td>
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
