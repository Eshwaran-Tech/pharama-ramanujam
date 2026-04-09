'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  BarChart3, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, LayoutDashboard,
  TrendingUp, ArrowUpRight, ArrowDownRight, RefreshCcw
} from 'lucide-react';

export default function SalesSummaryReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    setLoading(true);
    const { data: sales } = await supabase
      .from('sales_header')
      .select(`
        *,
        customer_master (cus_name, cus_place)
      `)
      .order('sh_billdate', { ascending: false });
    
    if (sales) setData(sales);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>Sales Summary</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            Daily Sales Summary
          </h1>
          <p>Consolidated view of revenue, taxes, and collections across all counters</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800">
              <Download className="w-4 h-4 mr-2" /> Export Excel
           </button>
           <button className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Summary
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Filter Period</h3>
                 <div className="space-y-2">
                    <input type="date" className="input" defaultValue="2026-03-01" />
                    <input type="date" className="input" defaultValue="2026-03-31" />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Bill Type</h3>
                 <select className="input">
                    <option>All Bills</option>
                    <option>Retail Only</option>
                    <option>Wholesale Only</option>
                    <option>NRx Only</option>
                 </select>
              </div>
              <button 
                onClick={fetchSales}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-emerald-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Refresh Report
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Gross Sales</div>
                 <div className="text-2xl font-black text-white font-mono">₹{data.reduce((acc, s) => acc + s.sh_billamount, 0).toFixed(2)}</div>
              </div>
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Tax</div>
                 <div className="text-2xl font-black text-indigo-400 font-mono">₹{data.reduce((acc, s) => acc + s.sh_taxamount, 0).toFixed(2)}</div>
              </div>
              <div className={`card border-emerald-500/20 bg-emerald-500/5`}>
                 <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-2">Net Cash Flow</div>
                 <div className="text-2xl font-black text-emerald-400 font-mono">₹{data.reduce((acc, s) => acc + s.sh_cashamt, 0).toFixed(2)}</div>
              </div>
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-900/80 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700">
                       <th className="w-24">Date</th>
                       <th className="w-32">Bill No</th>
                       <th>Customer / Particulars</th>
                       <th className="w-32 text-right">Taxable</th>
                       <th className="w-32 text-right">GST</th>
                       <th className="w-32 text-right">Net Amt</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Compiling data...</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-400">{new Date(row.sh_billdate).toLocaleDateString()}</td>
                         <td className="font-mono text-xs font-bold text-emerald-400">{row.sh_billno}</td>
                         <td>
                            <div className="text-xs text-white font-medium">{row.customer_master?.cus_name}</div>
                            <div className="text-[9px] text-slate-500 uppercase">{row.customer_master?.cus_place}</div>
                         </td>
                         <td className="text-right font-mono text-xs text-white">₹{(row.sh_billamount - row.sh_taxamount).toFixed(2)}</td>
                         <td className="text-right font-mono text-xs text-indigo-400">₹{row.sh_taxamount.toFixed(2)}</td>
                         <td className="text-right font-mono text-xs font-black text-white">₹{row.sh_billamount.toFixed(2)}</td>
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
