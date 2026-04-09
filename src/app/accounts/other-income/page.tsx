'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Banknote, Plus, Save, Trash2, Search, 
  ChevronRight, Loader2, Calendar, FileText, 
  TrendingUp, ArrowUpRight, Tag, Printer,
  Landmark, CreditCard, Receipt
} from 'lucide-react';

export default function OtherIncomePage() {
  const [loading, setLoading] = useState(false);
  const [incomes, setIncomes] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchIncomes();
  }, []);

  const fetchIncomes = async () => {
    setLoading(true);
    // Fetch from accounting table where type is INCOME
    const { data } = await supabase
      .from('voucher_entry')
      .select('*')
      .eq('ve_type', 'RECEIPT')
      .order('ve_date', { ascending: false })
      .limit(10);
    
    if (data) setIncomes(data);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Accounts</span>
             <ChevronRight className="w-3 h-3" />
             <span>Other Income</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
            Non-Operating Income Entry
          </h1>
          <p>Record scrap sales, interest income, and other miscellaneous revenue streams</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20" disabled={loading}>
              <Plus className="w-4 h-4 mr-2" /> New Income Entry
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-7">
           <div className="card space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="input-label">Income Category</label>
                    <div className="relative mt-2">
                       <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                       <select className="input pl-10">
                          <option>Scrap Sale (Cartons/Strip)</option>
                          <option>Bank Interest</option>
                          <option>Rental Income</option>
                          <option>Commission / Incentives</option>
                          <option>Misc Income</option>
                       </select>
                    </div>
                 </div>
                 <div>
                    <label className="input-label">Date</label>
                    <input type="date" className="input mt-2" defaultValue={new Date().toISOString().split('T')[0]} />
                 </div>
              </div>
              
              <div className="flex gap-4">
                 <div className="flex-1">
                    <label className="input-label">Credit Ledger (Income Account)</label>
                    <input className="input mt-2" placeholder="Search Income Account..." />
                 </div>
                 <div className="w-48">
                    <label className="input-label">Amount (₹)</label>
                    <input type="number" className="input mt-2 font-black text-emerald-400" placeholder="0.00" />
                 </div>
              </div>

              <div>
                 <label className="input-label">Receipt Mode / Destination</label>
                 <div className="grid grid-cols-3 gap-3 mt-2">
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group">
                       <Landmark className="w-5 h-5 text-slate-500 group-hover:text-emerald-500 mb-2" />
                       <span className="text-[10px] font-black uppercase text-slate-400">HDFC Bank</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 transition-all">
                       <Banknote className="w-5 h-5 text-emerald-500 mb-2" />
                       <span className="text-[10px] font-black uppercase text-emerald-500">Cash-in-Hand</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group">
                       <CreditCard className="w-5 h-5 text-slate-500 group-hover:text-emerald-500 mb-2" />
                       <span className="text-[10px] font-black uppercase text-slate-400">Digital / UPI</span>
                    </button>
                 </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800">
                 <button className="btn btn-primary h-12 px-10 bg-emerald-600 hover:bg-emerald-700 shadow-xl font-black uppercase tracking-widest">
                    Post Entry
                 </button>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
           <div className="card p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Recent Income Logs</h3>
                 <button className="text-[10px] font-black text-emerald-500 hover:underline">Selected Row Print</button>
              </div>
              <div className="divide-y divide-slate-800">
                 {incomes.length === 0 ? (
                    <div className="p-10 text-center text-slate-500 text-xs italic">No income entries recorded.</div>
                 ) : incomes.map((inc) => (
                    <div key={inc.ve_id} className="p-4 flex justify-between items-center hover:bg-slate-900/50 transition-colors group">
                       <div className="flex items-center gap-4">
                          <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-800 bg-slate-900" />
                          <div>
                             <div className="text-xs font-bold text-white uppercase">{inc.ve_refno || 'Misc Income'}</div>
                             <div className="text-[10px] text-slate-500">{new Date(inc.ve_date).toLocaleDateString()}</div>
                          </div>
                       </div>
                       <div className="text-right">
                          <div className="text-sm font-black text-emerald-400">₹{inc.ve_amount?.toFixed(2)}</div>
                          <div className="text-[9px] text-slate-600 font-bold uppercase">{inc.ve_mode}</div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
