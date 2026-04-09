'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Receipt, Plus, Save, Trash2, Search, 
  ChevronRight, Loader2, CreditCard, Banknote, 
  History, Calendar, User, FileText, AlertCircle
} from 'lucide-react';
import Link from 'next/link';

export default function VoucherEntryPage() {
  const [loading, setLoading] = useState(false);
  const [vType, setVType] = useState<'Receipt' | 'Payment'>('Receipt');
  const [mode, setMode] = useState<'Cash' | 'Cheque' | 'UPI' | 'NetBanking'>('Cash');
  const [parties, setParties] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    // Fetch both customers and suppliers for voucher entry
    const fetchParties = async () => {
      const { data: customers } = await supabase.from('customer_master').select('cus_code, cus_name').order('cus_name');
      const { data: suppliers } = await supabase.from('supplier_master').select('sup_code, sup_name').order('sup_name');
      setParties([
        ...(customers?.map(c => ({ id: c.cus_code, name: c.cus_name, type: 'Customer' })) || []),
        ...(suppliers?.map(s => ({ id: s.sup_code, name: s.sup_name, type: 'Supplier' })) || [])
      ]);
    };
    fetchParties();
  }, []);

  const handlePostVoucher = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert(`${vType} posted successfully for ₹1250.00`);
    }, 1500);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Accounts</span>
             <ChevronRight className="w-3 h-3" />
             <span>Voucher Entry</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Receipt className="w-8 h-8 text-indigo-400" />
            Accounting Voucher Entry
          </h1>
          <p>Post Receipts, Payments, and Adjustments to Customer/Supplier Ledgers</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-red-500/30 text-red-500 hover:bg-red-500/5 transition-all text-[10px] font-black uppercase tracking-widest px-6 h-12">
              <AlertCircle className="w-4 h-4 mr-2" /> Auto Debit Note
           </button>
           <button onClick={handlePostVoucher} className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20 px-8 h-12" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
              Save Voucher (F10)
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8">
          <div className="card space-y-8">
             <div className="flex gap-6">
                <div className="flex-1">
                   <label className="input-label">Voucher Type</label>
                   <div className="grid grid-cols-2 gap-2 mt-2">
                      <button 
                        onClick={() => setVType('Receipt')}
                        className={`py-3 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${vType === 'Receipt' ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                      >
                         Receipt
                      </button>
                      <button 
                        onClick={() => setVType('Payment')}
                        className={`py-3 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${vType === 'Payment' ? 'bg-red-500/10 border-red-500 text-red-400' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
                      >
                         Payment
                      </button>
                   </div>
                </div>
                <div className="w-48">
                   <label className="input-label">Voucher Date</label>
                   <input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="input mt-2" />
                </div>
             </div>

             <div className="space-y-4">
                <div>
                   <label className="input-label">Select Party (Customer/Supplier)</label>
                   <div className="relative mt-2">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <select className="input pl-12">
                         <option>Search party name...</option>
                         {parties.map(p => <option key={`${p.type}-${p.id}`}>{p.name} ({p.type})</option>)}
                      </select>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div>
                      <label className="input-label">Amount (₹)</label>
                      <input type="number" className="input mt-2 text-2xl font-black text-white" placeholder="0.00" />
                   </div>
                   <div>
                      <label className="input-label">Payment Mode</label>
                      <select className="input mt-2" value={mode} onChange={(e: any) => setMode(e.target.value)}>
                         <option value="Cash text-emerald-400">Cash</option>
                         <option value="Cheque">Cheque / DD</option>
                         <option value="UPI">UPI (PhonePe/GPay)</option>
                         <option value="NetBanking">Net Banking / RTGS</option>
                      </select>
                   </div>
                </div>

                {mode === 'Cheque' && (
                  <div className="animate-slide-down grid grid-cols-2 gap-6 p-4 rounded-2xl bg-slate-900 border border-slate-800 border-dashed">
                     <div>
                        <label className="input-label">Cheque No / Ref</label>
                        <input className="input mt-2" placeholder="000123" />
                     </div>
                     <div>
                        <label className="input-label">Bank Name</label>
                        <input className="input mt-2" placeholder="HDFC Bank" />
                     </div>
                  </div>
                )}

                <div>
                   <label className="input-label">Narration / Remarks</label>
                   <textarea className="input mt-2 h-24 resize-none" placeholder="Enter voucher details..."></textarea>
                </div>
             </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="card p-5 border-slate-800 bg-slate-900/50">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                <History className="w-3 h-3" /> Party Balance Info
              </h3>
              <div className="space-y-6">
                 <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-[10px] font-bold uppercase">Current Outstanding</span>
                    <span className="text-xl font-black text-white font-mono">₹14,250.00 Dr</span>
                 </div>
                 <div className="bg-indigo-500/5 border border-indigo-500/20 p-4 rounded-xl">
                    <div className="flex gap-3">
                       <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0" />
                       <div className="text-[10px] text-indigo-300 leading-relaxed font-bold">
                          NRx adjustments are restricted to digital modes (UPI/Cheque) per compliance rules.
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="card p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Recent Vouchers</span>
                 <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase">View All</button>
              </div>
              <div className="divide-y divide-slate-800">
                 {[1, 2, 3].map((i) => (
                    <div key={i} className="p-4 flex justify-between items-center hover:bg-slate-900/50 transition-colors">
                       <div>
                          <div className="text-xs font-bold text-white">VOU-{1020+i}</div>
                          <div className="text-[10px] text-slate-500">25 Mar 2026 • Cash</div>
                       </div>
                       <div className="text-right">
                          <div className="text-xs font-black text-indigo-400">₹850.00</div>
                          <div className="text-[9px] text-slate-600 uppercase font-black">Receipt</div>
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
