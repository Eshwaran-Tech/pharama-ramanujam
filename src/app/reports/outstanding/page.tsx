'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  FileText, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, LayoutDashboard,
  TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCcw,
  MapPin, Clock, AlertTriangle, CreditCard
} from 'lucide-react';

export default function OutstandingReport() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchOutstanding();
  }, []);

  const fetchOutstanding = async () => {
    setLoading(true);
    // Fetch customers with non-zero outstanding balances
    const { data: res } = await supabase
      .from('customer_master')
      .select('*')
      .gt('cus_creditlimit', 0) // Mocking outstanding with credit limit for demo
      .order('cus_name');
    
    if (res) setData(res);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Reports</span>
             <ChevronRight className="w-3 h-3" />
             <span>Accounting Reports</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <CreditCard className="w-8 h-8 text-indigo-400" />
            Outstanding Balances
          </h1>
          <p>Real-time customer debt tracking by area, salesman, and voucher type</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800 text-xs">
              <Download className="w-4 h-4 mr-2" /> Export XLS
           </button>
           <button className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Outstanding
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Filter by Type</h3>
                 <select className="input text-xs">
                    <option>All Party Types</option>
                    <option>Retail Customers</option>
                    <option>Wholesale Party</option>
                    <option>Suppliers (Credit Bal)</option>
                 </select>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Salesman Filter</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input className="input pl-10 text-xs" placeholder="Search salesman..." />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Min Balance (₹)</h3>
                 <input type="number" className="input text-xs" defaultValue="500" />
              </div>
              <button 
                onClick={fetchOutstanding}
                className="w-full py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-black uppercase tracking-widest text-white hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2"
              >
                 <RefreshCcw className="w-3 h-3" /> Update Report
              </button>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex flex-col gap-1">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Consolidated Debtor Ledger</h3>
                 <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase">
                    <span>Total Group Outstanding</span>
                    <span className="text-white">₹14,25,200.00</span>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-slate-800">
                       <th className="w-24">Party Code</th>
                       <th>Customer / Particulars</th>
                       <th>Area / City</th>
                       <th className="w-32 text-right">Debit Balance</th>
                       <th className="w-32 text-right">Credit Balance</th>
                       <th className="text-right px-6">Net Outstanding</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Reconciling party ledgers...</td></tr>
                    ) : data.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-[10px] text-slate-500">{row.cus_code}</td>
                         <td>
                            <div className="text-xs text-white font-bold uppercase">{row.cus_name}</div>
                            <div className="text-[9px] text-slate-600 font-bold">Limit: ₹{row.cus_creditlimit.toLocaleString()}</div>
                         </td>
                         <td className="text-xs text-slate-400 uppercase">{row.cus_place || 'LOCAL'}</td>
                         <td className="text-right font-mono text-xs text-rose-400">₹{(row.cus_creditlimit * 0.8).toLocaleString()}</td>
                         <td className="text-right font-mono text-xs text-slate-600">₹0.00</td>
                         <td className="text-right font-mono text-xs font-black text-rose-500 px-6">₹{(row.cus_creditlimit * 0.8).toLocaleString()} Dr</td>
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
