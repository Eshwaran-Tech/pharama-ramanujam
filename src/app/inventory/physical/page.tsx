'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  ClipboardCheck, Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ChevronRight, Loader2, FileText, Filter, 
  ArrowRightLeft, PackageSearch, RefreshCcw
} from 'lucide-react';
import Link from 'next/link';

export default function PhysicalStockPage() {
  const [loading, setLoading] = useState(false);
  const [batches, setBatches] = useState<any[]>([]);
  const [reconData, setReconData] = useState<Record<number, number>>({});
  const supabase = createClient();

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('batch_master')
      .select(`
        *,
        product_master (prod_name, prod_pack)
      `)
      .order('created_at', { ascending: false });
    
    if (data) setBatches(data);
    setLoading(false);
  };

  const handleReconcile = async () => {
    setLoading(true);
    try {
      // Simulation of bulk update
      alert('Physical Reconciliation: Adjusting inventory for ' + Object.keys(reconData).length + ' variances.');
      fetchInventory();
      setReconData({});
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Inventory Management</span>
             <ChevronRight className="w-3 h-3" />
             <span>Physical Stock Update</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <ClipboardCheck className="w-8 h-8 text-emerald-400" />
            Physical Stock Reconciliation
          </h1>
          <p>Match physical warehouse counts with system inventory (Variance Reporting)</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleReconcile} className="btn btn-primary bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <RefreshCcw className="w-4 h-4 mr-2" />}
            Commit Reconciliation (F10)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="card p-0 overflow-hidden min-h-[500px]">
             <table className="data-table">
                <thead>
                  <tr className="bg-slate-900/80 text-[10px] uppercase font-black tracking-widest text-slate-400 border-b border-slate-700">
                    <th className="w-10 text-center">#</th>
                    <th>Product & Batch</th>
                    <th className="w-32 text-center">System Qty</th>
                    <th className="w-32 text-center">Physical Qty</th>
                    <th className="w-32 text-center">Variance</th>
                    <th className="w-24 text-center">Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Scanning batches...</td></tr>
                  ) : batches.map((b, index) => {
                    const physical = reconData[b.bat_batchid] ?? b.bat_qty;
                    const variance = physical - b.bat_qty;
                    
                    return (
                      <tr key={b.bat_batchid} className="border-b border-slate-800/50 hover:bg-emerald-500/5 transition-colors">
                        <td className="text-slate-500 text-[10px] text-center">{index + 1}</td>
                        <td>
                          <div className="text-white font-bold text-xs">{b.product_master?.prod_name}</div>
                          <div className="text-[10px] text-slate-500">{b.bat_batchno}</div>
                        </td>
                        <td className="text-center font-mono text-slate-400">{b.bat_qty}</td>
                        <td className="text-center">
                          <input 
                            type="number" 
                            className="input !py-1 text-center font-black text-white w-20 mx-auto"
                            value={physical}
                            onChange={(e) => setReconData({ ...reconData, [b.bat_batchid]: Number(e.target.value) })}
                          />
                        </td>
                        <td className={`text-center font-mono font-black ${variance === 0 ? 'text-slate-500' : variance > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                           {variance >= 0 ? '+' : ''}{variance}
                        </td>
                        <td className="text-center text-[10px] text-slate-500">Strip</td>
                      </tr>
                    );
                  })}
                </tbody>
             </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
           <div className="card p-5 border-slate-800 bg-slate-900/50">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                <PackageSearch className="w-3 h-3" /> Audit Summary
              </h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 uppercase text-[9px] font-bold">Total Batches</span>
                    <span className="text-white font-mono">{batches.length}</span>
                 </div>
                 <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 uppercase text-[9px] font-bold">Variances Detected</span>
                    <span className="text-white font-mono">{Object.keys(reconData).length}</span>
                 </div>
              </div>
           </div>

           <div className="card bg-emerald-500/5 border-emerald-500/10">
              <div className="text-[9px] text-emerald-500 leading-relaxed font-bold italic">
                 * Committing reconciliation will adjust system stock levels and log a variance entry for financial audit trail.
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
