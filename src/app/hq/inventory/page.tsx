'use client';

import { useState } from 'react';
import { 
  Search, Package, Warehouse, MapPin, 
  ChevronRight, Filter, Download, Printer,
  RefreshCcw, ArrowRight, AlertTriangle, ShieldCheck,
  Building2, Database, Info
} from 'lucide-react';

export default function GlobalInventoryPage() {
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>HQ Operations</span>
             <ChevronRight className="w-3 h-3" />
             <span>Global Inventory</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Database className="w-8 h-8 text-amber-500" />
            Cross-Branch Stock Search
          </h1>
          <p>Real-time inventory lookup across all connected branches and warehouse silos</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs font-bold uppercase tracking-widest">
              Export Global Stock
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12">
           <div className="card p-6 border-indigo-500/20 bg-indigo-500/5">
              <div className="flex gap-4">
                 <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      className="input pl-14 h-14 text-lg font-black bg-slate-950 border-slate-800 focus:border-indigo-500/50 uppercase placeholder:text-slate-700" 
                      placeholder="ENTER PRODUCT NAME, CODE, OR BATCH..." 
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                 </div>
                 <button className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-xl px-12 h-14 font-black uppercase tracking-widest">
                    Global Lookup
                 </button>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9">
           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Availability Matrix</h3>
                 <div className="flex gap-2 text-[10px] font-black text-slate-500 uppercase">
                    Showing results for: <span className="text-indigo-400">"{query || 'Select Product'}"</span>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500">
                       <th className="w-48">Branch</th>
                       <th className="w-32">Batch No</th>
                       <th className="w-24">Expiry</th>
                       <th className="w-24 text-right">MRP</th>
                       <th className="w-24 text-right text-emerald-500 font-black">Stock Qty</th>
                       <th className="w-32 text-center">Location</th>
                       <th className="w-32 text-center">Action</th>
                    </tr>
                 </thead>
                 <tbody>
                    {query ? [
                       { branch: 'Pharma Main', batch: 'B1204', exp: '12/26', mrp: '450.00', qty: 142, loc: 'Shelf A-4' },
                       { branch: 'Pharma West', batch: 'B1204', exp: '12/26', mrp: '450.00', qty: 12, loc: 'Rack 12' },
                       { branch: 'Pharma North', batch: 'B2285', exp: '04/27', mrp: '462.00', qty: 85, loc: 'Primary' },
                       { branch: 'Warehouse 1', batch: 'B1204', exp: '12/26', mrp: '450.00', qty: 450, loc: 'Tray 88' },
                    ].map((row, i) => (
                       <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          <td className="font-bold text-xs text-white uppercase">{row.branch}</td>
                          <td className="font-mono text-xs text-amber-500 font-bold">{row.batch}</td>
                          <td className="font-mono text-xs text-slate-500">{row.exp}</td>
                          <td className="text-right font-mono text-xs text-white">₹{row.mrp}</td>
                          <td className={`text-right font-mono text-sm font-black ${row.qty < 20 ? 'text-amber-500' : 'text-emerald-500'}`}>{row.qty}</td>
                          <td className="text-center">
                             <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-black uppercase text-slate-400">{row.loc}</span>
                          </td>
                          <td className="text-center">
                             <button className="px-3 py-1 rounded bg-indigo-500/10 border border-indigo-500/30 text-[10px] font-black uppercase text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all">Request Transfer</button>
                          </td>
                       </tr>
                    )) : (
                       <tr><td colSpan={7} className="text-center py-40 text-slate-700 italic font-medium">Type a product name to see stock across the network...</td></tr>
                    )}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
           <div className="card bg-slate-900/50 border-slate-800">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                 <Info className="w-4 h-4" /> Stock Health Summary
              </h3>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-[10px] font-black text-slate-500 mb-2 uppercase">
                       <span>Group Fill Rate</span>
                       <span>92%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                       <div className="bg-emerald-500 h-full w-[92%]" />
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[10px] font-black text-slate-500 mb-2 uppercase">
                       <span>Total Value (Grp)</span>
                    </div>
                    <div className="text-xl font-black text-white font-mono">₹4.2 Cr</div>
                    <p className="text-[9px] text-slate-500 italic mt-1">* Includes 4 active branches</p>
                 </div>
              </div>
           </div>

           <div className="card bg-[#0a0e1a] border-slate-800 flex flex-col items-center justify-center p-8 text-center border-dashed">
              <Warehouse className="w-12 h-12 text-slate-800 mb-4" />
              <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Inventory Silos</h4>
              <p className="text-[10px] text-slate-700 mt-2">Manage centralized procurement and distribution logic here.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
