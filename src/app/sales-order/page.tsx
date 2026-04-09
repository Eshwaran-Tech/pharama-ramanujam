'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  FileText, Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ChevronRight, Info, Keyboard, X, Loader2,
  PackageOpen, ArrowRightLeft, ShoppingBag
} from 'lucide-react';
import Link from 'next/link';

const orderSchema = z.object({
  cus_code: z.coerce.number().min(1, 'Select customer'),
  order_date: z.string(),
  items: z.array(z.object({
    prod_code: z.number(),
    prod_name: z.string(),
    qty: z.number().min(1),
  })).min(1, 'Add at least one item'),
});

type OrderForm = z.infer<typeof orderSchema>;

export default function SalesOrder() {
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<OrderForm>({
    resolver: zodResolver(orderSchema) as any,
    defaultValues: {
      order_date: new Date().toISOString().split('T')[0],
      items: [],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const onSubmit = async (data: OrderForm) => {
    setLoading(true);
    alert('Sales Order Saved!');
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header text-white">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Sales & Billing</span>
          </div>
          <h1 className="flex items-center gap-3">
            <ShoppingBag className="w-8 h-8 text-emerald-400" />
            Sales Order (SO)
          </h1>
          <p>Create and manage customer purchase orders before billing</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleSubmit(onSubmit)} className="btn btn-primary" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-4">
          <div className="card space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500">Order Information</h2>
            <div>
              <label className="input-label">Customer</label>
              <select {...register('cus_code')} className="input">
                <option value="">Select Customer...</option>
                <option value="1">WALK-IN</option>
              </select>
            </div>
            <div>
              <label className="input-label">Order Date</label>
              <input type="date" {...register('order_date')} className="input" />
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="card p-0 overflow-hidden min-h-[300px]">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th className="w-32 text-center">Order Qty</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td className="font-bold text-white">{watch(`items.${index}.prod_name`)}</td>
                    <td><input type="number" className="input !py-1 text-xs text-center" {...register(`items.${index}.qty`, { valueAsNumber: true })} /></td>
                    <td><button onClick={() => remove(index)} className="text-slate-600 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={3} className="p-4">
                    <button 
                      onClick={() => append({ prod_code: 1, prod_name: 'New Product', qty: 1 })}
                      className="flex items-center gap-2 text-emerald-400 font-bold text-sm hover:text-emerald-300"
                    >
                      <Plus className="w-4 h-4" /> Add Item
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
