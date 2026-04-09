'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Plus, Search, Edit2, Trash2, Warehouse, 
  ChevronRight, Filter, Download, AlertTriangle, Calendar
} from 'lucide-react';
import Link from 'next/link';

export default function BatchMaster() {
  const [batches, setBatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('batch_master')
      .select(`
        *,
        product_master (prod_name, prod_pack)
      `)
      .order('created_at', { ascending: false });

    if (data) setBatches(data);
    setLoading(false);
  };

  const filteredBatches = batches.filter(b => 
    b.product_master?.prod_name.toLowerCase().includes(search.toLowerCase()) ||
    b.bat_batchno.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Inventory</span>
          </div>
          <h1 className="flex items-center gap-3">
            <Warehouse className="w-8 h-8 text-amber-500" />
            Batch-wise Inventory
          </h1>
          <p>Track stock levels, expiry dates, and pricing across all drug batches</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <Download className="w-4 h-4" />
            Stock Report
          </button>
          <Link href="/inventory/new" className="btn btn-primary bg-amber-600 hover:bg-amber-700 shadow-amber-500/20">
            <Plus className="w-4 h-4" />
            Add Batch Stock
          </Link>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              className="input pl-10"
              placeholder="Search by product name or batch number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Batch No</th>
              <th>Expiry</th>
              <th>MRP</th>
              <th>Sale Rate</th>
              <th>Current Stock</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Loading inventory...</span>
                  </div>
                </td>
              </tr>
            ) : filteredBatches.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-slate-500 italic">
                  No stock batches found. Add inventory to see it here.
                </td>
              </tr>
            ) : (
              filteredBatches.map((batch) => {
                const isExpiring = new Date(batch.bat_expiry) < new Date(new Date().setMonth(new Date().getMonth() + 3));
                return (
                  <tr key={batch.bat_batchid}>
                    <td>
                      <div className="font-semibold text-white">{batch.product_master?.prod_name}</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider">Pack: {batch.product_master?.prod_pack}</div>
                    </td>
                    <td className="font-mono text-xs font-bold text-amber-400">{batch.bat_batchno}</td>
                    <td>
                      <div className={`flex items-center gap-1.5 badge ${isExpiring ? 'badge-danger' : 'badge-info'}`}>
                        <Calendar className="w-3 h-3" />
                        {new Date(batch.bat_expiry).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="font-semibold">₹{batch.bat_mrp}</td>
                    <td className="font-semibold text-emerald-400">₹{batch.bat_salerate}</td>
                    <td>
                      <div className="flex flex-col">
                        <span className={`text-sm font-bold ${batch.bat_qty < 10 ? 'text-red-500' : 'text-white'}`}>
                          {batch.bat_qty}
                        </span>
                        <span className="text-[10px] text-slate-500 uppercase">Units</span>
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
