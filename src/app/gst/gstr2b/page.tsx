'use client';

import { useState } from 'react';
import { 
  ArrowLeftRight, Search, FileText, CheckCircle2, 
  ChevronRight, RefreshCcw, Download, Printer,
  AlertTriangle, ShieldCheck, Database, LayoutPanelLeft,
  Filter, Landmark, Globe
} from 'lucide-react';

export default function GSTR2BReconciliation() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);

  const handleSimulateRecon = () => {
    setLoading(true);
    setTimeout(() => {
      setData([
        { supplier: 'GLAXOSMITHKLINE INDIA', gst: '27AAAAA0000A1Z5', portal: 145000, system: 145000, diff: 0, status: 'MATCHED' },
        { supplier: 'SUN PHARMACEUTICALS', gst: '27BBBBB1111B1Z2', portal: 85200, system: 82100, diff: 3100, status: 'MISMATCH' },
        { supplier: 'ALKEM LABORATORIES', gst: '27CCCCC2222C1Z9', portal: 0, system: 12400, diff: 12400, status: 'MISSING_IN_PORTAL' },
      ]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>GST & Taxation</span>
             <ChevronRight className="w-3 h-3" />
             <span>Reconciliation</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <ShieldCheck className="w-8 h-8 text-indigo-400" />
            GSTR-2B Comparison Engine
          </h1>
          <p>Automated matching of Purchase Register entries against GST Portal data (ITC Reconciliation)</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs font-black uppercase tracking-widest">
              <Globe className="w-4 h-4 mr-2" /> Download Portal JSON
           </button>
           <button 
             onClick={handleSimulateRecon}
             className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20"
           >
              <RefreshCcw className="w-4 h-4 mr-2" /> Start Comparison
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12">
           <div className="grid grid-cols-4 gap-6">
              {[
                 { label: 'Total ITC (System)', val: '₹4.25 L', color: 'text-white' },
                 { label: 'Total ITC (Portal)', val: '₹4.10 L', color: 'text-indigo-400' },
                 { label: 'Difference (Unmatched)', val: '₹15,000', color: 'text-rose-500' },
                 { label: 'Matched Records', val: '80%', color: 'text-emerald-400' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/50 bg-[#1a1f2e]/50">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">{card.label}</div>
                    <div className={`text-xl font-black font-mono ${card.color}`}>{card.val}</div>
                 </div>
              ))}
           </div>
        </div>

        <div className="col-span-12">
           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Reconciliation Audit Trail</h3>
                 <div className="flex gap-3">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                       <span className="text-[10px] font-black text-slate-500 uppercase">Matched</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                       <span className="text-[10px] font-black text-slate-500 uppercase">Mismatch</span>
                    </div>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-800">
                       <th className="p-4">Supplier / Particulars</th>
                       <th className="p-4">GSTIN</th>
                       <th className="text-right p-4 text-indigo-400">Portal Val (₹)</th>
                       <th className="text-right p-4">System Val (₹)</th>
                       <th className="text-right p-4 text-rose-500">Difference</th>
                       <th className="text-center p-4">Status</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                       <tr><td colSpan={6} className="text-center py-40 text-slate-500 italic uppercase font-black tracking-widest animate-pulse">Running GSTR-2B Vector Reconciliation...</td></tr>
                    ) : data.length === 0 ? (
                       <tr><td colSpan={6} className="text-center py-40 text-slate-700 italic">No data loaded. Download portal JSON and run assessment.</td></tr>
                    ) : data.map((row, i) => (
                       <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/30 transition-colors">
                          <td className="p-4 font-bold text-xs text-white uppercase">{row.supplier}</td>
                          <td className="p-4 font-mono text-[10px] text-slate-500">{row.gst}</td>
                          <td className="p-4 text-right font-mono text-xs text-indigo-400">₹{row.portal.toLocaleString()}</td>
                          <td className="p-4 text-right font-mono text-xs text-white">₹{row.system.toLocaleString()}</td>
                          <td className="p-4 text-right font-mono text-xs text-rose-500">₹{row.diff.toLocaleString()}</td>
                          <td className="p-4 text-center">
                             <span className={`px-2 py-0.5 rounded text-[8px] font-black border uppercase ${row.status === 'MATCHED' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'}`}>
                                {row.status.replace(/_/g, ' ')}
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
