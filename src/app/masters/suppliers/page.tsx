'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Plus, Search, Edit2, Trash2, Truck, 
  ChevronRight, Filter, Download, MapPin, Phone
} from 'lucide-react';
import Link from 'next/link';

export default function SupplierMaster() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('supplier_master')
      .select('*')
      .order('sup_name');

    if (data) setSuppliers(data);
    setLoading(false);
  };

  const filteredSuppliers = suppliers.filter(s => 
    s.sup_name.toLowerCase().includes(search.toLowerCase()) ||
    s.sup_code.toString().includes(search) ||
    s.sup_shortname?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Masters</span>
          </div>
          <h1 className="flex items-center gap-3">
            <Truck className="w-8 h-8 text-emerald-500" />
            Supplier Master
          </h1>
          <p>Manage pharmaceutical distributors, agencies, and manufacturers</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link href="/masters/suppliers/new" className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20">
            <Plus className="w-4 h-4" />
            Add Supplier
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
              placeholder="Search by name, code or short name..."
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
              <th>Code</th>
              <th>Supplier Name</th>
              <th>Short Name</th>
              <th>GST Number</th>
              <th>Contact</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Loading suppliers...</span>
                  </div>
                </td>
              </tr>
            ) : filteredSuppliers.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-500 italic">
                  No suppliers found. Add your first supplier to get started.
                </td>
              </tr>
            ) : (
              filteredSuppliers.map((sup) => (
                <tr key={sup.sup_code}>
                  <td className="font-mono text-xs font-bold text-slate-400">{sup.sup_code}</td>
                  <td>
                    <div className="font-semibold text-white">{sup.sup_name}</div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                      <MapPin className="w-3 h-3" />
                      {sup.sup_address?.substring(0, 30)}...
                    </div>
                  </td>
                  <td><span className="badge badge-info">{sup.sup_shortname || 'N/A'}</span></td>
                  <td className="font-mono text-xs uppercase">{sup.sup_gstno || 'UNREGISTERED'}</td>
                  <td>
                    <div className="flex items-center gap-1.5 text-xs">
                      <Phone className="w-3 h-3 text-slate-500" />
                      {sup.sup_mobile || 'N/A'}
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
