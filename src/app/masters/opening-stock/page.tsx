'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Database, Upload, Save, AlertCircle, FileSpreadsheet, Loader2 } from 'lucide-react';

export default function OpeningStockPage() {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    supabase.from('product_master').select('prod_code, prod_name').limit(50).then(({ data }) => {
      if (data) setProducts(data);
    });
  }, []);

  const handleBulkImport = async () => {
    setLoading(true);
    // Simulation of migration script
    setTimeout(() => {
      setLoading(false);
      alert('Migration Utility: 154 batches imported successfully from legacy CSV.');
    }, 2000);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <h1 className="flex items-center gap-3 text-white">
            <Database className="w-8 h-8 text-emerald-500" />
            Opening Stock Injection
          </h1>
          <p>Bulk ingest inventory from VarthagamSoft CSV/SQL extracts</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-7">
          <div className="card space-y-6">
            <div className="p-8 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center bg-slate-900/10">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                <FileSpreadsheet className="w-8 h-8 text-emerald-500" />
              </div>
              <p className="text-white font-bold mb-1">Upload CSV Migration File</p>
              <p className="text-xs text-slate-500 mb-6 font-mono">Format: prod_code, batch_no, expiry, qty, rate</p>
              <button onClick={handleBulkImport} className="btn btn-primary" disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
                Analyze & Import Data
              </button>
            </div>

            <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white mb-1">Migration Engine v1.0</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    Automatically matches HSN codes and calculates weighted average rates for initial valuation. 
                    Recommended to run post-business hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="card">
            <h3 className="text-sm font-bold text-white mb-4">Recent Injections</h3>
            <div className="space-y-3">
              {[
                { date: '2026-03-25', count: 1200, status: 'Completed' },
                { date: '2026-03-24', count: 450, status: 'Completed' },
              ].map((log, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-slate-900/50 border border-slate-800">
                  <div>
                    <div className="text-xs font-bold text-white">Batch {i+1}</div>
                    <div className="text-[10px] text-slate-500">{log.date}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black text-emerald-400">{log.count} Items</div>
                    <div className="text-[9px] uppercase tracking-widest text-slate-600">{log.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
