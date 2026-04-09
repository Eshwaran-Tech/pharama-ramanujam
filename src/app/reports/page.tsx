'use client';

import { useState } from 'react';
import { 
  BarChart3, TrendingUp, ShoppingBag, Truck, 
  Warehouse, FileSpreadsheet, ChevronRight, 
  ArrowUpRight, Download, Printer, Filter,
  Search, Calendar, PieChart, ShieldCheck
} from 'lucide-react';
import Link from 'next/link';

const reportGroups = [
  {
    title: 'Sales Intelligence',
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    reports: [
      'Daily Sales Summary', 'Item-wise Sales Report', 
      'NRx Sales Register', 'Customer-wise Sales',
      'Salesman Performance', 'Area-wise Revenue'
    ]
  },
  {
    title: 'Purchase & Procurement',
    icon: ShoppingBag,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    reports: [
      'Purchase Summary', 'Supplier-wise Purchase',
      'Pending GSTR-2A Match', 'Rate Variance Report'
    ]
  },
  {
    title: 'Inventory & Stock',
    icon: Warehouse,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    reports: [
      'Batch-wise Stock Status', 'Expiry Forecast (12m)',
      'Fast/Slow Moving Items', 'Stock Reorder Levels'
    ]
  },
  {
    title: 'Statutory & GST',
    icon: ShieldCheck,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    reports: [
      'GSTR-1 (Sales)', 'GSTR-3B Summary',
      'HSN-wise Tax Report', 'Input Tax Credit (ITC)'
    ]
  }
];

export default function ReportsDashboard() {
  const [search, setSearch] = useState('');

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Analytics</span>
             <ChevronRight className="w-3 h-3" />
             <span>Business Intelligence</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <BarChart3 className="w-8 h-8 text-blue-500" />
            Reporting Center
          </h1>
          <p>Access 25+ specialized reports for compliance, inventory, and financial analysis</p>
        </div>
      </div>

      <div className="mt-8 relative max-w-2xl">
         <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
         <input 
           className="w-full bg-[#1a1f2e] border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:border-blue-500 outline-none transition-all shadow-xl"
           placeholder="Search for a report (e.g. 'NRx', 'GST', 'Expiry')..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
         />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
         {reportGroups.map((group) => (
            <div key={group.title} className="card p-0 overflow-hidden border-slate-800 hover:border-slate-700 transition-all flex flex-col h-full">
               <div className={`p-5 flex items-center justify-between border-b border-slate-800/50 ${group.bg}`}>
                  <div className="flex items-center gap-3">
                     <group.icon className={`w-5 h-5 ${group.color}`} />
                     <h2 className="text-xs font-black uppercase tracking-widest text-white">{group.title}</h2>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-600" />
               </div>
               <div className="p-4 flex-1 space-y-1">
                  {group.reports.map((report) => (
                     <button 
                       key={report}
                       className="w-full text-left p-2.5 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all group flex justify-between items-center"
                     >
                        <span>{report}</span>
                        <ChevronRight className="w-3 h-3 text-slate-700 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all" />
                     </button>
                  ))}
               </div>
            </div>
         ))}
      </div>

      <div className="mt-12 grid grid-cols-12 gap-6">
         <div className="col-span-12 lg:col-span-8">
            <div className="card p-6 bg-blue-600 shadow-blue-500/20 border-blue-500 overflow-hidden relative">
               <div className="relative z-10 flex justify-between items-center">
                  <div>
                     <h3 className="text-lg font-black text-white mb-1">Weekly Performance Review</h3>
                     <p className="text-blue-100/70 text-xs">Ready for download. Summary of last 7 days sales and margins.</p>
                  </div>
                  <button className="bg-white text-blue-600 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-50 shadow-xl transition-all">
                     Download PDF
                  </button>
               </div>
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
            </div>
         </div>
         <div className="col-span-12 lg:col-span-4">
            <div className="card border-indigo-500/20 bg-indigo-500/5 h-full">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3" /> Compliance Check
               </h3>
               <p className="text-[10px] text-indigo-100/70 leading-relaxed italic">
                  * All NRx and Schedule H1 reports are automatically logged and ready for annual drug inspection audits.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}
