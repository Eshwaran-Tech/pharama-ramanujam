'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Warehouse, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, Package, AlertTriangle,
  ArrowUpRight, RefreshCcw, Tag, FileText, TrendingDown
} from 'lucide-react';

export default function InventoryStatusReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    const { data: batches } = await supabase
      .from('batch_master')
      .select(`
        *,
        product_master (p_name, p_code, p_pack, p_hsn)
      `)
      .gt('bm_qty', 0)
      .order('bm_expiry', { ascending: true });
    
    if (batches) setData(batches);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>Stock Analytics</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Warehouse className="w-8 h-8 text-amber-500" />
            Stock Status (Batch-wise)
          </h1>
          <p>Real-time inventory valuation, expiry forecasting, and warehouse tray mapping</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs font-bold uppercase tracking-widest">
              Full Valuation
           </button>
           <button className="btn btn-primary bg-amber-600 hover:bg-amber-700 shadow-amber-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Stock List
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-12">
           <div className="grid grid-cols-4 gap-6 mb-6">
              <div className="card bg-amber-500/5 border-amber-500/20">
                 <div className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-2">Inventory Value (MRP)</div>
                 <div className="text-2xl font-black text-white font-mono">₹{data.reduce((acc, b) => acc + (b.bm_mrp * b.bm_qty), 0).toLocaleString()}</div>
              </div>
              <div className="card bg-rose-500/5 border-rose-500/20">
                 <div className="text-[10px] font-black uppercase tracking-widest text-rose-500 mb-2 flex justify-between items-center">
                    <span>Critical Expiry (90d)</span>
                    <AlertTriangle className="w-3 h-3" />
                 </div>
                 <div className="text-2xl font-black text-white font-mono">12 Items</div>
              </div>
              <div className="card bg-emerald-500/5 border-emerald-500/20">
                 <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-2">Active Batches</div>
                 <div className="text-2xl font-black text-white font-mono">{data.length}</div>
              </div>
              <div className="card bg-slate-900 border-slate-800">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Pack Units</div>
                 <div className="text-2xl font-black text-white font-mono">{data.reduce((acc, b) => acc + b.bm_qty, 0)}</div>
              </div>
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/30">
                 <div className="relative w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input className="input pl-10 h-9 text-xs" placeholder="Filter by product name or HSN..." />
                 </div>
                 <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg bg-slate-800 text-[10px] font-black text-white uppercase tracking-widest border border-slate-700">All Stock</button>
                    <button className="px-3 py-1.5 rounded-lg bg-slate-950 text-[10px] font-black text-rose-400 uppercase tracking-widest border border-rose-500/20">Near Expiry</button>
                    <button className="px-3 py-1.5 rounded-lg bg-slate-950 text-[10px] font-black text-amber-400 uppercase tracking-widest border border-amber-500/20">Low Stock</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-slate-800">
                       <th className="w-20">Code</th>
                       <th>Product Name</th>
                       <th className="w-32">Batch No</th>
                       <th className="w-24">Expiry</th>
                       <th className="w-24 text-right">MRP</th>
                       <th className="w-24 text-right">Rate</th>
                       <th className="w-24 text-right">Stock</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={7} className="text-center py-20 text-slate-500 italic">Performing inventory valuation...</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-500">{row.product_master?.p_code}</td>
                         <td>
                            <div className="text-xs text-white font-bold">{row.product_master?.p_name}</div>
                            <div className="text-[9px] text-slate-600 uppercase italic">Pack: {row.product_master?.p_pack}</div>
                         </td>
                         <td className="font-mono text-xs text-amber-400 font-bold">{row.bm_batchno}</td>
                         <td className="font-mono text-xs text-slate-400">{row.bm_expiry}</td>
                         <td className="text-right font-mono text-xs text-white">₹{row.bm_mrp.toFixed(2)}</td>
                         <td className="text-right font-mono text-xs text-slate-400">₹{row.bm_salerate.toFixed(2)}</td>
                         <td className={`text-right font-mono text-sm font-black ${row.bm_qty < 5 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`}>
                            {row.bm_qty}
                         </td>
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
