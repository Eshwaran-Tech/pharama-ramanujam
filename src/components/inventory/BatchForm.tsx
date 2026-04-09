'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Save, X, Warehouse, Calendar, 
  Package, DollarSign, ChevronLeft, Loader2, AlertCircle 
} from 'lucide-react';
import Link from 'next/link';

const batchSchema = z.object({
  prod_code: z.coerce.number().min(1, 'Product is required'),
  bat_batchno: z.string().min(1, 'Batch number is required'),
  bat_expiry: z.string().min(1, 'Expiry date is required'),
  bat_mrp: z.coerce.number().min(0, 'MRP is required'),
  bat_salerate: z.coerce.number().min(0, 'Sale rate is required'),
  bat_purrate: z.coerce.number().min(0, 'Purchase rate is required'),
  bat_qty: z.coerce.number().min(0, 'Initial quantity is required'),
  bat_companyid: z.coerce.number().default(1),
});

type BatchFormValues = z.infer<typeof batchSchema>;

export default function BatchForm({ onSave, initialData }: { onSave?: () => void, initialData?: any }) {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const router = useRouter();
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BatchFormValues>({
    resolver: zodResolver(batchSchema) as any,
    defaultValues: initialData || {
      bat_companyid: 1,
      bat_qty: 0,
    },
  });

  useEffect(() => {
    fetchProducts();
    if (initialData) {
      Object.entries(initialData).forEach(([key, value]) => {
        setValue(key as any, value);
      });
    }
  }, [initialData]);

  const fetchProducts = async () => {
    const { data } = await supabase.from('product_master').select('prod_code, prod_name, prod_pack').order('prod_name');
    if (data) setProducts(data);
  };

  const onSubmit = async (values: BatchFormValues) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('batch_master')
        .upsert(initialData?.bat_batchid ? { ...values, bat_batchid: initialData.bat_batchid } : values);

      if (error) throw error;
      if (onSave) onSave();
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <div className="page-header">
        <div>
          <Link href="/inventory" className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1 hover:text-blue-500">
            <ChevronLeft className="w-3 h-3" />
            Back to Inventory
          </Link>
          <h1 className="flex items-center gap-3">
            <Warehouse className="w-8 h-8 text-amber-500" />
            {initialData?.bat_batchid ? 'Edit Batch' : 'Add New Batch Stock'}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/inventory" className="btn btn-secondary">
            Cancel
          </Link>
          <button 
            onClick={handleSubmit(onSubmit)} 
            disabled={loading}
            className="btn btn-primary bg-amber-600 hover:bg-amber-700 shadow-amber-500/20"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Batch
            <span className="kbd ml-1">F10</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Stock Details</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="input-label">Select Product</label>
                <select 
                  className={`input ${errors.prod_code ? 'border-red-500' : ''}`}
                  {...register('prod_code')}
                >
                  <option value="">Choose a product...</option>
                  {products.map(p => (
                    <option key={p.prod_code} value={p.prod_code}>
                      {p.prod_name} ({p.prod_pack})
                    </option>
                  ))}
                </select>
                {errors.prod_code && <p className="text-red-500 text-[10px] mt-1">{errors.prod_code.message}</p>}
              </div>

              <div>
                <label className="input-label">Batch Number</label>
                <input 
                  className={`input font-mono uppercase ${errors.bat_batchno ? 'border-red-500' : ''}`}
                  placeholder="e.g. B22091"
                  {...register('bat_batchno')} 
                />
                {errors.bat_batchno && <p className="text-red-500 text-[10px] mt-1">{errors.bat_batchno.message}</p>}
              </div>

              <div>
                <label className="input-label">Expiry Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="date"
                    className="input pl-10"
                    {...register('bat_expiry')} 
                  />
                </div>
              </div>

              <div>
                <label className="input-label">Quantity in Hand (Base Units)</label>
                <input type="number" className="input text-lg font-bold" {...register('bat_qty')} />
              </div>

              <div>
                <label className="input-label">Company ID</label>
                <input type="number" className="input" {...register('bat_companyid')} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Pricing & Rates</div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="input-label">MRP (₹)</label>
                <input type="number" step="0.01" className="input text-center text-white font-bold" {...register('bat_mrp')} />
              </div>
              <div>
                <label className="input-label">Sale Rate (₹)</label>
                <input type="number" step="0.01" className="input text-center text-emerald-400 font-bold" {...register('bat_salerate')} />
              </div>
              <div>
                <label className="input-label">Pur. Rate (₹)</label>
                <input type="number" step="0.01" className="input text-center text-amber-400 font-bold" {...register('bat_purrate')} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="card bg-amber-500/5 border-amber-500/20">
            <div className="flex gap-3">
              <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-white mb-1">Batch Management</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-4">
                  Batches are the most critical part of pharmaceutical billing. Ensure batch numbers and expiry dates are exactly as printed on the packaging for **NRx Compliance** and **FEFO** billing.
                </p>
                <ul className="space-y-2 text-[10px] text-slate-500">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-500" />
                    FEFO: First Expiry First Out
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-500" />
                    Stock is tracked in **Base Units** (Strips/Bottles)
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
