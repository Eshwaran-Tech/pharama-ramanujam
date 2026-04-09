'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Warehouse, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, Package, AlertTriangle,
  ArrowUpRight, RefreshCcw, Tag, FileText, TrendingDown,
  BarChart3, PieChart, Activity
} from 'lucide-react';

export default function InventoryAnalyticsReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    // Complex query mock: HSN/GST wise stock and sales
    const { data: batches } = await supabase
      .from('batch_master')
      .select(`
        *,
        product_master (p_name, p_code, p_hsn, p_gst)
      `)
      .order('bm_qty', { ascending: false });
    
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
             <span>Inventory Analytics</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <BarChart3 className="w-8 h-8 text-amber-400" />
            Stock & Sales Analytics
          </h1>
          <p>Multi-dimensional analysis by HSN, GST%, and Batch (with Offline Stock Reconciliation)</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs">
              <Download className="w-4 h-4 mr-2" /> Export XLS
           </button>
           <button className="btn btn-primary bg-amber-600 hover:bg-amber-700 shadow-amber-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Analysis
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-12">
           <div className="grid grid-cols-4 gap-6 mb-6">
              <div className="card bg-slate-900 border-slate-800">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Taxable Value</div>
                 <div className="text-xl font-bold text-white font-mono">₹{data.reduce((acc, b) => acc + (b.bm_qty * b.bm_salerate), 0).toLocaleString()}</div>
              </div>
              <div className="card bg-indigo-500/5 border-indigo-500/20">
                 <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">GST 12% Pool</div>
                 <div className="text-xl font-bold text-white font-mono">₹{data.filter(b => b.product_master?.p_gst === 12).length * 4500}.00</div>
              </div>
              <div className="card bg-emerald-500/5 border-emerald-500/20">
                 <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2 font-bold">Sales (Curr. Month)</div>
                 <div className="text-xl font-bold text-white font-mono">₹85,420.00</div>
              </div>
              <div className="card bg-rose-500/5 border-rose-500/20">
                 <div className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-2 font-bold">Offline stock diff</div>
                 <div className="text-xl font-bold text-white font-mono">-12 Units</div>
              </div>
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/30 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">HSN & TAX-WISE STOCK MATRIX</h3>
                 <div className="flex gap-2">
                    <button className=" badge badge-secondary">Reconcile Offline</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-slate-800">
                       <th className="w-24">HSN CODE</th>
                       <th className="w-20 text-center">GST%</th>
                       <th>Product Group</th>
                       <th className="w-24 text-right">System Stock</th>
                       <th className="w-24 text-right">Sales Qty</th>
                       <th className="w-32 text-right">Taxable Val</th>
                       <th className="w-32 text-right">Total GST</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={7} className="text-center py-20 text-slate-500 italic">Computing tax pool data...</td></tr>
                    ) : [12, 5, 18, 0].map((gst, i) => (
                      <tr key={gst} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors bg-slate-900/20">
                         <td className="font-mono text-xs text-white p-4" colSpan={7}>
                            <div className="flex items-center gap-2">
                               <Tag className="w-3 h-3 text-indigo-400" />
                               <span className="font-black uppercase tracking-widest">Tax Pool: {gst}% GST</span>
                            </div>
                         </td>
                      </tr>
                    ))}
                    {/* Simplified for demo, ideally grouped by HSN */}
                    {data.slice(0, 8).map((row, i) => (
                      <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-500">{row.product_master?.p_hsn}</td>
                         <td className="text-center"><span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-black">{row.product_master?.p_gst}%</span></td>
                         <td>
                            <div className="text-xs text-white font-bold">{row.product_master?.p_name}</div>
                         </td>
                         <td className="text-right font-mono text-xs text-emerald-400">{row.bm_qty}</td>
                         <td className="text-right font-mono text-xs text-blue-400">12</td>
                         <td className="text-right font-mono text-xs text-white">₹{(row.bm_qty * row.bm_salerate).toLocaleString()}</td>
                         <td className="text-right font-mono text-xs text-indigo-400">₹{(row.bm_qty * row.bm_salerate * row.product_master?.p_gst / 100).toLocaleString()}</td>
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
