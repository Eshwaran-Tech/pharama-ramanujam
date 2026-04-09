'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Save, X, Truck, Building, 
  MapPin, Phone, Hash, ChevronLeft, Loader2 
} from 'lucide-react';
import Link from 'next/link';

const supplierSchema = z.object({
  sup_code: z.coerce.number().min(1, 'Supplier code is required'),
  sup_name: z.string().min(3, 'Supplier name must be at least 3 characters'),
  sup_address: z.string().optional(),
  sup_mobile: z.string().optional(),
  sup_gstno: z.string().optional(),
  sup_shortname: z.string().min(1, 'Short name is required (for re-order)'),
});

type SupplierFormValues = z.infer<typeof supplierSchema>;

export default function SupplierForm({ sup_code }: { sup_code?: number }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema) as any,
  });

  useEffect(() => {
    if (sup_code) {
      fetchSupplier();
    }
  }, [sup_code]);

  const fetchSupplier = async () => {
    const { data, error } = await supabase
      .from('supplier_master')
      .select('*')
      .eq('sup_code', sup_code)
      .single();
    
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        setValue(key as any, value);
      });
    }
  };

  const onSubmit = async (values: SupplierFormValues) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('supplier_master')
        .upsert(values);

      if (error) throw error;
      router.push('/masters/suppliers');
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
          <Link href="/masters/suppliers" className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1 hover:text-blue-500">
            <ChevronLeft className="w-3 h-3" />
            Back to Suppliers
          </Link>
          <h1 className="flex items-center gap-3">
            <Truck className="w-8 h-8 text-emerald-500" />
            {sup_code ? 'Edit Supplier' : 'Add New Supplier'}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/masters/suppliers" className="btn btn-secondary">
            Cancel
          </Link>
          <button 
            onClick={handleSubmit(onSubmit)} 
            disabled={loading}
            className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Supplier
            <span className="kbd ml-1">F10</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Supplier Profile</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="input-label">Supplier Code</label>
                <input 
                  type="number" 
                  className={`input ${errors.sup_code ? 'border-red-500' : ''}`}
                  {...register('sup_code')} 
                />
                {errors.sup_code && <p className="text-red-500 text-[10px] mt-1">{errors.sup_code.message}</p>}
              </div>
              <div>
                <label className="input-label">Short Name (for reports)</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    className={`input pl-10 ${errors.sup_shortname ? 'border-red-500' : ''}`}
                    placeholder="e.g. AP-CHENNAI"
                    {...register('sup_shortname')} 
                  />
                </div>
              </div>
              <div className="col-span-2">
                <label className="input-label">Agency / Manufacturer Name</label>
                <input 
                  className={`input ${errors.sup_name ? 'border-red-500' : ''}`}
                  placeholder="e.g. AB ENTERPRISES"
                  {...register('sup_name')} 
                />
                {errors.sup_name && <p className="text-red-500 text-[10px] mt-1">{errors.sup_name.message}</p>}
              </div>
              <div className="col-span-2">
                <label className="input-label">Office Address</label>
                <textarea 
                  className="input min-h-[80px]"
                  placeholder="No, Street, Landmark..."
                  {...register('sup_address')} 
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          {/* Contact & Taxation */}
          <div className="card">
            <div className="card-header border-none mb-2">
              <div className="card-title flex items-center gap-2">
                <Building className="w-5 h-5 text-slate-500" />
                Connectivity
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Contact Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input className="input pl-10" {...register('sup_mobile')} />
                </div>
              </div>
              <div>
                <label className="input-label">GSTIN</label>
                <input className="input font-mono uppercase" placeholder="33AAAAA0000A1Z5" {...register('sup_gstno')} />
              </div>
            </div>
            <div className="mt-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-2">Re-Order Alerts</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Re-order processing uses the **Short Name** for quick identification in the purchase generation screen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
