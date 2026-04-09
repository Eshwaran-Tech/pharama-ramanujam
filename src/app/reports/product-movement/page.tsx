'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Activity, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, Package, ArrowLeftRight,
  TrendingDown, TrendingUp, RefreshCcw, Tag, 
  FileText, ArrowDown, ArrowUp, History
} from 'lucide-react';

export default function ProductMovementReport() {
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const [productCode, setProductCode] = useState('');
  const supabase = createClient();

  const handleFetchHistory = async () => {
    setLoading(true);
    // Fetch multi-source movement: Purchase (In), Sales (Out), Returns, Transfers
    // Mocking for legacy functional parity
    const mockHistory = [
      { date: '2026-03-26', type: 'SALE', ref: 'VS/BS/204', in: 0, out: 2, bal: 48, note: 'Retail Bill' },
      { date: '2026-03-20', type: 'PURC', ref: 'INV-4521', in: 50, out: 0, bal: 50, note: 'Primary Purchase' },
      { date: '2025-12-15', type: 'OPNG', ref: 'FIN-25', in: 10, out: 0, bal: 10, note: 'Last FY Carried Forward' },
    ];
    setHistory(mockHistory);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>Movement Tracking</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Activity className="w-8 h-8 text-rose-500" />
            Product Movement Ledger
          </h1>
          <p>Complete Inward/Outward transaction history for an item (including last FY data)</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-rose-600 hover:bg-rose-700 shadow-rose-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Card
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-4">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Pick Product</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input 
                      className="input pl-10 h-11 text-sm font-bold" 
                      placeholder="Type Product Code or Name..." 
                      value={productCode}
                      onChange={(e) => setProductCode(e.target.value)}
                    />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Search Period (includes FY History)</h3>
                 <select className="input">
                    <option>Current Financial Year (25-26)</option>
                    <option>Last Financial Year (24-25)</option>
                    <option>Full History (Since 2023)</option>
                 </select>
              </div>
              <button 
                onClick={handleFetchHistory}
                className="w-full py-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-rose-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <History className="w-4 h-4" /> Load Transaction Ledger
              </button>
           </div>

           {history.length > 0 && (
              <div className="card mt-6 bg-rose-500/5 border-rose-500/20 animate-scale-in">
                 <div className="flex items-baseline justify-between mb-4">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-rose-400">Summary Statistics</h3>
                    <TrendingUp className="w-3 h-3 text-rose-400" />
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between">
                       <span className="text-[10px] text-slate-500 font-bold uppercase">Total Inward</span>
                       <span className="text-xs font-black text-white">60 Units</span>
                    </div>
                    <div className="flex justify-between">
                       <span className="text-[10px] text-slate-500 font-bold uppercase">Total Outward</span>
                       <span className="text-xs font-black text-white">12 Units</span>
                    </div>
                    <div className="divider" />
                    <div className="flex justify-between">
                       <span className="text-[10px] text-slate-500 font-bold uppercase">Current Stock</span>
                       <span className="text-xs font-black text-emerald-400">48 Units</span>
                    </div>
                 </div>
              </div>
           )}
        </div>

        <div className="col-span-12 lg:col-span-8">
           <div className="card p-0 overflow-hidden min-h-[600px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">TRANSACTION LOG (BINCARD)</h3>
                 {history.length > 0 && <span className="text-[10px] font-black text-slate-500 uppercase">Showing 3 Movements</span>}
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700">
                       <th className="w-24">Date</th>
                       <th className="w-20">Type</th>
                       <th className="w-32">Ref No</th>
                       <th className="w-20 text-center text-emerald-500">In (+)</th>
                       <th className="w-20 text-center text-rose-500">Out (-)</th>
                       <th className="w-20 text-center">Balance</th>
                       <th>Remarks / Particulars</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={7} className="text-center py-20 text-slate-500 italic">Traversing historical buffers...</td></tr>
                    ) : history.length === 0 ? (
                      <tr><td colSpan={7} className="text-center py-20 text-slate-500 italic">Select a product to view movement history.</td></tr>
                    ) : history.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-400">{row.date}</td>
                         <td>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-black border ${row.type === 'PURC' ? 'bg-blue-500/10 border-blue-500/20 text-blue-500' : row.type === 'SALE' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                               {row.type}
                            </span>
                         </td>
                         <td className="font-mono text-xs font-bold text-white">{row.ref}</td>
                         <td className="text-center font-mono text-xs text-emerald-400">{row.in || '-'}</td>
                         <td className="text-center font-mono text-xs text-rose-400">{row.out || '-'}</td>
                         <td className="text-center font-mono text-xs font-black text-white">{row.bal}</td>
                         <td className="text-[10px] text-slate-500 italic">{row.note}</td>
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
