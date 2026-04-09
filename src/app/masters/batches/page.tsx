'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Package, Search, Plus, Filter, ArrowUpDown, 
  Trash2, Edit, Save, X, Calendar, DollarSign
} from 'lucide-react';
import BatchForm from '@/components/inventory/BatchForm';

export default function BatchesPage() {
  const [batches, setBatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<any>(null);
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
        product_master (prod_name)
      `)
      .order('bat_batchid', { ascending: false });
    
    if (data) setBatches(data);
    setLoading(false);
  };

  const handleEdit = (batch: any) => {
    setEditingBatch(batch);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this batch?')) return;
    const { error } = await supabase.from('batch_master').delete().eq('bat_batchid', id);
    if (!error) fetchBatches();
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <h1 className="flex items-center gap-3">
            <Package className="w-8 h-8 text-amber-500" />
            Batch Master
          </h1>
          <p>Manage batch-wise inventory, expiry, and rates</p>
        </div>
        <button onClick={() => { setEditingBatch(null); setIsFormOpen(true); }} className="btn btn-primary">
          <Plus className="w-4 h-4" /> Add Batch
        </button>
      </div>

      <div className="card mt-6">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input className="input pl-10" placeholder="Search batch number or product..." />
          </div>
          <div className="flex gap-2">
            <button className="btn btn-secondary !py-1.5 text-xs"><Filter className="w-3 h-3" /> Filter</button>
            <button className="btn btn-secondary !py-1.5 text-xs"><ArrowUpDown className="w-3 h-3" /> Sort</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Batch No</th>
                <th className="text-center">Expiry</th>
                <th className="text-right">Stock</th>
                <th className="text-right">MRP</th>
                <th className="text-right">Sale Rate</th>
                <th className="w-20 text-center">Status</th>
                <th className="w-24 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} className="text-center py-20 text-slate-500">Loading batches...</td></tr>
              ) : batches.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-20 text-slate-500 italic">No batches found. Add your first batch to start tracking inventory.</td></tr>
              ) : (
                batches.map((batch) => (
                  <tr key={batch.bat_batchid}>
                    <td>
                      <div className="text-white font-bold">{batch.product_master?.prod_name}</div>
                      <div className="text-[10px] text-slate-500">ID: {batch.bat_batchid}</div>
                    </td>
                    <td className="font-mono text-xs text-amber-500 font-bold">{batch.bat_batchno}</td>
                    <td className="text-center font-mono text-xs">
                      {new Date(batch.bat_expiry).toLocaleDateString('en-GB', { month: '2-digit', year: '2-digit' })}
                    </td>
                    <td className="text-right font-black text-blue-400">{batch.bat_qty}</td>
                    <td className="text-right tracking-tighter">₹{batch.bat_mrp.toFixed(2)}</td>
                    <td className="text-right tracking-tighter">₹{batch.bat_salerate.toFixed(2)}</td>
                    <td className="text-center">
                      <span className={`badge ${batch.bat_qty > 0 ? 'badge-success' : 'badge-danger'}`}>
                        {batch.bat_qty > 0 ? 'In Stock' : 'Out'}
                      </span>
                    </td>
                    <td className="text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEdit(batch)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(batch.bat_batchid)} className="p-2 hover:bg-red-500/10 rounded-lg text-slate-600 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-[#1a1f2e] border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl relative overflow-hidden animate-scale-in">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-500" />
                {editingBatch ? 'Edit Batch' : 'New Batch Entry'}
              </h3>
              <button onClick={() => setIsFormOpen(false)} className="text-slate-500 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
              <BatchForm 
                onSave={() => { setIsFormOpen(false); fetchBatches(); }} 
                initialData={editingBatch}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
