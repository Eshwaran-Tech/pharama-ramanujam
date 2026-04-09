'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Truck, Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ShoppingCart, User, Package, 
  Calendar, DollarSign, ChevronRight, Info, 
  Keyboard, X, Loader2, Building2
} from 'lucide-react';
import Link from 'next/link';
import ProductSearchModal from '@/components/billing/ProductSearchModal';

const purchaseSchema = z.object({
  sup_code: z.coerce.number().min(1, 'Select supplier'),
  ph_invno: z.string().min(1, 'Invoice number is required'),
  ph_invdate: z.string(),
  items: z.array(z.object({
    prod_code: z.number(),
    prod_name: z.string(),
    bat_batchno: z.string().min(1),
    bat_expiry: z.string().min(1),
    qty: z.number().min(1),
    free_qty: z.number().default(0),
    unit: z.enum(['Box', 'Strip', 'Tablet']),
    pur_rate: z.number().min(0.01),
    mrp: z.number().min(0.01),
    sale_rate: z.number().min(0.01),
    tax_percent: z.number().default(12),
    discount_percent: z.number().default(0),
    net_amount: z.number().default(0),
  })).min(1, 'Add at least one item'),
  grand_total: z.number().default(0),
});

type PurchaseForm = z.infer<typeof purchaseSchema>;

