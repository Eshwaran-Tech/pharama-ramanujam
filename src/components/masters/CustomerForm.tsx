'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Save, X, Users, ShieldCheck, 
  MapPin, Phone, CreditCard, ChevronLeft, Loader2 
} from 'lucide-react';
import Link from 'next/link';

const customerSchema = z.object({
  cus_code: z.coerce.number().min(1, 'Customer code is required'),
  cus_name: z.string().min(3, 'Customer name must be at least 3 characters'),
  cus_address: z.string().optional(),
  cus_place: z.string().min(1, 'Place is required'),
  cus_mobile: z.string().optional(),
  cus_gstno: z.string().optional(),
  cus_credit_limit: z.coerce.number().default(0),
  cus_is_nrx: z.boolean().default(false),
  cus_strip_only: z.boolean().default(false),
  cus_areacode: z.coerce.number().optional().nullable(),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

export default function CustomerForm({ cus_code }: { cus_code?: number }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema) as any,
    defaultValues: {
      cus_is_nrx: false,
      cus_strip_only: false,
      cus_credit_limit: 0,
    },
  });

  const isNrx = watch('cus_is_nrx');

  useEffect(() => {
    if (cus_code) {
      fetchCustomer();
    }
  }, [cus_code]);

  const fetchCustomer = async () => {
    const { data, error } = await supabase
      .from('customer_master')
      .select('*')
      .eq('cus_code', cus_code)
      .single();
    
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        setValue(key as any, value);
      });
    }
  };

  const onSubmit = async (values: CustomerFormValues) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('customer_master')
        .upsert(values);

      if (error) throw error;
      router.push('/masters/customers');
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
          <Link href="/masters/customers" className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1 hover:text-blue-500">
            <ChevronLeft className="w-3 h-3" />
            Back to Customers
          </Link>
          <h1 className="flex items-center gap-3">
            <Users className="w-8 h-8 text-purple-500" />
            {cus_code ? 'Edit Customer' : 'Add New Customer'}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/masters/customers" className="btn btn-secondary">
            Cancel
          </Link>
          <button 
            onClick={handleSubmit(onSubmit)} 
            disabled={loading}
            className="btn btn-primary bg-purple-600 hover:bg-purple-700 shadow-purple-500/20"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Customer
            <span className="kbd ml-1">F10</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Basic Profile</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="input-label">Customer Code</label>
                <input 
                  type="number" 
                  className={`input ${errors.cus_code ? 'border-red-500' : ''}`}
                  {...register('cus_code')} 
                />
                {errors.cus_code && <p className="text-red-500 text-[10px] mt-1">{errors.cus_code.message}</p>}
              </div>
              <div className="col-span-2">
                <label className="input-label">Customer / Store Name</label>
                <input 
                  className={`input ${errors.cus_name ? 'border-red-500' : ''}`}
                  placeholder="e.g. APOLLO PHARMACY - CHITLAPAKKAM"
                  {...register('cus_name')} 
                />
                {errors.cus_name && <p className="text-red-500 text-[10px] mt-1">{errors.cus_name.message}</p>}
              </div>
              <div className="col-span-2">
                <label className="input-label">Full Address</label>
                <textarea 
                  className="input min-h-[80px]"
                  placeholder="Street, Building, etc."
                  {...register('cus_address')} 
                />
              </div>
              <div>
                <label className="input-label">Place / Area</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input className="input pl-10" {...register('cus_place')} />
                </div>
                {errors.cus_place && <p className="text-red-500 text-[10px] mt-1">{errors.cus_place.message}</p>}
              </div>
              <div>
                <label className="input-label">Area Code</label>
                <input type="number" className="input" {...register('cus_areacode')} />
              </div>
            </div>
          </div>

          {/* Contact & Legal */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Contact & Taxation</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="input-label">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input className="input pl-10" {...register('cus_mobile')} />
                </div>
              </div>
              <div>
                <label className="input-label">GST Number</label>
                <input className="input font-mono uppercase" {...register('cus_gstno')} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          {/* Credit Control */}
          <div className="card border-blue-500/20 bg-blue-500/5">
            <div className="card-header border-none mb-2">
              <div className="card-title flex items-center gap-2 text-blue-400">
                <CreditCard className="w-5 h-5" />
                Credit Control
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Credit Limit (₹)</label>
                <input 
                  type="number" 
                  className="input text-lg font-bold text-blue-400 text-center bg-slate-900" 
                  {...register('cus_credit_limit')} 
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                <div>
                  <div className="text-xs font-bold text-white">Strip Only Billing</div>
                  <div className="text-[10px] text-slate-500">Retail restriction</div>
                </div>
                <input 
                  type="checkbox" 
                  className="w-5 h-5 accent-blue-500 cursor-pointer"
                  {...register('cus_strip_only')} 
                />
              </div>
            </div>
          </div>

          {/* Compliance */}
          <div className={`card ${isNrx ? 'border-purple-500/50 bg-purple-500/5' : ''}`}>
            <div className="card-header border-none mb-2">
              <div className="card-title flex items-center gap-2">
                <ShieldCheck className={isNrx ? 'text-purple-500' : 'text-slate-500'} />
                Compliance
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                <div>
                  <div className="text-xs font-bold text-white">NRx Approved</div>
                  <div className="text-[10px] text-slate-500">Allowed to buy narcotics</div>
                </div>
                <input 
                  type="checkbox" 
                  className="w-5 h-5 accent-purple-500 cursor-pointer"
                  {...register('cus_is_nrx')} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
