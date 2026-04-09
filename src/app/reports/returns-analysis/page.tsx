'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  RotateCcw, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, Package,
  TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCcw,
  MapPin, Clock, Tag, LayoutGrid, FileText, AlertTriangle
} from 'lucide-react';

export default function ReturnsAnalysisReport() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  const handleFetch = async () => {
    setLoading(true);
    // Mocking product-wise return data
    const mockData = [
      { prod: 'DOLO 650', batch: 'BT992', qty: 100, val: 4500, reason: 'EXPIRY', date: '2026-03-20' },
      { prod: 'CALPOL 500', batch: 'CP881', qty: 20, val: 1200, reason: 'DAMAGE', date: '2026-03-22' },
      { prod: 'AZITHRAL 500', batch: 'AZ001', qty: 5, val: 850, reason: 'NOT ORDERED', date: '2026-03-25' },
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
             <span>Reverse Logistics</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <RotateCcw className="w-8 h-8 text-rose-500" />
            Product-wise Returns Analysis
          </h1>
          <p>Analytical register of Sales Returns grouped by product, batch, and return reason (Credit Note Audit)</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-rose-600 hover:bg-rose-700 shadow-rose-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Analysis
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Return Period</h3>
                 <div className="space-y-2">
                    <input type="date" className="input" defaultValue="2026-03-01" />
                    <input type="date" className="input" defaultValue="2026-03-31" />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Select Manufacturer</h3>
                 <select className="input text-xs">
                    <option>All Manufacturers</option>
                    <option>GlaxoSmithKline</option>
                    <option>Sun Pharma</option>
                 </select>
              </div>
              <button 
                onClick={handleFetch}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-rose-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Refresh Analysis
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              {[
                 { label: 'Total Returns', val: '₹14,250', icon: AlertTriangle, color: 'text-rose-500' },
                 { label: 'Expiry Returns', val: '75%', icon: Calendar, color: 'text-amber-500' },
                 { label: 'Damage / Misc', val: '25%', icon: Package, color: 'text-slate-400' },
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
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Product-wise Credit Note Log</h3>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400">
                       <th className="w-24">Date</th>
                       <th>Product Name</th>
                       <th className="w-32 text-center">Batch No</th>
                       <th className="w-24 text-right">Qty</th>
                       <th className="w-32 text-right">Return Val</th>
                       <th className="text-center px-6">Reason</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Computing reverse-logistics metrics...</td></tr>
                    ) : data.length === 0 ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Select filters to view return analysis.</td></tr>
                    ) : data.map((row, i) => (
                       <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          <td className="font-mono text-[10px] text-slate-400">{row.date}</td>
                          <td className="text-xs text-white font-bold">{row.prod}</td>
                          <td className="text-center font-mono text-xs text-amber-500 font-bold">{row.batch}</td>
                          <td className="text-right font-mono text-xs text-slate-400">{row.qty}</td>
                          <td className="text-right font-mono text-xs font-black text-white">₹{row.val.toLocaleString()}</td>
                          <td className="text-center px-6">
                             <span className={`px-2 py-0.5 rounded text-[8px] font-black border ${row.reason === 'EXPIRY' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                                {row.reason}
                             </span>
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
