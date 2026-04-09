'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Search, X, User, MapPin, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';

interface CustomerSearchModalProps {
  onSelect: (customer: any) => void;
  onClose: () => void;
}

export default function CustomerSearchModal({ onSelect, onClose }: CustomerSearchModalProps) {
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
    const { data, error } = await supabase
      .from('customer_master')
      .select('*')
      .or(`cus_name.ilike.%${search}%,cus_mobile.ilike.%${search}%,cus_place.ilike.%${search}%`)
      .limit(10);

    if (data) setResults(data);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-[#1a1f2e] border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-scale-in flex flex-col max-h-[80vh]">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#1a1f2e]">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-purple-500" />
            Customer Lookup (F1)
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
              className="w-full bg-[#0a0e1a] border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-white text-lg outline-none focus:border-purple-500 transition-all placeholder:text-slate-600"
              placeholder="Search by Name, Mobile, or Area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Loader2 className="w-5 h-5 text-purple-500 animate-spin" />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {results.length === 0 ? (
            <div className="py-20 text-center text-slate-500 italic">
              {search.length < 2 ? 'Enter customer name or phone...' : 'No customers found.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {results.map((customer) => (
                <button
                  key={customer.cus_code}
                  onClick={() => onSelect(customer)}
                  className="flex items-center justify-between p-4 rounded-xl border border-slate-800 bg-[#1a1f2e] hover:border-purple-500/50 hover:bg-purple-600/5 group text-left transition-all"
                >
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors uppercase">
                        {customer.cus_name}
                      </div>
                      <div className="flex gap-4 mt-1">
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="w-3 h-3" /> {customer.cus_place || 'No Location'}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500">
                          <CreditCard className="w-3 h-3" /> Limit: ₹{customer.cus_credit_limit.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {customer.cus_is_nrx && (
                      <span className="badge badge-purple px-1.5 py-0.5 text-[9px]">NRx Approved</span>
                    )}
                    <div className="text-xs font-mono font-bold text-slate-400">#{customer.cus_code}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 bg-slate-900 border-t border-slate-800 text-[10px] text-slate-500 text-center">
          ESC: Cancel • ENTER: Select
        </div>
      </div>
    </div>
  );
}
