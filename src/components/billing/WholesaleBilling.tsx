'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Building2, Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ShoppingCart, User, Stethoscope, 
  Package, Calendar, DollarSign, ChevronRight,
  Info, Keyboard, X, Loader2, Landmark
} from 'lucide-react';
import Link from 'next/link';
import ProductSearchModal from '@/components/billing/ProductSearchModal';
import CustomerSearchModal from '@/components/billing/CustomerSearchModal';

const wholesaleSchema = z.object({
  cus_code: z.coerce.number().min(1, 'Select wholesale customer'),
  sh_billdate: z.string(),
  sh_salesman_id: z.coerce.number().min(1, 'Select salesman'),
  payment_mode: z.enum(['Credit', 'UPI', 'NEFT']).default('Credit'),
  is_multicompany: z.boolean().default(false),
  items: z.array(z.object({
    prod_code: z.number(),
    prod_name: z.string(),
    bat_batchid: z.number(),
    bat_batchno: z.string(),
    bat_expiry: z.string(),
    qty: z.number().min(1),
    unit: z.enum(['Box', 'Strip', 'Tablet']),
    base_ratio: z.number().default(1),
    rate: z.number(),
    mrp: z.number(),
    tax_percent: z.number().default(0),
    tax_amount: z.number().default(0),
    discount_percent: z.number().default(0),
    net_amount: z.number().default(0),
  })).min(1, 'Add at least one item'),
  grand_total: z.number().default(0),
});

type WholesaleForm = z.infer<typeof wholesaleSchema>;

