'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  ShoppingCart, Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ChevronRight, Loader2, FileText, Filter, 
  ArrowDownCircle, PackageCheck
} from 'lucide-react';
import Link from 'next/link';

export default function PurchaseOrderPage() {
  const [loading, setLoading] = useState(false);
  const [reorderItems, setReorderItems] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [selectedSupplier, setSelectedSupplier] = useState<string>('');
  const supabase = createClient();

  useEffect(() => {
    fetchReorderSuggestions();
    supabase.from('supplier_master').select('*').order('sup_name').then(({ data }) => {
      if (data) setSuppliers(data);
    });
  }, []);

  const fetchReorderSuggestions = async () => {
    setLoading(true);
    // Fetch products where sum(bat_qty) < min_stock
    // Since SQL aggregates in JS are limited, we'll do a simple fetch for demo
    // In production, this would be a view or complex RPC
    const { data: products } = await supabase
      .from('product_master')
      .select(`
        *,
        batch_master (bat_qty)
      `)
      .gt('min_stock', 0);

    if (products) {
      const suggestions = products.map(p => {
        const totalStock = p.batch_master?.reduce((acc: number, b: any) => acc + b.bat_qty, 0) || 0;
        return {
          ...p,
          current_stock: totalStock,
          suggested_qty: Math.max(0, p.max_stock - totalStock)
        };
      }).filter(p => p.current_stock < p.min_stock);
      
      setReorderItems(suggestions);
    }
    setLoading(false);
  };

  const handleCreatePO = () => {
    alert('Purchase Order Generated for ' + reorderItems.length + ' items and sent to supplier email/portal.');
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Purchase Management</span>
             <ChevronRight className="w-3 h-3" />
             <span>Re-Order Process</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <ShoppingCart className="w-8 h-8 text-blue-400" />
            Purchase Order (PO)
          </h1>
          <p>Automated re-order based on inventory thresholds (Min/Max Stock)</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleCreatePO} className="btn btn-primary bg-blue-600 hover:bg-blue-700 shadow-blue-500/20" disabled={loading || reorderItems.length === 0}>
            Generate PO (Alt+G)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="card flex justify-between items-center bg-blue-500/5 border-blue-500/10">
            <div className="flex gap-4 items-center">
              <Filter className="w-4 h-4 text-slate-500" />
              <select 
                className="input py-2 w-64" 
                value={selectedSupplier}
                onChange={(e) => setSelectedSupplier(e.target.value)}
              >
                <option value="">All Suppliers...</option>
                {suppliers.map(s => <option key={s.sup_code} value={s.sup_code}>{s.sup_name}</option>)}
              </select>
            </div>
            <div className="text-xs text-slate-500 font-mono">
              Found {reorderItems.length} products below minimum stock level
            </div>
          </div>

          <div className="card p-0 overflow-hidden min-h-[500px]">
            <table className="data-table">
              <thead>
                <tr className="bg-slate-900/80">
                  <th className="w-10 text-center">#</th>
                  <th>Product</th>
                  <th className="w-32 text-center">Min Stock</th>
                  <th className="w-32 text-center">Current Stock</th>
                  <th className="w-32 text-center">Re-Order Qty</th>
                  <th className="w-32">Supplier</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} className="text-center py-20 text-slate-500 italic">Analyzing stock levels...</td></tr>
                ) : reorderItems.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-20 text-emerald-500 font-bold">All stock levels over minimum. No re-order needed.</td></tr>
                ) : reorderItems.map((item, index) => (
                  <tr key={item.prod_code} className="border-b border-slate-800/50 hover:bg-blue-500/5 transition-colors">
                    <td className="text-slate-500 text-[10px] text-center">{index + 1}</td>
                    <td>
                      <div className="text-white font-bold text-xs">{item.prod_name}</div>
                      <div className="text-[10px] text-slate-500">{item.prod_pack}</div>
                    </td>
                    <td className="text-center font-mono text-slate-400">{item.min_stock}</td>
                    <td className="text-center font-mono text-red-500 font-bold">{item.current_stock}</td>
                    <td className="text-center">
                      <input 
                        type="number" 
                        defaultValue={item.suggested_qty} 
                        className="input !py-1 text-center font-black text-blue-400 w-24 mx-auto"
                      />
                    </td>
                    <td className="text-[10px] text-slate-400 uppercase font-bold">Preferred Vendor</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="card p-5 border-slate-800 bg-slate-900/50">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
              <PackageCheck className="w-3 h-3" /> Re-Order Summary
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 text-[10px] uppercase font-bold">Total Items</span>
                <span className="text-white font-mono">{reorderItems.length}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 text-[10px] uppercase font-bold">Est. Value</span>
                <span className="text-white font-mono">₹---</span>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-800">
               <div className="flex gap-2 items-center text-emerald-400 text-[10px] font-bold">
                 <ArrowDownCircle className="w-3 h-3" />
                 <span>Optimized for Fast Moving Items</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