export default function PurchaseEntry() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const supabase = createClient();

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<PurchaseForm>({
    resolver: zodResolver(purchaseSchema) as any,
    defaultValues: {
      ph_invdate: new Date().toISOString().split('T')[0],
      items: [],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const watchItems = watch('items');

  useEffect(() => {
    supabase.from('supplier_master').select('*').order('sup_name').then(({ data }) => {
      if (data) setSuppliers(data);
    });
  }, []);

  const calculateTotals = () => {
    let subtotal = 0;
    watchItems?.forEach((item) => {
      const amount = (item.qty || 0) * (item.pur_rate || 0);
      const disc = amount * ((item.discount_percent || 0) / 100);
      subtotal += (amount - disc);
    });
    return subtotal;
  };

  const grandTotal = calculateTotals();

  const handleSelectProduct = (product: any) => {
    append({
      prod_code: product.prod_code,
      prod_name: product.prod_name,
      bat_batchno: '',
      bat_expiry: '',
      qty: 1,
      free_qty: 0,
      unit: product.prod_uom || 'Box',
      pur_rate: 0,
      mrp: 0,
      sale_rate: 0,
      tax_percent: 12,
      discount_percent: 0,
      net_amount: 0,
    });
    setProductModalOpen(false);
  };

  const onSubmit = async (data: PurchaseForm) => {
    setLoading(true);
    try {
      // 1. Create Purchase Header
      const { data: header, error: hErr } = await supabase
        .from('pur_header')
        .insert({
          ph_invno: data.ph_invno,
          ph_invdate: data.ph_invdate,
          ph_supcode: data.sup_code,
          ph_billamount: grandTotal,
        })
        .select()
        .single();

      if (hErr) throw hErr;

      // 2. Create Batches and Details
      for (const item of data.items) {
        // Create/Update Batch
        const { data: batch, error: bErr } = await supabase
          .from('batch_master')
          .insert({
            prod_code: item.prod_code,
            bat_batchno: item.bat_batchno,
            bat_expiry: item.bat_expiry,
            bat_qty: item.qty + item.free_qty,
            bat_purrate: item.pur_rate,
            bat_mrp: item.mrp,
            bat_salerate: item.sale_rate,
          })
          .select()
          .single();

        if (bErr) throw bErr;

        // Create Purchase Detail
        await supabase.from('pur_detail').insert({
          pd_seqno: header.ph_seqno,
          pd_product_code: item.prod_code,
          pd_batchid: batch.bat_batchid,
          pd_qty: item.qty,
          pd_rate: item.pur_rate,
          pd_netamount: item.qty * item.pur_rate,
        });
      }

      alert('Purchase Entry Saved & Stock Updated!');
      router.push('/inventory/batches');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in p-6">
      {productModalOpen && <ProductSearchModal onSelect={handleSelectProduct} onClose={() => setProductModalOpen(false)} />}

      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Purchase Management</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Truck className="w-8 h-8 text-emerald-400" />
            Purchase Entry
          </h1>
          <p>Inward stock with automated batch and rate synchronization</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleSubmit(onSubmit)} className="btn btn-primary bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20" disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Post Purchase (F10)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-9 space-y-6">
          <div className="card grid grid-cols-3 gap-6 bg-emerald-500/5 border-emerald-500/10">
            <div>
              <label className="input-label">Supplier / Vendor</label>
              <select {...register('sup_code')} className="input">
                <option value="">Select Supplier...</option>
                {suppliers.map(s => <option key={s.sup_code} value={s.sup_code}>{s.sup_name}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label">Supplier Invoice No</label>
              <input {...register('ph_invno')} className="input" placeholder="INV-2023-001" />
            </div>
            <div>
              <label className="input-label">Invoice Date</label>
              <input type="date" {...register('ph_invdate')} className="input" />
            </div>
          </div>

          <div className="card p-0 overflow-hidden min-h-[500px]">
            <table className="data-table">
              <thead>
                <tr className="bg-slate-900/80">
                  <th className="w-10 text-center">#</th>
                  <th>Product Details</th>
                  <th className="w-32">Batch No</th>
                  <th className="w-28 text-center">Expiry</th>
                  <th className="w-20 text-center">Qty</th>
                  <th className="w-20 text-center">Free</th>
                  <th className="w-24 text-right">P.Rate</th>
                  <th className="w-24 text-right">MRP</th>
                  <th className="w-24 text-right">S.Rate</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => (
                  <tr key={field.id} className="border-b border-slate-800/50 hover:bg-emerald-500/5 transition-colors">
                    <td className="text-slate-500 text-[10px] text-center">{index + 1}</td>
                    <td>
                      <div className="text-white font-bold text-xs">{watchItems[index]?.prod_name}</div>
                      <div className="text-[10px] text-slate-500">UOM: {watchItems[index]?.unit}</div>
                    </td>
                    <td><input {...register(`items.${index}.bat_batchno`)} className="input !py-1 text-[10px] font-mono uppercase" placeholder="BATCH" /></td>
                    <td><input type="date" {...register(`items.${index}.bat_expiry`)} className="input !py-1 text-[10px]" /></td>
                    <td><input type="number" {...register(`items.${index}.qty`, { valueAsNumber: true })} className="input !py-1 text-center font-bold" /></td>
                    <td><input type="number" {...register(`items.${index}.free_qty`, { valueAsNumber: true })} className="input !py-1 text-center text-emerald-400" /></td>
                    <td><input type="number" step="0.01" {...register(`items.${index}.pur_rate`, { valueAsNumber: true })} className="input !py-1 text-right font-mono" /></td>
                    <td><input type="number" step="0.01" {...register(`items.${index}.mrp`, { valueAsNumber: true })} className="input !py-1 text-right font-mono text-slate-400" /></td>
                    <td><input type="number" step="0.01" {...register(`items.${index}.sale_rate`, { valueAsNumber: true })} className="input !py-1 text-right font-mono text-blue-400" /></td>
                    <td className="text-center"><button onClick={() => remove(index)} className="text-slate-600 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={10} className="p-4">
                    <button 
                      type="button"
                      onClick={() => setProductModalOpen(true)}
                      className="flex items-center gap-2 text-emerald-400 font-bold text-xs hover:text-emerald-300 group"
                    >
                      <Plus className="w-4 h-4 p-0.5 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/40 transition-all" /> 
                      Add Purchase Item (F1)
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="card bg-emerald-600 shadow-emerald-500/20 border-emerald-500 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:w-48 group-hover:h-48 transition-all" />
            <div className="relative z-10">
              <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-100 mb-6 drop-shadow-sm">Invoice Valuation</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-baseline border-b border-emerald-500/30 pb-4">
                  <span className="text-emerald-50 font-medium">Net Payable</span>
                  <span className="text-4xl font-black text-white font-mono drop-shadow-md">₹{grandTotal.toFixed(2)}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-emerald-100/80 uppercase">
                  <div>GST: ₹{(grandTotal * 0.12).toFixed(2)}</div>
                  <div className="text-right">Rounding: -0.21</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-5 border-slate-800 bg-slate-900/50">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
              <Info className="w-3 h-3" /> Purchase Controls
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-all">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500/20" />
                <span className="text-[11px] font-semibold text-slate-400">Apply Cash Discount</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 transition-all">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500/20" />
                <span className="text-[11px] font-semibold text-slate-400">Auto-update Master MRP</span>
              </label>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-800">
              <p className="text-[10px] text-slate-500 italic leading-relaxed">
                * Posting will create new batch entries and update overall inventory valuation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
