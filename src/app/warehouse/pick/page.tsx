'use client';

import { useState } from 'react';
import { 
  Package, Search, CheckCircle2, Circle, 
  Trash2, ArrowRight, Warehouse, Box,
  ClipboardCheck, Scan, RefreshCcw, LayoutPanelLeft,
  ChevronRight, AlertTriangle, User, History
} from 'lucide-react';

export default function WarehousePickingPage() {
  const [step, setStep] = useState<'assign' | 'pick' | 'pack'>('assign');
  const [trayId, setTrayId] = useState('');
  
  const [items, setItems] = useState([
    { id: 1, name: 'DOLO 650 MG', batch: 'BT992', loc: 'Shelf A-4', qty: 10, picked: 0 },
    { id: 2, name: 'CALPOL 500 MG', batch: 'CP881', loc: 'Rack 12', qty: 50, picked: 0 },
    { id: 3, name: 'AZITHRAL 500 MG', batch: 'AZ001', loc: 'Primary', qty: 5, picked: 0 },
  ]);

  const handlePick = (id: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, picked: item.qty } : item
    ));
  };

  return (
    <div className="animate-fade-in p-6 max-w-lg mx-auto pb-24">
      <div className="page-header mb-8">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Warehouse</span>
             <ChevronRight className="w-3 h-3" />
             <span>Digital Pick</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Scan className="w-8 h-8 text-indigo-400" />
            Stock Pick Workflow
          </h1>
          <p className="text-sm">Mobile-first pick-check-pack pipeline for warehouse staff</p>
        </div>
      </div>

      {/* Workflow Tabs */}
      <div className="flex bg-slate-900/50 p-1 rounded-2xl border border-slate-800 mb-8">
         {[
            { id: 'assign', label: 'Assign Tray' },
            { id: 'pick', label: 'Pick Items' },
            { id: 'pack', label: 'Pack Order' },
         ].map(s => (
            <button 
              key={s.id}
              onClick={() => setStep(s.id as any)}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${step === s.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:text-white'}`}
            >
               {s.label}
            </button>
         ))}
      </div>

      {step === 'assign' && (
         <div className="space-y-6">
            <div className="card p-8 border-indigo-500/20 bg-indigo-500/5 text-center">
               <Box className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
               <h3 className="text-sm font-black text-white uppercase mb-2">Assign Physical Tray</h3>
               <p className="text-xs text-slate-500 mb-6">Scan parent tray/basket barcode to start picking process.</p>
               <input 
                 className="input h-14 text-center text-xl font-mono font-black border-2 border-slate-800 bg-slate-950 text-indigo-400 focus:border-indigo-500" 
                 placeholder="SCAN TRAY ID..."
                 value={trayId}
                 onChange={(e) => setTrayId(e.target.value)}
               />
               <button 
                 onClick={() => setStep('pick')}
                 className="btn btn-primary w-full h-14 mt-6 bg-indigo-600 hover:bg-indigo-700 font-black uppercase tracking-widest"
               >
                  Confirm & Start Picking
               </button>
            </div>
            
            <div className="card bg-slate-900/20 border-slate-800">
               <h4 className="text-[10px] font-black text-slate-500 uppercase mb-4">Pending Orders</h4>
               <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                     <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-slate-700/50">
                        <div>
                           <div className="text-[10px] font-black text-white">ORD-990{i}</div>
                           <div className="text-[9px] text-slate-500 uppercase">8 Items • Express</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-600" />
                     </div>
                  ))}
               </div>
            </div>
         </div>
      )}

      {step === 'pick' && (
         <div className="space-y-4">
            <div className="flex justify-between items-end mb-2">
               <div>
                  <h3 className="text-xs font-black text-white uppercase">Tray {trayId || 'T-901'}</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-black">Picking ORD-9901</p>
               </div>
               <div className="text-[10px] font-black text-emerald-500 uppercase">
                  {items.filter(i => i.picked === i.qty).length} / {items.length} COMPLETE
               </div>
            </div>

            <div className="space-y-3">
               {items.map(item => (
                  <div key={item.id} className={`card p-4 border transition-all ${item.picked === item.qty ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' : 'bg-slate-900 border-slate-800'}`}>
                     <div className="flex justify-between items-start mb-2">
                        <div>
                           <h4 className="text-xs font-black text-white uppercase">{item.name}</h4>
                           <div className="flex items-center gap-2 mt-1">
                              <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[8px] font-black text-amber-500 border border-amber-500/20">{item.loc}</span>
                              <span className="text-[10px] font-mono text-slate-500">{item.batch}</span>
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="text-lg font-black text-white font-mono">{item.qty}</div>
                           <div className="text-[8px] text-slate-600 font-bold uppercase">UNITS</div>
                        </div>
                     </div>
                     
                     <div className="flex gap-2 mt-4">
                        <button 
                          onClick={() => handlePick(item.id)}
                          disabled={item.picked === item.qty}
                          className={`flex-1 h-10 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${item.picked === item.qty ? 'bg-emerald-500/10 text-emerald-500' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
                        >
                           {item.picked === item.qty ? 'PICKED' : 'CONFIRM PICK'}
                        </button>
                        <button className="w-10 h-10 rounded-lg border border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-400">
                           <AlertTriangle className="w-4 h-4" />
                        </button>
                     </div>
                  </div>
               ))}
            </div>
            
            <button 
              onClick={() => setStep('pack')}
              disabled={items.some(i => i.picked < i.qty)}
              className="mt-6 w-full h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-600 font-black uppercase tracking-widest shadow-xl transition-all"
            >
               Finish Picking
            </button>
         </div>
      )}

      {step === 'pack' && (
         <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto border-2 border-emerald-500/20 shadow-2xl shadow-emerald-500/10">
               <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>
            <div>
               <h2 className="text-xl font-black text-white uppercase tracking-tight">Ready for Packing</h2>
               <p className="text-xs text-slate-500 mt-2">All {items.length} items verified in Tray {trayId || 'T-901'}.</p>
            </div>

            <div className="card text-left bg-slate-900 border-slate-800">
               <h4 className="text-[10px] font-black text-slate-500 uppercase mb-4">Target Box</h4>
               <select className="input h-12 text-xs font-bold uppercase">
                  <option>Standard Corrugated (Size L)</option>
                  <option>Retail Carry Bag</option>
                  <option>Bulk Container</option>
               </select>
               <button className="btn btn-primary w-full h-14 mt-6 bg-emerald-600 hover:bg-emerald-700 font-black uppercase tracking-widest">
                  Generate Label & Pack
               </button>
            </div>
         </div>
      )}
    </div>
  );
}
