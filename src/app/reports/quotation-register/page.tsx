'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  FileText, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, User, LayoutDashboard,
  TrendingDown, ArrowUpRight, ArrowDownRight, RefreshCcw,
  MapPin, Clock, Tag, FileCode, CheckCircle2,
  Package, ShoppingCart, RefreshCw
} from 'lucide-react';

export default function QuotationRegister() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    fetchQuotations();
  }, []);

  const fetchQuotations = async () => {
    setLoading(true);
    const { data: res } = await supabase
      .from('quotation_master')
      .select('*')
      .order('qm_date', { ascending: false });
    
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
             <span>Quotation Management</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <FileCode className="w-8 h-8 text-blue-400" />
            Quotation Register & SO Tracking
          </h1>
          <p>Consolidated register of quotations, product-wise quotes, and Sales Order conversion status</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 shadow-blue-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Register
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              {[
                 { label: 'Open Quotations', val: '12', icon: FileText, color: 'text-blue-400' },
                 { label: 'Converted to SO', val: '45', icon: CheckCircle2, color: 'text-emerald-400' },
                 { label: 'Expiry (7d)', val: '02', icon: Clock, color: 'text-amber-400' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/10 bg-slate-900/50">
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{card.label}</span>
                       <card.icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div className="text-xl font-black text-white">{card.val}</div>
                 </div>
              ))}
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">Quotation Logs</h3>
                 <div className="flex gap-2">
                    <button className="badge badge-indigo">All Quotes</button>
                    <button className="badge badge-secondary">Product-wise</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700">
                       <th className="w-24">Date</th>
                       <th className="w-32">Quote No</th>
                       <th>Customer / Party Name</th>
                       <th className="w-32 text-right">Net Value</th>
                       <th className="w-48 text-center">SO Status</th>
                    </tr>
                 </thead>
                 <tbody>
                    {loading ? (
                      <tr><td colSpan={5} className="text-center py-20 text-slate-500 italic">Syncing quotation ledger...</td></tr>
                    ) : data.length === 0 ? (
                      <tr><td colSpan={5} className="text-center py-20 text-slate-500 italic">No quotation records found.</td></tr>
                    ) : data.map((row, i) => (
                       <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          <td className="font-mono text-[10px] text-slate-400">{new Date(row.qm_date).toLocaleDateString()}</td>
                          <td className="font-mono text-xs font-bold text-white uppercase">{row.qm_qno}</td>
                          <td className="text-xs text-white font-medium uppercase">HEALTHCARE PLUS SOLUTIONS</td>
                          <td className="text-right font-mono text-xs text-white">₹{row.qm_netamt.toLocaleString()}</td>
                          <td className="text-center">
                             {i % 2 === 0 ? (
                                <div className="flex items-center justify-center gap-2">
                                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                   <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">SO-99201</span>
                                </div>
                             ) : (
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">PENDING</span>
                             )}
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
           <div className="card bg-slate-900/50 border-slate-800">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                 <RefreshCw className="w-4 h-4" /> SO Conversion Rate
              </h3>
              <div className="text-3xl font-black text-white font-mono">75.4%</div>
              <p className="text-[9px] text-slate-600 italic mt-2">Conversion from Quote to Sales Order (Last 30 days)</p>
           </div>
           
           <div className="card bg-[#0a0e1a] border-slate-800/50 p-6 flex flex-col items-center text-center border-dashed">
              <ShoppingCart className="w-10 h-10 text-slate-800 mb-4" />
              <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest leading-relaxed">Product-wise Quotation Audit</h4>
              <button className="mt-4 px-4 py-2 rounded-lg bg-slate-900 text-[10px] font-black text-slate-400 hover:text-white transition-all uppercase">Run Analysis</button>
           </div>
        </div>
      </div>
    </div>
  );
}
