'use client';

import { useState } from 'react';
import { 
  FileText, ShieldCheck, Zap, Download, 
  ChevronRight, ArrowUpRight, Barcode, 
  CheckCircle2, AlertTriangle, Loader2,
  RefreshCcw, Globe, Shield, Search
} from 'lucide-react';

export default function EInvoiceBridgePage() {
  const [syncing, setSyncing] = useState(false);

  const handleManualPush = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      alert('IRN Generation Successful: 42 B2B invoices pushed to NIC Portal.');
    }, 2500);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Compliance</span>
             <ChevronRight className="w-3 h-3" />
             <span>e-Invoicing Bridge</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <ShieldCheck className="w-8 h-8 text-indigo-400" />
            IRN & QR Code Generator
          </h1>
          <p>Real-time GST e-Invoice integration via GSP/NIC Gateway for B2B transactions</p>
        </div>
        <div className="flex gap-3">
           <button onClick={handleManualPush} className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20" disabled={syncing}>
              {syncing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Zap className="w-4 h-4 mr-2" />}
              Push B2B Invoices to NIC
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-4 gap-6">
              {[
                 { label: 'NIC Gateway', val: 'Connected', icon: Globe, color: 'text-emerald-400' },
                 { label: 'Pending B2B', val: '12 Bills', icon: AlertTriangle, color: 'text-amber-400' },
                 { label: 'IRN Generated', val: '1,420', icon: CheckCircle2, color: 'text-indigo-400' },
                 { label: 'Error Logs', val: '0', icon: Shield, color: 'text-emerald-400' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/50 bg-[#1a1f2e]/50">
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{card.label}</span>
                       <card.icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div className="text-xl font-bold text-white">{card.val}</div>
                 </div>
              ))}
           </div>

           <div className="card p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-900/30 flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">B2B Transaction Pipeline</h3>
                 <div className="flex gap-2">
                    <button className="badge badge-indigo">Auto-Sync Enabled</button>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500">
                       <th className="w-24">Bill Date</th>
                       <th className="w-32">Invoice No</th>
                       <th>Customer GSTIN</th>
                       <th className="w-24 text-right">Net Value</th>
                       <th className="w-48 text-center">IRN / Status</th>
                    </tr>
                 </thead>
                 <tbody>
                    {[
                       { date: '2026-03-26', inv: 'VS/25-26/001', gst: '33AABCH1234Z1Z5', amt: '45,200', status: 'PENDING' },
                       { date: '2026-03-26', inv: 'VS/25-26/002', gst: '33AAACM5678Q1Z2', amt: '12,850', status: 'GENERATED' },
                       { date: '2026-03-25', inv: 'VS/25-26/003', gst: '33AABCH1234Z1Z5', amt: '98,000', status: 'GENERATED' },
                    ].map((row, i) => (
                       <tr key={i} className="border-b border-slate-800 hover:bg-slate-900/50 transition-colors">
                          <td className="font-mono text-[10px] text-slate-500">{row.date}</td>
                          <td className="font-mono text-xs font-bold text-white">{row.inv}</td>
                          <td className="font-mono text-xs text-indigo-400">{row.gst}</td>
                          <td className="text-right font-mono text-xs font-black text-white">₹{row.amt}</td>
                          <td className="text-center">
                             {row.status === 'GENERATED' ? (
                                <div className="flex items-center justify-center gap-2">
                                   <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                   <span className="text-[10px] font-black text-emerald-500 tracking-widest">ACK# 123000...</span>
                                </div>
                             ) : (
                                <button className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-[10px] font-black text-white uppercase tracking-widest transition-all">Generate IRN</button>
                             )}
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
           <div className="card p-5 border-indigo-500/20 bg-indigo-500/5 h-full">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-6 flex items-center gap-2">
                 <Barcode className="w-4 h-4" /> NIC Portal Integration
              </h3>
              <div className="space-y-4">
                 <div className="text-[10px] text-indigo-100/70 leading-relaxed">
                    Automated generation of IRN (64-character hash) and QR Code for all B2B transactions as per GST notification.
                 </div>
                 <div className="p-4 bg-white/5 rounded-xl border border-indigo-500/10">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Placeholder_IRN_QR" className="w-full grayscale opacity-50" alt="QR Preview" />
                    <p className="text-[8px] text-center text-slate-600 mt-2 font-mono">Sample QR Signature</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
