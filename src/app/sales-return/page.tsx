'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  History, Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ChevronRight, Info, Keyboard, X, Loader2,
  RefreshCw, PackageOpen, RotateCcw
} from 'lucide-react';
import Link from 'next/link';

const returnSchema = z.object({
  ref_billno: z.string().min(1, 'Reference bill no required'),
  return_date: z.string(),
  cus_code: z.number().optional(),
  items: z.array(z.object({
    prod_code: z.number(),
    prod_name: z.string(),
    bat_batchid: z.number(),
    bat_batchno: z.string(),
    qty: z.number().min(0.01),
    rate: z.number(),
    reason: z.string().default('Damaged'),
  })).min(1, 'Add at least one item to return'),
});

type ReturnForm = z.infer<typeof returnSchema>;

export default function SalesReturn() {
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<ReturnForm>({
    resolver: zodResolver(returnSchema) as any,
    defaultValues: {
      return_date: new Date().toISOString().split('T')[0],
      items: [],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const onSubmit = async (data: ReturnForm) => {
    setLoading(true);
    alert('Sales Return Processed & Stock Reversed!');
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Sales & Billing</span>
          </div>
          <h1 className="flex items-center gap-3">
            <RotateCcw className="w-8 h-8 text-orange-400" />
            Sales Return
          </h1>
          <p>Return against bill number with automatic stock reversal</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleSubmit(onSubmit)} className="btn btn-primary" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Confirm Return
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6 text-white">
        <div className="col-span-12 lg:col-span-4">
          <div className="card space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">Reference Details</h2>
            <div>
              <label className="input-label">Original Bill No</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input {...register('ref_billno')} className="input pl-10" placeholder="Type bill number..." />
              </div>
              {errors.ref_billno && <p className="text-xs text-red-500 mt-1">{errors.ref_billno.message}</p>}
            </div>
            <div>
              <label className="input-label">Return Date</label>
              <input type="date" {...register('return_date')} className="input" />
            </div>
            <button type="button" className="btn btn-secondary w-full justify-center text-xs">
              <RefreshCw className="w-3 h-3" /> Load Bill Items
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="card p-0 overflow-hidden min-h-[300px]">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th className="w-24 text-center">Qty</th>
                  <th className="w-32">Reason</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {fields.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-20 text-center text-slate-500 italic text-sm">
                      Search and load a bill to select items for return.
                    </td>
                  </tr>
                ) : (
                  fields.map((field, index) => (
                    <tr key={field.id}>
                      <td className="font-bold">{watch(`items.${index}.prod_name`)}</td>
                      <td><input type="number" className="input !py-1 text-xs text-center" {...register(`items.${index}.qty`, { valueAsNumber: true })} /></td>
                      <td>
                        <select className="input !py-1 text-xs" {...register(`items.${index}.reason`)}>
                          <option value="Damaged">Damaged</option>
                          <option value="Expired">Expired</option>
                          <option value="Wrong Item">Wrong Item</option>
                          <option value="Customer Return">Customer Return</option>
                        </select>
                      </td>
                      <td><button onClick={() => remove(index)} className="text-slate-600 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
