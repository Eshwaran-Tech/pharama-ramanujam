'use client';

import { useState } from 'react';
import { 
  CreditCard, Banknote, ShieldCheck, History, 
  ChevronRight, ArrowRight, Lock, Unlock, 
  Calculator, CheckCircle2, AlertCircle, RefreshCcw,
  User, Landmark, Receipt
} from 'lucide-react';

export default function CashierPage() {
  const [sessionActive, setSessionActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentCash, setCurrentCash] = useState(4500.00);

  const handleToggleSession = () => {
    setLoading(true);
    setTimeout(() => {
      setSessionActive(!sessionActive);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Enterprise</span>
             <ChevronRight className="w-3 h-3" />
             <span>Cashier Module</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <CreditCard className="w-8 h-8 text-emerald-400" />
            Session Management
          </h1>
          <p>Real-time cash drawer tracking, day-end reconciliation, and shift handovers</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={handleToggleSession}
             className={`btn ${sessionActive ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white shadow-xl transition-all h-12 px-8 font-black uppercase tracking-widest`}
             disabled={loading}
           >
              {loading ? <RefreshCcw className="w-4 h-4 animate-spin mr-2" /> : sessionActive ? <Lock className="w-4 h-4 mr-2" /> : <Unlock className="w-4 h-4 mr-2" />}
              {sessionActive ? 'Close Session & Reconcile' : 'Start New Session'}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
           {sessionActive ? (
              <div className="grid grid-cols-3 gap-6 animate-scale-in">
                 <div className="card bg-emerald-500/5 border-emerald-500/20">
                    <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-2">Opening Balance</div>
                    <div className="text-xl font-bold text-white font-mono">₹2,000.00</div>
                 </div>
                 <div className="card bg-slate-900 border-slate-800">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Collections</div>
                    <div className="text-xl font-bold text-white font-mono">₹{currentCash.toLocaleString()}</div>
                 </div>
                 <div className="card bg-indigo-500/5 border-indigo-500/20">
                    <div className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-2">Expected Drawer</div>
                    <div className="text-xl font-bold text-white font-mono">₹{(2000 + currentCash).toLocaleString()}</div>
                 </div>
              </div>
           ) : (
              <div className="card border-dashed border-slate-800 bg-transparent flex flex-col items-center justify-center py-20 text-center">
                 <Lock className="w-12 h-12 text-slate-700 mb-4" />
                 <h3 className="text-lg font-black text-slate-500 uppercase tracking-widest">Session Is Closed</h3>
                 <p className="text-xs text-slate-600 max-w-xs mt-2">Start a new session to begin billing and track cash movements for this shift.</p>
              </div>
           )}

           <div className="card p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Denomination Breakdown</h3>
                 <Calculator className="w-4 h-4 text-slate-500" />
              </div>
              <div className="divide-y divide-slate-800">
                 {[
                    { note: 2000, qty: 1 },
                    { note: 500, qty: 8 },
                    { note: 200, qty: 5 },
                    { note: 100, qty: 10 },
                    { note: 50, qty: 0 },
                    { note: 20, qty: 0 },
                    { note: 10, qty: 0 },
                 ].map(denom => (
                    <div key={denom.note} className="p-4 flex items-center justify-between hover:bg-slate-900/50 transition-colors">
                       <div className="flex items-center gap-4">
                          <div className={`w-12 h-8 rounded border flex items-center justify-center text-[10px] font-black tracking-tight ${denom.note >= 500 ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'}`}>
                             ₹{denom.note}
                          </div>
                          <div className="text-xs text-slate-500">x</div>
                          <input type="number" defaultValue={denom.qty} className="w-16 bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-white outline-none focus:border-emerald-500/50" />
                       </div>
                       <div className="text-xs font-bold text-white font-mono">₹{(denom.note * denom.qty).toLocaleString()}</div>
                    </div>
                 ))}
              </div>
              <div className="p-4 bg-slate-900/80 border-t border-slate-800 flex justify-between items-center">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Total physical count</span>
                 <span className="text-sm font-black text-emerald-400 font-mono">₹7,000.00</span>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="card p-5 border-slate-800 bg-[#0a0e1a]">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                 <History className="w-4 h-4" /> Shift History
              </h3>
              <div className="space-y-4">
                 {[
                    { date: '2026-03-25', user: 'madhan', status: 'MATCHED', amt: '12,500' },
                    { date: '2026-03-24', user: 'admin', status: 'VARIANCE', amt: '15,200' },
                 ].map((shift, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                       <div className="flex justify-between items-start mb-2">
                          <div className="text-[10px] font-bold text-white">{shift.date}</div>
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border ${shift.status === 'MATCHED' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'}`}>
                             {shift.status}
                          </span>
                       </div>
                       <div className="flex justify-between items-center mt-1">
                          <div className="flex items-center gap-2">
                             <User className="w-3 h-3 text-slate-500" />
                             <span className="text-[10px] text-slate-400">{shift.user}</span>
                          </div>
                          <div className="text-[10px] font-black text-white">₹{shift.amt}</div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="card p-5 border-blue-500/20 bg-blue-500/5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-4 flex items-center gap-2">
                 <AlertCircle className="w-4 h-4" /> Reconciliation Alert
              </h3>
              <p className="text-[10px] text-blue-100/70 leading-relaxed italic">
                 * Physical cash must match digital collection exactly before session closure. All variances are logged to the HQ Audit dashboard.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
