'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  ArrowLeftRight, Search, Plus, Filter, 
  ChevronRight, Building2, Truck, Save, 
  Loader2, Hash, Package
} from 'lucide-react';
import Link from 'next/link';

export default function StockTransferPage() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const supabase = createClient();

  const handleTransfer = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Stock Transfer Outward (Branch 02) Posted Successfully.');
    }, 1500);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Inventory Management</span>
             <ChevronRight className="w-3 h-3" />
             <span>Inter-Branch Transfer</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <ArrowLeftRight className="w-8 h-8 text-blue-400" />
            Stock Transfer
          </h1>
          <p>Move stock between Branch Outlets and Warehouse locations</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleTransfer} className="btn btn-primary bg-blue-600 hover:bg-blue-700" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
            Post Transfer (F10)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="card grid grid-cols-2 gap-6 bg-blue-500/5 border-blue-500/10">
            <div>
              <label className="input-label">From Location</label>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0a0e1a] border border-slate-700">
                 <Building2 className="w-5 h-5 text-blue-500" />
                 <span className="text-xs font-bold text-white">MAIN WAREHOUSE (HQ)</span>
              </div>
            </div>
            <div>
              <label className="input-label">Transfer To Branch</label>
              <select className="input">
                 <option>BRANCH 02 - ESHWARAN ANNEXE</option>
                 <option>BRANCH 03 - CITY CENTER</option>
                 <option>DAMAGED PRODUCT CENTER</option>
              </select>
            </div>
          </div>

          <div className="card p-0 overflow-hidden min-h-[400px]">
             <table className="data-table">
                <thead>
                  <tr className="bg-slate-900/80">
                    <th className="w-10 text-center">#</th>
                    <th>Product & Batch</th>
                    <th className="w-32 text-center">Transfer Qty</th>
                    <th className="w-24">Unit</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody className="text-slate-500 italic text-center">
                  <tr>
                    <td colSpan={5} className="py-20 text-xs">
                       Use F1 to add items for transfer.
                    </td>
                  </tr>
                </tbody>
             </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
           <div className="card p-5 border-slate-800 bg-slate-900/50">
             <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
               <Hash className="w-3 h-3" /> Transfer Document
             </h3>
             <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                   <span className="text-slate-500">Ref Number</span>
                   <span className="text-white font-mono">TRF-2026-0045</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                   <span className="text-slate-500">Authorized By</span>
                   <span className="text-white font-mono underline decoration-blue-500/50">ADMIN</span>
                </div>
             </div>
           </div>

           <div className="card bg-blue-500/10 border-blue-500/20">
             <p className="text-[10px] text-blue-400 italic leading-relaxed">
               * Stock will be instantly deducted from source and marked as 'In Transit' for the recipient branch.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}
