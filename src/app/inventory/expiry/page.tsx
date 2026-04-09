'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  AlertTriangle, Search, Filter, Calendar, 
  Trash2, ShieldAlert, BadgeAlert, ChevronRight, 
  ArrowRight, CheckCircle2, Clock, History, Ban
} from 'lucide-react';
import Link from 'next/link';

export default function ExpiryDamagePage() {
  const [loading, setLoading] = useState(true);
  const [batches, setBatches] = useState<any[]>([]);
  const [filter, setFilter] = useState<'All' | 'Expired' | 'Near Expiry' | 'Damaged'>('All');
  const supabase = createClient();

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('batch_master')
      .select(`
        *,
        product_master (prod_name, prod_pack)
      `)
      .order('bat_expiry', { ascending: true });
    
    if (data) setBatches(data);
    setLoading(false);
  };

  const filteredBatches = batches.filter(b => {
    const isExpired = new Date(b.bat_expiry) < new Date();
    const isNearExpiry = !isExpired && new Date(b.bat_expiry) < new Date(new Date().setMonth(new Date().getMonth() + 4));
    
    if (filter === 'Expired') return isExpired;
    if (filter === 'Near Expiry') return isNearExpiry;
    if (filter === 'Damaged') return b.bat_status === 'Damaged';
    return true;
  });

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Inventory Management</span>
             <ChevronRight className="w-3 h-3" />
             <span>Expiry & Damage</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <AlertTriangle className="w-8 h-8 text-amber-500" />
            Expiry & Damage Management
          </h1>
          <p>Monitor near-expiry stock and segregate damaged products for returns</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="flex gap-2">
            {(['All', 'Expired', 'Near Expiry', 'Damaged'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  filter === f 
                  ? 'bg-amber-500/10 border-amber-500/50 text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)]' 
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead>
                <tr className="bg-slate-900/80">
                  <th>Product Details</th>
                  <th className="w-32">Batch</th>
                  <th className="w-32 text-center">Expiry</th>
                  <th className="w-24 text-center">Stock</th>
                  <th className="w-32 text-center">Status</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Analyzing inventory...</td></tr>
                ) : filteredBatches.map((b) => {
                  const isExpired = new Date(b.bat_expiry) < new Date();
                  return (
                    <tr key={b.bat_batchid} className="border-b border-slate-800/50 hover:bg-slate-900/50 transition-colors">
                      <td>
                        <div className="text-white font-bold text-xs">{b.product_master?.prod_name}</div>
                        <div className="text-[10px] text-slate-500">{b.product_master?.prod_pack}</div>
                      </td>
                      <td className="font-mono text-xs text-amber-500">{b.bat_batchno}</td>
                      <td className={`text-center text-xs font-bold ${isExpired ? 'text-red-500' : 'text-slate-400'}`}>
                        {new Date(b.bat_expiry).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                      </td>
                      <td className="text-center font-black text-white">{b.bat_qty}</td>
                      <td className="text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                          isExpired ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'
                        }`}>
                          {isExpired ? 'Expired' : 'Live'}
                        </span>
                      </td>
                      <td className="text-center">
                        <button className="text-slate-600 hover:text-white transition-colors">
                          <History className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="card bg-amber-600 shadow-amber-500/20 border-amber-500">
             <h2 className="text-[10px] font-black uppercase tracking-widest text-amber-100 mb-6 drop-shadow-sm">Total Value Exposed</h2>
             <div className="flex justify-between items-baseline border-b border-amber-500/30 pb-4">
                <span className="text-white font-mono text-2xl font-black">₹45,200.00</span>
             </div>
             <p className="text-[9px] text-amber-100/70 mt-3 leading-relaxed">
               Estimated loss due to expiries and damage. Prepare credit notes for recovery.
             </p>
          </div>

          <div className="card space-y-4">
             <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Segregation</h3>
             <button className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 text-left transition-all group">
                <div>
                   <div className="text-xs font-bold text-white group-hover:text-red-400">Mark as Damaged</div>
                   <div className="text-[10px] text-slate-500">Separate from sale stock</div>
                </div>
                <Ban className="w-4 h-4 text-slate-700 group-hover:text-red-500" />
             </button>
             <button className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-left transition-all group">
                <div>
                   <div className="text-xs font-bold text-white group-hover:text-blue-400">Generate Return</div>
                   <div className="text-[10px] text-slate-500">Bulk return to manufacturer</div>
                </div>
                <History className="w-4 h-4 text-slate-700 group-hover:text-blue-500" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
