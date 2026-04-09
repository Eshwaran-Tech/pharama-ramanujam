'use client';

import { useState } from 'react';
import { 
  FileCode, Download, Settings, History, 
  ChevronRight, ArrowRight, CheckCircle2, 
  Loader2, Info, AlertTriangle, ShieldCheck,
  RefreshCcw
} from 'lucide-react';

export default function TallyIntegrationPage() {
  const [exporting, setExporting] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      setExporting(false);
      alert('Varthagam_Tally_Export_20260326.vxml generated successfully.');
    }, 2000);
  };

  const handleRestSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      alert('Tally Prime REST Sync: 210 Vouchers posted to Tally on localhost:9000');
    }, 3000);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Accounts</span>
             <ChevronRight className="w-3 h-3" />
             <span>Tally Integration</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <FileCode className="w-8 h-8 text-amber-500" />
            Tally.ERP Bridge
          </h1>
          <p>Export Sales, Purchase, and Voucher data in Tally XML (.vxml) format</p>
        </div>
        <div className="flex gap-3">
           <button onClick={handleRestSync} className="btn btn-secondary bg-indigo-600/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-600 hover:text-white" disabled={syncing}>
              {syncing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <RefreshCcw className="w-4 h-4 mr-2" />}
              Tally Prime Sync (REST)
           </button>
           <button onClick={handleExport} className="btn btn-primary bg-amber-600 hover:bg-amber-700 shadow-amber-500/20" disabled={exporting}>
              {exporting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Download className="w-4 h-4 mr-2" />}
              Generate Tally XML
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
           <div className="card space-y-6">
              <h3 className="text-sm font-bold text-white">Select Vouchers for Export</h3>
              <div className="grid grid-cols-2 gap-4">
                 {[
                    { name: 'Sales Register', count: 154, type: 'Sales' },
                    { name: 'Purchase Invoices', count: 42, type: 'Purc' },
                    { name: 'Cash Receipts', count: 210, type: 'Rcpt' },
                    { name: 'Direct Payments', count: 18, type: 'Pymt' },
                 ].map(item => (
                    <label key={item.name} className="flex items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/30 cursor-pointer transition-all group">
                       <div className="flex items-center gap-4">
                          <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500/20" />
                          <div>
                             <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">{item.name}</div>
                             <div className="text-[10px] text-slate-500">{item.count} Transactions detected</div>
                          </div>
                       </div>
                       <span className="text-[9px] font-black uppercase tracking-widest text-slate-700 group-hover:text-amber-500/50">{item.type}</span>
                    </label>
                 ))}
              </div>

              <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-xl flex gap-3">
                 <Info className="w-5 h-5 text-amber-500 shrink-0" />
                 <p className="text-[10px] text-amber-100/70 leading-relaxed font-bold">
                    The generated .vxml file uses Tally's standard XML Schema. Ensure that Ledger Names in Eshwaran Pharma match exactly with your Tally Company ledgers to avoid duplication.
                 </p>
              </div>
           </div>

           {configOpen && (
              <div className="card animate-scale-in border-blue-500/30">
                 <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck className="w-4 h-4 text-blue-500" />
                    <h3 className="text-xs font-black uppercase tracking-widest text-white">Advanced Ledger Mapping</h3>
                 </div>
                 <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 px-2">
                       <span>Eshwaran Account</span>
                       <span>Tally Ledger Name</span>
                    </div>
                    <div className="flex gap-4 items-center">
                       <div className="flex-1 input bg-slate-900/50 text-xs">Sales 12% GST</div>
                       <ArrowRight className="w-4 h-4 text-slate-700" />
                       <input className="flex-1 input text-xs font-bold" defaultValue="Sales GST 12%" />
                    </div>
                    <div className="flex gap-4 items-center">
                       <div className="flex-1 input bg-slate-900/50 text-xs">Pharma Cash Account</div>
                       <ArrowRight className="w-4 h-4 text-slate-700" />
                       <input className="flex-1 input text-xs font-bold" defaultValue="Cash" />
                    </div>
                 </div>
              </div>
           )}
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="card p-5 border-slate-800 bg-slate-900/50">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                <History className="w-4 h-4" /> Recent Exports
              </h3>
              <div className="space-y-4">
                 {[
                    { date: '2026-03-20', file: 'Tally_Export_MAR20.vxml' },
                    { date: '2026-02-28', file: 'Tally_Export_FEB_FINAL.vxml' },
                 ].map(log => (
                    <div key={log.file} className="flex justify-between items-center p-3 rounded-xl bg-slate-950 border border-border">
                       <div>
                          <div className="text-[10px] font-bold text-white truncate w-40">{log.file}</div>
                          <div className="text-[9px] text-slate-500">{log.date}</div>
                       </div>
                       <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