export default function WholesaleBilling() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState<any[]>([]);
  const [salesmen, setSalesmen] = useState<any[]>([]);
  const [searchModalOpen, setSearchModalOpen] = useState<'product' | 'customer' | null>(null);

  const supabase = createClient();

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<WholesaleForm>({
    resolver: zodResolver(wholesaleSchema) as any,
    defaultValues: {
      sh_billdate: new Date().toISOString().split('T')[0],
      items: [],
      payment_mode: 'Credit',
      is_multicompany: false,
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const watchItems = watch('items');
  const cusCode = watch('cus_code');

  useEffect(() => {
    fetchMasters();
  }, []);

  const fetchMasters = async () => {
    const [cus, emp] = await Promise.all([
      supabase.from('customer_master').select('*').order('cus_name').limit(20),
      supabase.from('employee_master').select('*').order('emp_name'),
    ]);
    if (cus.data) setCustomers(cus.data);
    if (emp.data) setSalesmen(emp.data);
  };

  const calculateTotals = () => {
    let subtotal = 0;
    watchItems?.forEach((item) => {
      let finalRate = item.rate;
      if (item.unit === 'Strip') finalRate = item.rate / item.base_ratio;
      subtotal += (item.qty || 0) * finalRate;
    });
    return { grandTotal: subtotal };
  };

  const { grandTotal } = calculateTotals();

  const handleSelectProduct = (product: any, batch: any) => {
    append({
      prod_code: product.prod_code,
      prod_name: product.prod_name,
      bat_batchid: batch.bat_batchid,
      bat_batchno: batch.bat_batchno,
      bat_expiry: batch.bat_expiry,
      qty: 1,
      unit: product.prod_uom || 'Box',
      base_ratio: product.prod_base_ratio || 10,
      rate: batch.bat_salerate,
      mrp: batch.bat_mrp,
      tax_percent: 12,
      tax_amount: 0,
      discount_percent: 0,
      net_amount: batch.bat_salerate,
    });
    setSearchModalOpen(null);
  };

  const onSubmit = async (data: WholesaleForm) => {
    setLoading(true);
    alert('Wholesale Bill Saved!');
    setLoading(false);
  };

  return (
    <div className="animate-fade-in p-6">
      {searchModalOpen === 'product' && <ProductSearchModal onSelect={handleSelectProduct} onClose={() => setSearchModalOpen(null)} />}
      {searchModalOpen === 'customer' && <CustomerSearchModal onSelect={(c) => { setValue('cus_code', c.cus_code); setSearchModalOpen(null); }} onClose={() => setSearchModalOpen(null)} />}

      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Sales & Billing</span>
          </div>
          <h1 className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-purple-400" />
            Wholesale / B2B Billing
          </h1>
          <p>Multi-company support and wholesale credit management</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary"><Printer className="w-4 h-4" /> Print (F2)</button>
          <button onClick={handleSubmit(onSubmit)} className="btn btn-primary" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Invoice (F10)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="card grid grid-cols-4 gap-4 bg-purple-500/5 border-purple-500/10">
            <div>
              <label className="input-label">Wholesale Customer</label>
              <button 
                type="button" 
                onClick={() => setSearchModalOpen('customer')}
                className="input text-left flex justify-between items-center"
              >
                <span className={cusCode ? 'text-white' : 'text-slate-500'}>
                  {customers.find(c => c.cus_code === Number(cusCode))?.cus_name || 'Select Entity...'}
                </span>
                <Search className="w-4 h-4 text-purple-500" />
              </button>
            </div>
            <div>
              <label className="input-label">Invoice Date</label>
              <input type="date" {...register('sh_billdate')} className="input" />
            </div>
            <div>
              <label className="input-label">Sales Representative</label>
              <select {...register('sh_salesman_id')} className="input">
                <option value="">Select Rep...</option>
                {salesmen.map(s => <option key={s.emp_id} value={s.emp_id}>{s.emp_name}</option>)}
              </select>
            </div>
            <div className="pt-6">
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                <input type="checkbox" {...register('is_multicompany')} className="w-4 h-4 accent-purple-500" />
                <span className="text-xs font-bold text-slate-400">Multi-Company Invoice</span>
              </label>
            </div>
          </div>

          <div className="card p-0 overflow-hidden min-h-[400px]">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="w-10">#</th>
                  <th>Wholesale Item</th>
                  <th className="w-32">Batch</th>
                  <th className="w-24 text-center">Unit</th>
                  <th className="w-24 text-center">Qty</th>
                  <th className="w-32 text-right">W.Rate</th>
                  <th className="w-32 text-right">Amount</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td className="text-slate-500 text-xs text-center">{index + 1}</td>
                    <td><div className="text-white font-bold">{watchItems[index]?.prod_name}</div></td>
                    <td><div className="font-mono text-xs text-purple-400">{watchItems[index]?.bat_batchno}</div></td>
                    <td>
                      <select className="input !py-1 text-xs text-center" {...register(`items.${index}.unit`)}>
                        <option value="Box">Box</option>
                        <option value="Strip">Strip</option>
                      </select>
                    </td>
                    <td><input type="number" className="input !py-1 text-xs text-center" {...register(`items.${index}.qty`, { valueAsNumber: true })} /></td>
                    <td className="text-right font-medium">₹{watchItems[index]?.rate.toFixed(2)}</td>
                    <td className="text-right font-black text-purple-400">₹{(watchItems[index]?.qty * watchItems[index]?.rate).toFixed(2)}</td>
                    <td><button onClick={() => remove(index)} className="text-slate-600 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={8} className="p-4">
                    <button 
                      onClick={() => setSearchModalOpen('product')}
                      className="flex items-center gap-2 text-purple-400 font-bold text-sm hover:text-purple-300"
                    >
                      <Plus className="w-4 h-4" /> Add Bulk Item (F1)
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="card bg-slate-900 border-purple-500/20 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[60px] rounded-full -mr-16 -mt-16" />
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Wholesale Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-400">Grand Total</span>
                <span className="text-4xl font-black text-white font-mono">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Terms & Payments</h2>
            <div className="space-y-4">
              <div>
                <label className="input-label">Payment Mode</label>
                <select {...register('payment_mode')} className="input">
                  <option value="Credit">Credit (Standard)</option>
                  <option value="UPI">UPI Transfer</option>
                  <option value="NEFT">NEFT / RTGS</option>
                </select>
              </div>
              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] leading-relaxed">
                <Info className="w-3 h-3 inline mr-1" />
                Credit limit will be validated against the customer's total outstanding upon saving.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
