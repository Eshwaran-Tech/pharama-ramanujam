'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Plus, Search, Edit2, Trash2, Package, 
  ChevronRight, Filter, Download, MoreHorizontal 
} from 'lucide-react';
import Link from 'next/link';

export default function ProductMaster() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('product_master')
      .select(`
        *,
        mfr_master (mfr_name),
        category_master (cat_name)
      `)
      .order('prod_name');

    if (data) setProducts(data);
    setLoading(false);
  };

  const filteredProducts = products.filter(p => 
    p.prod_name.toLowerCase().includes(search.toLowerCase()) ||
    p.prod_code.toString().includes(search) ||
    p.prod_drugname?.toLowerCase().includes(search.toLowerCase())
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
            <Package className="w-8 h-8 text-blue-500" />
            Product Master
          </h1>
          <p>Manage your pharmaceutical inventory and drug database</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link href="/masters/products/new" className="btn btn-primary">
            <Plus className="w-4 h-4" />
            Add Product
            <span className="kbd ml-1">F2</span>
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
              placeholder="Search by name, code or drug name..."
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
              <th>Product Name</th>
              <th>Manufacturer</th>
              <th>Pack</th>
              <th>HSN</th>
              <th>Type</th>
              <th>NRx</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Loading products...</span>
                  </div>
                </td>
              </tr>
            ) : filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-12 text-slate-500 italic">
                  No products found. Add your first product to get started.
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => (
                <tr key={product.prod_code}>
                  <td className="font-mono text-xs font-bold text-slate-400">{product.prod_code}</td>
                  <td>
                    <div className="font-semibold text-white">{product.prod_name}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">{product.prod_drugname}</div>
                  </td>
                  <td>{product.mfr_master?.mfr_name || 'N/A'}</td>
                  <td><span className="badge badge-info">{product.prod_pack}</span></td>
                  <td className="font-mono text-xs">{product.prod_hsncode}</td>
                  <td>{product.prod_scheduletype}</td>
                  <td>
                    {product.is_nrx ? (
                      <span className="badge badge-danger">NRx</span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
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
