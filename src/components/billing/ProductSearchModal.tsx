'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Search, X, Package, Calendar, AlertCircle, Loader2 } from 'lucide-react';

interface ProductSearchModalProps {
  onSelect: (product: any, batch: any) => void;
  onClose: () => void;
}

export default function ProductSearchModal({ onSelect, onClose }: ProductSearchModalProps) {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const supabase = createClient();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const delayDebounce = setTimeout(() => {
      if (search.length >= 2) {
        performSearch();
      }
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  const performSearch = async () => {
    setLoading(true);
    // Search products and their batches (FEFO)
    const { data, error } = await supabase
      .from('product_master')
      .select(`
        prod_code,
        prod_name,
        prod_pack,
        prod_base_ratio,
        tax_master (tax_vat, tax_cgst, tax_sgst),
        batch_master (
          bat_batchid,
          bat_batchno,
          bat_expiry,
          bat_qty,
          bat_mrp,
          bat_salerate,
          bat_purrate
        )
      `)
      .ilike('prod_name', `%${search}%`)
      .limit(10);

    if (data) {
      // Flatten for easier selection but keep batch hierarchy
      setResults(data);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-[#1a1f2e] border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden animate-scale-in flex flex-col max-h-[80vh]">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#1a1f2e]">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-blue-500" />
            Product Search (F1)
          </h3>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-4 bg-slate-900/50">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              ref={inputRef}
              className="w-full bg-[#0a0e1a] border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-white text-lg outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
              placeholder="Search by Product Name, Code, or Barcode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-20 text-center text-slate-500 italic">
              {search.length < 2 ? 'Type at least 2 characters to search...' : 'No products found matching your search.'}
            </div>
          ) : (
            <div className="space-y-2">
              {results.map((product) => (
                <div key={product.prod_code} className="p-4 rounded-xl border border-slate-800 bg-[#1a1f2e] hover:border-slate-600 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{product.prod_name}</h4>
                      <div className="flex gap-3 text-xs text-slate-500 mt-1">
                        <span className="flex items-center gap-1 font-mono bg-slate-800 px-1.5 py-0.5 rounded uppercase">
                          Code: {product.prod_code}
                        </span>
                        <span>Pack: {product.prod_pack}</span>
                        <span>Ratio: 1:{product.prod_base_ratio}</span>
                      </div>
                    </div>
                    {product.batch_master?.length === 0 && (
                      <span className="badge badge-danger">Out of Stock</span>
                    )}
                  </div>

                  {/* Batch Selection (FEFO) */}
                  <div className="grid grid-cols-1 gap-2">
                    {product.batch_master
                      ?.sort((a: any, b: any) => new Date(a.bat_expiry).getTime() - new Date(b.bat_expiry).getTime())
                      .map((batch: any) => {
                        const isExpired = new Date(batch.bat_expiry) < new Date();
                        const isNearExpiry = new Date(batch.bat_expiry) < new Date(new Date().setMonth(new Date().getMonth() + 3));
                        
                        return (
                          <button
                            key={batch.bat_batchid}
                            onClick={() => onSelect(product, batch)}
                            className="flex items-center justify-between p-3 rounded-xl border border-slate-800/50 bg-slate-900/30 hover:bg-blue-600/10 hover:border-blue-500/50 group transition-all"
                          >
                            <div className="flex items-center gap-6">
                              <div className="w-24">
                                <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-0.5">Batch</div>
                                <div className="font-mono text-sm font-bold text-amber-500 group-hover:text-blue-400">{batch.bat_batchno}</div>
                              </div>
                              <div className="w-24">
                                <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-0.5">Expiry</div>
                                <div className={`text-sm font-bold ${isExpired ? 'text-red-500' : isNearExpiry ? 'text-orange-500' : 'text-slate-300'}`}>
                                  {new Date(batch.bat_expiry).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                                </div>
                              </div>
                              <div className="w-20">
                                <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-0.5">Stock</div>
                                <div className={`text-sm font-bold ${batch.bat_qty === 0 ? 'text-red-500' : 'text-white'}`}>{batch.bat_qty}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <div className="text-[10px] text-slate-500 uppercase font-black mb-0.5">Sale Rate</div>
                                <div className="text-base font-black text-emerald-400">₹{batch.bat_salerate.toFixed(2)}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-[10px] text-slate-500 uppercase font-black mb-0.5">MRP</div>
                                <div className="text-sm font-bold text-slate-400">₹{batch.bat_mrp.toFixed(2)}</div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 bg-slate-900 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><AlertCircle className="w-3 h-3" /> FEFO Sorting Active</span>
            <span className="flex items-center gap-1"><Package className="w-3 h-3" /> Multi-unit Rates Displayed</span>
          </div>
          <span className="font-mono">ESC: Close Search</span>
        </div>
      </div>
    </div>
  );
}
