'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  ShoppingBag, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, Truck, Landmark, 
  ArrowUpRight, RefreshCcw, Tag, FileText
} from 'lucide-react';

export default function PurchaseSummaryReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    setLoading(true);
    const { data: pur } = await supabase
      .from('pur_header')
      .select(`
        *,
        supplier_master (supp_name, supp_place, supp_gst)
      `)
      .order('ph_invdate', { ascending: false });
    
    if (pur) setData(pur);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>Purchase Analysis</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <ShoppingBag className="w-8 h-8 text-blue-400" />
            Purchase Register
          </h1>
          <p>Supplier-wise procurement logs, GST input credit tracking, and invoice reconciliation</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs">
              <Download className="w-4 h-4 mr-2" /> GSTR-2 Export
           </button>
           <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 shadow-blue-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Register
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Invoice Period</h3>
                 <div className="space-y-2">
                    <input type="date" className="input" defaultValue="2026-03-01" />
                    <input type="date" className="input" defaultValue="2026-03-31" />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Supplier Filter</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                    <input className="input pl-9 text-xs" placeholder="Search supplier..." />
                 </div>
              </div>
              <button onClick={fetchPurchases} className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-blue-500/50 transition-all flex items-center justify-center gap-2">
                 <RefreshCcw className="w-3 h-3" /> Update Report
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Purchases</div>
                 <div className="text-2xl font-black text-white font-mono">₹{data.reduce((acc, s) => acc + s.ph_netamt, 0).toLocaleString()}</div>
              </div>
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Input GST</div>
                 <div className="text-2xl font-black text-blue-400 font-mono">₹{data.reduce((acc, s) => acc + s.ph_taxamt, 0).toLocaleString()}</div>
              </div>
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Pending Payments</div>
                 <div className="text-2xl font-black text-slate-400 font-mono">₹0.00</div>
              </div>
           </div>

           <div className="card p-0 overflow-hidden">
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-900/80 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700">
                       <th className="w-24">Inv Date</th>
                       <th className="w-32">Inv No</th>
                       <th>Supplier / Particulars</th>
                       <th className="w-32 text-right">Taxable</th>
                       <th className="w-32 text-right">GST</th>
                       <th className="w-32 text-right">Net Amt</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Syncing inventory ledge...</td></tr>
                    ) : data.length === 0 ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">No purchase records found for this period.</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-400">{new Date(row.ph_invdate).toLocaleDateString()}</td>
                         <td className="font-mono text-xs font-bold text-blue-400">{row.ph_invno}</td>
                         <td>
                            <div className="text-xs text-white font-medium">{row.supplier_master?.supp_name}</div>
                            <div className="text-[9px] text-slate-500 uppercase">{row.supplier_master?.supp_place}</div>
                         </td>
                         <td className="text-right font-mono text-xs text-white">₹{(row.ph_netamt - row.ph_taxamt).toLocaleString()}</td>
                         <td className="text-right font-mono text-xs text-blue-400">₹{row.ph_taxamt.toLocaleString()}</td>
                         <td className="text-right font-mono text-xs font-black text-white">₹{row.ph_netamt.toLocaleString()}</td>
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
