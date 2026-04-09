'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  FileSpreadsheet, Search, Filter, Printer, Download, 
  ChevronRight, Calendar, Landmark, Percent,
  ArrowUpRight, Send, CheckCircle2, ShieldCheck,
  Building, Receipt, RefreshCcw
} from 'lucide-react';

export default function GSTSummaryReport() {
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const supabase = createClient();

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      alert('GSTR-1 JSON and PDF Summary generated for March 2026.');
    }, 2500);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Compliance</span>
             <ChevronRight className="w-3 h-3" />
             <span>GST Returns</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <FileSpreadsheet className="w-8 h-8 text-indigo-400" />
            GSTR-1 & 3B Automated Filing
          </h1>
          <p>Automated Tax Summary and Return Filing Bridge (B2B, B2C, and Composition)</p>
        </div>
        <div className="flex gap-3">
           <button onClick={handleGenerate} className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20" disabled={generating}>
              {generating ? <RefreshCcw className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
              Generate GSTR-1 JSON
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
           <div className="grid grid-cols-4 gap-6">
              {[
                 { label: 'Outward GST', val: '₹14,250.00', icon: ArrowUpRight, color: 'text-indigo-400' },
                 { label: 'Input Tax Credit (ITC)', val: '₹8,400.00', icon: Download, color: 'text-emerald-400' },
                 { label: 'Net Liability', val: '₹5,850.00', icon: Landmark, color: 'text-rose-400' },
                 { label: 'Eligible Setoff', val: '100%', icon: CheckCircle2, color: 'text-blue-400' },
              ].map(card => (
                 <div key={card.label} className="card border-slate-800/50 bg-[#1a1f2e]/50">
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{card.label}</span>
                       <card.icon className={`w-4 h-4 ${card.color}`} />
                    </div>
                    <div className="text-xl font-black text-white font-mono">{card.val}</div>
                 </div>
              ))}
           </div>

           <div className="card p-0 overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
                 <h3 className="text-xs font-black uppercase tracking-widest text-white">HSN / Tax-wise Breakup</h3>
                 <div className="flex gap-2">
                    <span className="badge badge-indigo">GSTR-1</span>
                    <span className="badge badge-success">Live Sync</span>
                 </div>
              </div>
              <table className="data-table">
                 <thead>
                    <tr className="bg-slate-900/80 text-[10px] uppercase font-black tracking-widest text-slate-400">
                       <th>HSN Code</th>
                       <th className="text-center">Tax %</th>
                       <th className="text-right">Taxable Value</th>
                       <th className="text-right">CGST</th>
                       <th className="text-right">SGST</th>
                       <th className="text-right">IGST</th>
                       <th className="text-right">Total Tax</th>
                    </tr>
                 </thead>
                 <tbody>
                    {[
                       { hsn: '3004', rate: 12, val: 84000, cgst: 5040, sgst: 5040, igst: 0 },
                       { hsn: '3006', rate: 5, val: 12500, cgst: 312.5, sgst: 312.5, igst: 0 },
                       { hsn: '3808', rate: 18, val: 5600, cgst: 504, sgst: 504, igst: 0 },
                    ].map((row, i) => (
                       <tr key={i} className="border-b border-slate-800/50 hover:bg-indigo-500/5 transition-colors">
                          <td className="font-mono text-xs font-bold text-white">{row.hsn}</td>
                          <td className="text-center"><span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-black">{row.rate}%</span></td>
                          <td className="text-right font-mono text-xs text-slate-400">₹{row.val.toLocaleString()}</td>
                          <td className="text-right font-mono text-xs text-indigo-400">₹{row.cgst.toLocaleString()}</td>
                          <td className="text-right font-mono text-xs text-indigo-400">₹{row.sgst.toLocaleString()}</td>
                          <td className="text-right font-mono text-xs text-indigo-400">₹{row.igst.toLocaleString()}</td>
                          <td className="text-right font-mono text-xs font-black text-white">₹{(row.cgst + row.sgst + row.igst).toLocaleString()}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
           <div className="card p-5 border-indigo-500/20 bg-indigo-500/5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-6 flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4" /> Return Status
              </h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-3 rounded-xl">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">GSTR-1</span>
                    <span className="text-[10px] font-black text-amber-500 underline decoration-amber-500/50">PENDING</span>
                 </div>
                 <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-3 rounded-xl">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">GSTR-3B</span>
                    <span className="text-[10px] font-black text-slate-700">NA</span>
                 </div>
              </div>
           </div>

           <div className="card p-5 border-slate-800 bg-[#0a0e1a]">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                 <FileSpreadsheet className="w-3 h-3" /> E-Invoicing Bridge
              </h3>
              <p className="text-[10px] text-slate-500 leading-relaxed italic mb-4">
                 * IRN and QR Code generation is active. Ensure all wholesale bills have valid GSTIN and HSN mapping.
              </p>
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-left transition-all group">
                <span className="text-xs font-bold text-white group-hover:text-indigo-400">Bulk Generate IRN</span>
                <ArrowUpRight className="w-4 h-4 text-slate-700 group-hover:text-indigo-400" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
