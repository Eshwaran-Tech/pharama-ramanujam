'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Truck, Search, Plus, Filter, ArrowUpDown, 
  Trash2, Edit, FileText, ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function PurchaseListPage() {
  const [purchases, setPurchases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchPurchases();
  }, []);

  const fetchPurchases = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('pur_header')
      .select(`
        *,
        supplier_master (sup_name)
      `)
      .order('ph_invdate', { ascending: false });
    
    if (data) setPurchases(data);
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Purchase</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Truck className="w-8 h-8 text-emerald-400" />
            Purchase History
          </h1>
          <p>Track inward invoices and supplier credit</p>
        </div>
        <Link href="/purchase/entry" className="btn btn-primary bg-emerald-600 hover:bg-emerald-700">
          <Plus className="w-4 h-4" /> New Purchase Entry
        </Link>
      </div>

      <div className="card mt-6">
        <div className="flex justify-between items-center mb-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input className="input pl-10" placeholder="Search invoice, supplier..." />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Invoice No</th>
                <th>Supplier</th>
                <th className="text-right">Bill Amount</th>
                <th className="w-24 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-20 text-slate-500">Loading purchases...</td></tr>
              ) : purchases.map((p) => (
                <tr key={p.ph_seqno}>
                  <td className="text-slate-400 font-mono text-xs">{new Date(p.ph_invdate).toLocaleDateString()}</td>
                  <td className="text-white font-bold">{p.ph_invno}</td>
                  <td>{p.supplier_master?.sup_name}</td>
                  <td className="text-right font-black text-emerald-400">₹{p.ph_billamount.toFixed(2)}</td>
                  <td className="text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                        <FileText className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
