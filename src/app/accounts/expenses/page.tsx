'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Banknote, Plus, Save, Trash2, Search, 
  ChevronRight, Loader2, Calendar, FileText, 
  TrendingDown, ArrowDownRight, Tag
} from 'lucide-react';

export default function ExpensesPage() {
  const [loading, setLoading] = useState(false);
  const [expenses, setExpenses] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('expense_entry')
      .select('*')
      .order('exp_date', { ascending: false });
    if (data) setExpenses(data);
    setLoading(false);
  };

  const handlePostExpense = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Expense posted: ₹450.00 for Stationery');
      fetchExpenses();
    }, 1000);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Accounts</span>
             <ChevronRight className="w-3 h-3" />
             <span>Expenses</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <TrendingDown className="w-8 h-8 text-rose-400" />
            Expense Management
          </h1>
          <p>Track business overheads, utility bills, and petty cash movements</p>
        </div>
        <div className="flex gap-3">
           <button onClick={handlePostExpense} className="btn btn-primary bg-rose-600 hover:bg-rose-700 shadow-rose-500/20" disabled={loading}>
              <Plus className="w-4 h-4 mr-2" /> New Expense Entry
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-7">
           <div className="card space-y-6">
              <div className="flex gap-4">
                 <div className="flex-1">
                    <label className="input-label">Expense Head / Category</label>
                    <div className="relative mt-2">
                       <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                       <select className="input pl-10">
                          <option>Electricity & Water</option>
                          <option>Rent & Maintenance</option>
                          <option>Stationery & Office Supplies</option>
                          <option>Staff Welfare / Tea</option>
                          <option>Logistics & Delivery</option>
                       </select>
                    </div>
                 </div>
                 <div className="w-32">
                    <label className="input-label">Amount (₹)</label>
                    <input type="number" className="input mt-2 font-black text-rose-400" placeholder="0.00" />
                 </div>
              </div>
              <div>
                 <label className="input-label">Description / Remarks</label>
                 <textarea className="input mt-2 h-20 resize-none" placeholder="Enter details..."></textarea>
              </div>
              <div className="flex justify-end">
                 <button className="btn btn-secondary border-slate-800 text-xs font-bold uppercase tracking-widest">
                    Save Draft
                 </button>
              </div>
           </div>

           <div className="card mt-6 p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Recent Expenses</span>
              </div>
              <div className="divide-y divide-slate-800">
                 {expenses.length === 0 ? (
                   <div className="p-10 text-center text-slate-500 text-xs italic">No expenses recorded yet.</div>
                 ) : expenses.map((exp) => (
                    <div key={exp.exp_id} className="p-4 flex justify-between items-center hover:bg-slate-900/50 transition-colors">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                             <TrendingDown className="w-5 h-5 text-rose-500" />
                          </div>
                          <div>
                             <div className="text-xs font-bold text-white">{exp.exp_head}</div>
                             <div className="text-[10px] text-slate-500">{new Date(exp.exp_date).toLocaleDateString()}</div>
                          </div>
                       </div>
                       <div className="text-right">
                          <div className="text-sm font-black text-rose-400">₹{exp.exp_amount.toFixed(2)}</div>
                          <div className="text-[9px] text-slate-600 uppercase font-black uppercase tracking-widest">Paid</div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
           <div className="card bg-[#1a1f2e] border-slate-800">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                 <Calendar className="w-4 h-4" /> Monthly Analytics
              </div>
              <div className="space-y-6">
                 <div className="flex justify-between items-end">
                    <div>
                       <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">March 2026 total</div>
                       <div className="text-3xl font-black text-white font-mono mt-1">₹12,850.00</div>
                    </div>
                    <div className="text-right">
                       <div className="text-[9px] text-rose-500 font-bold uppercase">+12% vs Feb</div>
                       <ArrowDownRight className="w-5 h-5 text-rose-500 ml-auto" />
                    </div>
                 </div>
                 
                 <div className="space-y-3">
                    {[
                       { name: 'Rent', value: 65, color: 'bg-indigo-500' },
                       { name: 'Utilities', value: 15, color: 'bg-rose-500' },
                       { name: 'Staff', value: 20, color: 'bg-emerald-500' },
                    ].map(bar => (
                       <div key={bar.name} className="space-y-1">
                          <div className="flex justify-between text-[9px] font-bold uppercase text-slate-500">
                             <span>{bar.name}</span>
                             <span>{bar.value}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                             <div className={`h-full ${bar.color}`} style={{ width: `${bar.value}%` }} />
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
