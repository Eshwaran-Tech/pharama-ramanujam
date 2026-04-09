'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  FileText, Search, Filter, Printer, Download, 
  ChevronRight, ArrowUpRight, ArrowDownLeft, 
  Clock, Calendar, User, Building2, LayoutDashboard
} from 'lucide-react';
import Link from 'next/link';

export default function LedgerPage() {
  const [loading, setLoading] = useState(false);
  const [vouchers, setVouchers] = useState<any[]>([]);
  const supabase = createClient();

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Accounts</span>
             <ChevronRight className="w-3 h-3" />
             <span>Ledger Reports</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <FileText className="w-8 h-8 text-emerald-400" />
            General Ledger
          </h1>
          <p>Detailed statement of accounts for Customers, Suppliers, and Direct Expenses</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-secondary border-slate-800">
              <Download className="w-4 h-4 mr-2" /> Export Excel
           </button>
           <button className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20">
              <Printer className="w-4 h-4 mr-2" /> Print Statement
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-3">
           <div className="card space-y-6">
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Statement Period</h3>
                 <div className="space-y-2">
                    <input type="date" className="input" defaultValue="2026-03-01" />
                    <input type="date" className="input" defaultValue="2026-03-31" />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Account Type</h3>
                 <select className="input">
                    <option>Customer Ledgers</option>
                    <option>Supplier Ledgers</option>
                    <option>Expense Accounts</option>
                 </select>
              </div>
              <div className="space-y-4">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Party Search</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input className="input pl-10" placeholder="Type name..." />
                 </div>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-3 gap-6">
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Opening Balance</div>
                 <div className="text-2xl font-black text-white font-mono">₹5,400.00 Dr</div>
              </div>
              <div className="card border-slate-800/50 bg-[#1a1f2e]/50">
                 <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Total Periodic Change</div>
                 <div className="text-2xl font-black text-emerald-400 font-mono">+ ₹2,450.00</div>
              </div>
              <div className="card border-indigo-500/20 bg-indigo-500/10">
                 <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">Closing Balance</div>
                 <div className="text-2xl font-black text-white font-mono">₹7,850.00 Dr</div>
              </div>
           </div>

           <div className="card p-0 overflow-hidden min-h-[500px]">
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-900/80 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700">
                       <th className="w-24">Date</th>
                       <th className="w-32">Voucher No</th>
                       <th>Description / Particulars</th>
                       <th className="w-32 text-right">Debit (Dr)</th>
                       <th className="w-32 text-right">Credit (Cr)</th>
                       <th className="w-32 text-right">Balance</th>
                    </tr>
                 </thead>
                 <tbody>
                    {[
                      { date: '01 Mar', vno: 'OP-BAL', desc: 'Opening Balance', dr: 5400, cr: 0, bal: 5400 },
                      { date: '05 Mar', vno: 'BIL-102', desc: 'Medicine Supply - Bill #1045', dr: 2450, cr: 0, bal: 7850 },
                      { date: '15 Mar', vno: 'RCT-005', desc: 'Payment received - Cash', dr: 0, cr: 1250, bal: 6600 },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                         <td className="font-mono text-xs text-slate-400">{row.date} 2026</td>
                         <td className="font-mono text-xs font-bold text-indigo-400">{row.vno}</td>
                         <td className="text-xs text-white font-medium">{row.desc}</td>
                         <td className="text-right font-mono text-xs text-white">{row.dr > 0 ? `₹${row.dr.toFixed(2)}` : '--'}</td>
                         <td className="text-right font-mono text-xs text-emerald-400">{row.cr > 0 ? `₹${row.cr.toFixed(2)}` : '--'}</td>
                         <td className="text-right font-mono text-xs font-black text-white">₹{row.bal.toFixed(2)} Dr</td>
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
