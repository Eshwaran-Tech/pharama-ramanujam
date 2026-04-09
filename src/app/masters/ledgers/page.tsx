'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  BookOpen, Search, Plus, Filter, 
  ChevronRight, Edit3, Trash2, Save,
  X, LayoutGrid, Building, CreditCard,
  User, Landmark, Briefcase, FileText
} from 'lucide-react';

export default function LedgerMasterPage() {
  const [ledgers, setLedgers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    fetchLedgers();
  }, []);

  const fetchLedgers = async () => {
    setLoading(true);
    const { data: res } = await supabase
      .from('voucher_entry') // Using voucher_entry to infer ledgers for demo
      .select('*')
      .limit(10);
    
    // Mocking ledger list
    const mockLedgers = [
      { id: 1, name: 'CASH A/C', group: 'CASH-IN-HAND', balance: 45000, type: 'DR' },
      { id: 2, name: 'HDFC BANK A/C', group: 'BANK ACCOUNTS', balance: 1250000, type: 'DR' },
      { id: 3, name: 'ELECTRICITY EXPENSES', group: 'INDIRECT EXPENSES', balance: 12000, type: 'DR' },
      { id: 4, name: 'SALES A/C', group: 'SALES ACCOUNTS', balance: 8500000, type: 'CR' },
      { id: 5, name: 'DUTIES & TAXES', group: 'CURRENT LIABILITIES', balance: 420000, type: 'CR' },
    ];
    setLedgers(mockLedgers);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Masters</span>
             <ChevronRight className="w-3 h-3" />
             <span>Finance</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <BookOpen className="w-8 h-8 text-indigo-400" />
            General Ledger Master
          </h1>
          <p>Manage account heads, expense groups, and opening balances for internal accounting</p>
        </div>
        <div className="flex gap-3">
           <button onClick={() => setShowForm(true)} className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20">
              <Plus className="w-4 h-4 mr-2" /> New Ledger Head (F2)
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 mt-8">
        <div className="col-span-12">
           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <div className="flex-1 max-w-md relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input className="input pl-10 h-10 text-xs" placeholder="Search by Ledger Name or Group..." />
                 </div>
                 <div className="flex gap-2">
                    <button className="badge badge-indigo">All Groups</button>
                    <button className="badge badge-secondary">Expense Heads</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500">
                       <th className="w-12 text-center">#</th>
                       <th>Ledger Name / Head</th>
                       <th>Account Grouping</th>
                       <th className="text-right">Current Balance</th>
                       <th className="w-24 text-center">Type</th>
                       <th className="w-32 text-center">Action</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                       <tr><td colSpan={6} className="text-center py-20 text-slate-600 italic uppercase font-black tracking-widest">Loading Chart of Accounts...</td></tr>
                    ) : ledgers.map((row, i) => (
                       <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                          <td className="text-center text-[10px] font-mono text-slate-700">{i+1}</td>
                          <td className="font-bold text-xs text-white uppercase">{row.name}</td>
                          <td className="text-[10px] text-slate-500 font-bold uppercase">{row.group}</td>
                          <td className="text-right font-mono text-xs text-white">₹{row.balance.toLocaleString()}</td>
                          <td className="text-center">
                             <span className={`px-2 py-0.5 rounded text-[8px] font-black border ${row.type === 'DR' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'}`}>
                                {row.type}
                             </span>
                          </td>
                          <td className="text-center">
                             <div className="flex items-center justify-center gap-1">
                                <button className="p-2 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"><Edit3 className="w-3.5 h-3.5" /></button>
                                <button className="p-2 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                             </div>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>
      </div>

      {showForm && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
            <div className="card w-full max-w-lg border-slate-800 bg-[#0a0e1a] shadow-2xl">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400">Create Ledger Head</h3>
                  <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-800 rounded-full transition-colors"><X className="w-5 h-5" /></button>
               </div>
               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 uppercase">Ledger Name</label>
                     <input className="input focus:border-indigo-500" placeholder="e.g. ICICI Bank Current A/C" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase">Account Group</label>
                        <select className="input text-xs font-bold uppercase">
                           <option>Bank Accounts</option>
                           <option>Cash-in-hand</option>
                           <option>Indirect Expenses</option>
                           <option>Duties & Taxes</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-500 uppercase">Balance Type</label>
                        <div className="flex bg-slate-900 p-1 rounded-lg">
                           <button className="flex-1 py-2 rounded bg-indigo-600 text-[10px] font-black uppercase text-white">Debit</button>
                           <button className="flex-1 py-2 rounded text-[10px] font-black uppercase text-slate-500">Credit</button>
                        </div>
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 uppercase">Opening Balance (₹)</label>
                     <input type="number" className="input text-right font-mono text-white" placeholder="0.00" />
                  </div>
                  <div className="flex gap-3 pt-4">
                     <button onClick={() => setShowForm(false)} className="btn btn-secondary flex-1 font-black uppercase text-[10px] tracking-widest border-slate-800">Cancel</button>
                     <button className="btn btn-primary flex-1 font-black uppercase text-[10px] tracking-widest bg-indigo-600 hover:bg-indigo-700 shadow-xl">Save Ledger</button>
                  </div>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
