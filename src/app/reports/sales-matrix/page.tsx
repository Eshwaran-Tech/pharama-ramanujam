'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  BarChart3, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, Package,
  TrendingUp, ArrowUpRight, ArrowDownRight, RefreshCcw,
  MapPin, Clock, Tag, LayoutGrid, FileText
} from 'lucide-react';

export default function SalesMatrixReport() {
  const [view, setView] = useState<'Invoice' | 'Product' | 'Batch'>('Invoice');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  const handleFetch = async () => {
    setLoading(true);
    // Mocking multi-dimensional data
    const mockData = [
      { cust: 'RETAIL PHARMA A', place: 'MADURAI', inv: 'VS/204', prod: 'DOLO 650', batch: 'BT992', qty: 10, amt: 4500, date: '2026-03-26' },
      { cust: 'WELLNESS MEDICALS', place: 'THENI', inv: 'VS/205', prod: 'CALPOL 500', batch: 'CP881', qty: 50, amt: 12500, date: '2026-03-26' },
      { cust: 'CITY DRUGS', place: 'MADURAI', inv: 'VS/206', prod: 'DOLO 650', batch: 'BT995', qty: 5, amt: 2250, date: '2026-03-25' },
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
             <span>Sales Analysis</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <LayoutGrid className="w-8 h-8 text-indigo-400" />
            Advanced Sales Matrix
          </h1>
          <p>Multi-dimensional sales grouping by Customer, Product, Batch, and Geographic Place</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs">
              <Download className="w-4 h-4 mr-2" /> Export XLS
           </button>
           <button className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Matrix
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Matrix Projection</h3>
                 <div className="flex flex-col gap-2">
                    {[
                       { id: 'Invoice', label: 'Customer / Invoice' },
                       { id: 'Product', label: 'Customer / Product' },
                       { id: 'Batch', label: 'Product / Batch' },
                    ].map(opt => (
                       <button 
                         key={opt.id}
                         onClick={() => setView(opt.id as any)}
                         className={`px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all text-left flex justify-between items-center ${view === opt.id ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                       >
                          {opt.label}
                          {view === opt.id && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />}
                       </button>
                    ))}
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Geographic Filter</h3>
                 <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input className="input pl-10 text-xs" placeholder="Search City/Place..." />
                 </div>
              </div>
              <button 
                onClick={handleFetch}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Update Matrix
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Sales Distribution Ledger</h3>
                 <span className="text-[10px] font-black text-slate-500 uppercase">View: {view}-wise Analysis</span>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-slate-800">
                       {view === 'Invoice' && <>
                          <th>Customer Name</th>
                          <th>City</th>
                          <th>Invoice Ref</th>
                          <th className="text-right">Qty</th>
                          <th className="text-right px-6">Net Amt</th>
                       </>}
                       {view === 'Product' && <>
                          <th>Customer Name</th>
                          <th>Product Focus</th>
                          <th className="text-center">Total Invoices</th>
                          <th className="text-right">Total Qty</th>
                          <th className="text-right px-6">Total Val</th>
                       </>}
                       {view === 'Batch' && <>
                          <th>Product Name</th>
                          <th>Batch No</th>
                          <th>Customer Distributed</th>
                          <th className="text-right">Sold Qty</th>
                          <th className="text-right px-6">Net Value</th>
                       </>}
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={5} className="text-center py-20 text-slate-500 italic">Projecting multi-dimensional data buffers...</td></tr>
                    ) : data.length === 0 ? (
                      <tr><td colSpan={5} className="text-center py-20 text-slate-500 italic">Click "Update Matrix" to load sales data.</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         {view === 'Invoice' && <>
                            <td className="text-xs text-white font-bold">{row.cust}</td>
                            <td className="text-[10px] text-slate-500 uppercase font-medium">{row.place}</td>
                            <td className="font-mono text-xs text-indigo-400">{row.inv}</td>
                            <td className="text-right font-mono text-xs text-slate-400">{row.qty}</td>
                            <td className="text-right font-mono text-xs font-black text-white px-6">₹{row.amt.toLocaleString()}</td>
                         </>}
                         {view === 'Product' && <>
                            <td className="text-xs text-white font-bold">{row.cust}</td>
                            <td>
                               <div className="text-[10px] font-black text-indigo-400">{row.prod}</div>
                               <div className="text-[9px] text-slate-600">Last Batch: {row.batch}</div>
                            </td>
                            <td className="text-center text-[10px] font-black text-slate-500">1</td>
                            <td className="text-right font-mono text-xs text-slate-400">{row.qty}</td>
                            <td className="text-right font-mono text-xs font-black text-white px-6">₹{row.amt.toLocaleString()}</td>
                         </>}
                         {view === 'Batch' && <>
                            <td className="text-xs text-white font-bold">{row.prod}</td>
                            <td className="font-mono text-xs text-amber-500 font-bold">{row.batch}</td>
                            <td>
                               <div className="text-[10px] font-bold text-slate-400">{row.cust}</div>
                               <div className="text-[8px] text-slate-600 uppercase italic">{row.place}</div>
                            </td>
                            <td className="text-right font-mono text-xs text-slate-400">{row.qty}</td>
                            <td className="text-right font-mono text-xs font-black text-white px-6">₹{row.amt.toLocaleString()}</td>
                         </>}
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
