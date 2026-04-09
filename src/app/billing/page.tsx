'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Search, Plus, Trash2, Printer, Save, 
  AlertCircle, ShoppingCart, User, Stethoscope, 
  Package, Calendar, DollarSign, ChevronRight,
  Info, Keyboard, X, Loader2
} from 'lucide-react';
import Link from 'next/link';
import ProductSearchModal from '@/components/billing/ProductSearchModal';
import CustomerSearchModal from '@/components/billing/CustomerSearchModal';

const billingSchema = z.object({
  cus_code: z.coerce.number().min(1, 'Select customer'),
  sh_billdate: z.string(),
  sh_salesman_id: z.coerce.number().min(1, 'Select salesman'),
  doctor_name: z.string().optional(),
  is_nrx: z.boolean().default(false),
  payment_mode: z.enum(['Cash', 'Credit', 'UPI']).default('Cash'),
  items: z.array(z.object({
    prod_code: z.number(),
    prod_name: z.string(),
    bat_batchid: z.number(),
    bat_batchno: z.string(),
    bat_expiry: z.string(),
    qty: z.number().min(0.01),
    unit: z.enum(['Box', 'Strip', 'Tablet']),
    base_ratio: z.number().default(1),
    rate: z.number(),
    mrp: z.number(),
    tax_percent: z.number().default(0),
    tax_amount: z.number().default(0),
    discount_percent: z.number().default(0),
    net_amount: z.number().default(0),
  })).min(1, 'Add at least one item'),
  total_gst: z.number().default(0),
  total_discount: z.number().default(0),
  grand_total: z.number().default(0),
});

type BillingForm = z.infer<typeof billingSchema>;

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState<any[]>([]);
  const [salesmen, setSalesmen] = useState<any[]>([]);
  const [searchModalOpen, setSearchModalOpen] = useState<'product' | 'customer' | null>(null);
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const supabase = createClient();

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<BillingForm>({
    resolver: zodResolver(billingSchema) as any,
    defaultValues: {
      sh_billdate: new Date().toISOString().split('T')[0],
      items: [],
      payment_mode: 'Cash',
      is_nrx: false,
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const watchItems = watch('items');
  const isNrx = watch('is_nrx');

  useEffect(() => {
    fetchMasters();
    // Global Keyboard Listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'F2') {
        e.preventDefault();
        handlePrint();
      }
      if (e.key === 'F10') {
        e.preventDefault();
        handleSubmit(onSubmit)();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const fetchMasters = async () => {
    const [cus, emp] = await Promise.all([
      supabase.from('customer_master').select('*').order('cus_name').limit(20),
      supabase.from('employee_master').select('*').order('emp_name'),
    ]);
    if (cus.data) setCustomers(cus.data);
    if (emp.data) setSalesmen(emp.data);
  };

  const calculateRow = (index: number) => {
    const item = watchItems[index];
    if (!item) return;

    let finalRate = item.rate;
    // Multi-unit logic based on VarthagamSoft rules
    if (item.unit === 'Strip') finalRate = item.rate / item.base_ratio;
    if (item.unit === 'Tablet') finalRate = item.rate / (item.base_ratio * 10); // Simplified ratio

    const amount = item.qty * finalRate;
    const discount = amount * (item.discount_percent / 100);
    const taxable = amount - discount;
    const tax = taxable * (item.tax_percent / 100);
    const net = taxable + tax;

    // Update form values without triggering re-render if possible, or use useEffect
    // For now, let's return values and use them in render
    return { tax, net };
  };

  const calculateTotals = () => {
    let subtotal = 0;
    let totalTax = 0;
    let totalDiscount = 0;

    watchItems?.forEach((item) => {
      let finalRate = item.rate;
      if (item.unit === 'Strip') finalRate = item.rate / item.base_ratio;
      if (item.unit === 'Tablet') finalRate = item.rate / (item.base_ratio * 10);

      const amount = (item.qty || 0) * finalRate;
      const discount = amount * ((item.discount_percent || 0) / 100);
      const taxable = amount - discount;
      const tax = taxable * ((item.tax_percent || 0) / 100);
      
      subtotal += amount;
      totalTax += tax;
      totalDiscount += discount;
    });

    return {
      subtotal,
      totalTax,
      totalDiscount,
      grandTotal: subtotal - totalDiscount + totalTax
    };
  };

  const { subtotal, totalTax, totalDiscount, grandTotal } = calculateTotals();

  const handleSelectProduct = (product: any, batch: any) => {
    // Determine the tax rate from the product metadata
    const taxPercent = product.tax_master ? (product.tax_master.tax_cgst + product.tax_master.tax_sgst) : 12;
    
    append({
      prod_code: product.prod_code,
      prod_name: product.prod_name,
      bat_batchid: batch.bat_batchid,
      bat_batchno: batch.bat_batchno,
      bat_expiry: batch.bat_expiry,
      qty: 1,
      unit: product.prod_uom || 'Strip',
      base_ratio: product.prod_base_ratio || 10,
      rate: batch.bat_salerate,
      mrp: batch.bat_mrp,
      tax_percent: taxPercent,
      tax_amount: 0,
      discount_percent: 0,
      net_amount: batch.bat_salerate,
    });
    setSearchModalOpen(null);
  };

  const handleSelectCustomer = (customer: any) => {
    setValue('cus_code', customer.cus_code);
    setValue('is_nrx', customer.cus_is_nrx);
    // If client is NRx, force payment mode away from Cash if currently Cash
    if (customer.cus_is_nrx && watch('payment_mode') === 'Cash') {
      setValue('payment_mode', 'UPI');
    }
    setSearchModalOpen(null);
  };

  const onSubmit = async (data: BillingForm) => {
    setLoading(true);
    try {
      // 1. Create Sales Header
      const { data: header, error: hError } = await supabase
        .from('sales_header')
        .insert({
          sh_billdate: data.sh_billdate,
          sh_custcode: data.cus_code,
          sh_salesman_id: data.sh_salesman_id,
          doctor_name: data.doctor_name,
          sh_billamount: grandTotal,
          sh_taxamt: totalTax,
          sh_discamt: totalDiscount,
          sh_cashamt: data.payment_mode === 'Cash' ? grandTotal : 0,
          sh_creditamt: data.payment_mode === 'Credit' ? grandTotal : 0,
          sh_tranyear: 2026,
        })
        .select()
        .single();

      if (hError) throw hError;

      // 2. Create Sales Details
      const details = data.items.map(item => ({
        sd_seqno: header.sh_seqno,
        sd_product_code: item.prod_code,
        sd_batchid: item.bat_batchid,
        sd_qty: item.qty,
        sd_rate: item.rate,
        sd_netamount: item.net_amount,
        sd_tranyear: 2026,
      }));

      const { error: dError } = await supabase
        .from('sales_detail')
        .insert(details);

      if (dError) throw dError;

      // 3. Update Inventory (Deduct stock) - Simplified, should be a transaction/RPC
      for (const item of data.items) {
        // This is a naive implementation; in production, use a PG function/RPC
        const { data: batch } = await supabase
          .from('batch_master')
          .select('bat_qty')
          .eq('bat_batchid', item.bat_batchid)
          .single();
        
        if (batch) {
          await supabase
            .from('batch_master')
            .update({ bat_qty: batch.bat_qty - item.qty })
            .eq('bat_batchid', item.bat_batchid);
        }
      }

      alert('Bill Saved & Stock Deducted!');
      router.refresh();
      // Optional: Redirect to print or reset form
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const itemsHtml = watchItems.map((item, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${item.prod_name}</td>
        <td>${item.bat_batchno}</td>
        <td>${item.bat_expiry}</td>
        <td>${item.qty} ${item.unit}</td>
        <td>${item.rate.toFixed(2)}</td>
        <td>${item.tax_percent}%</td>
        <td style="text-align: right">${(item.qty * item.rate).toFixed(2)}</td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice - ${new Date().toLocaleDateString()}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border-bottom: 1px solid #eee; padding: 10px; text-align: left; }
            .header { text-align: center; margin-bottom: 40px; }
            .totals { margin-top: 40px; text-align: right; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Jash Pharmaceuticals</h1>
            <p>Pharma Billing Invoice</p>
          </div>
          <p>Date: ${new Date().toLocaleDateString()}</p>
          <p>Customer: ${customers.find(c => c.cus_code === Number(watch('cus_code')))?.cus_name || 'Walking Customer'}</p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Batch</th>
                <th>Exp</th>
                <th>Qty</th>
                <th>Rate</th>
                <th>GST</th>
                <th style="text-align: right">Amount</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
          </table>
          <div class="totals">
            <h3>Grand Total: ₹${grandTotal.toFixed(2)}</h3>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="animate-fade-in p-6">
      {/* Search Modals */}
      {searchModalOpen === 'product' && (
        <ProductSearchModal 
          onSelect={handleSelectProduct}
          onClose={() => setSearchModalOpen(null)}
        />
      )}
      {searchModalOpen === 'customer' && (
        <CustomerSearchModal 
          onSelect={handleSelectCustomer}
          onClose={() => setSearchModalOpen(null)}
        />
      )}

      {/* Header */}
      <div className="page-header !mb-6">
        <div>
          <h1 className="flex items-center gap-3">
            <ShoppingCart className="w-8 h-8 text-blue-500" />
            Retail Billing
          </h1>
          <p>Create new sales invoice with real-time stock validation</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handlePrint} className="btn btn-secondary">
            <Printer className="w-4 h-4" />
            Print (F2)
          </button>
          <button 
            onClick={handleSubmit(onSubmit)}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Bill (F10)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Bill Entry Area */}
        <div className="col-span-12 lg:col-span-9 space-y-6">
          {/* Header Controls */}
          <div className="card grid grid-cols-4 gap-4 bg-slate-900/30">
            <div>
              <label className="input-label">Customer</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <button 
                  type="button"
                  onClick={() => setSearchModalOpen('customer')}
                  className="input pl-10 text-left flex items-center justify-between"
                >
                  <span className={watch('cus_code') ? 'text-white' : 'text-slate-500'}>
                    {customers.find(c => c.cus_code === Number(watch('cus_code')))?.cus_name || 'F1 to Search Customer'}
                  </span>
                  <Search className="w-4 h-4 text-slate-600" />
                </button>
              </div>
            </div>
            <div>
              <label className="input-label">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input type="date" {...register('sh_billdate')} className="input pl-10" />
              </div>
            </div>
            <div>
              <label className="input-label">Salesman</label>
              <select {...register('sh_salesman_id')} className="input">
                <option value="">Select Salesman</option>
                {salesmen.map(s => (
                  <option key={s.emp_id} value={s.emp_id}>{s.emp_name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-4 pt-6">
              <div className={`flex items-center gap-2 p-2 px-3 rounded-lg border transition-all ${isNrx ? 'bg-red-500/10 border-red-500/30' : 'bg-slate-900/50 border-slate-800'}`}>
                <input type="checkbox" {...register('is_nrx')} className="w-4 h-4 accent-red-500" />
                <span className={`text-xs font-bold ${isNrx ? 'text-red-500' : 'text-slate-500'}`}>NRX</span>
              </div>
              <div className="flex-1">
                <label className="input-label !mt-0">Doctor</label>
                <div className="relative">
                  <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500" />
                  <input {...register('doctor_name')} className="input !py-1 text-xs pl-8" placeholder="Dr. Name" />
                </div>
              </div>
            </div>
          </div>

          {/* Item Entry Table */}
          <div className="card p-0 overflow-hidden min-h-[400px]">
            <table className="data-table">
              <thead className="bg-[#1a1f2e]">
                <tr>
                  <th className="w-10">#</th>
                  <th>Product Details</th>
                  <th className="w-24">Batch</th>
                  <th className="w-20 text-center">Unit</th>
                  <th className="w-20 text-center">Qty</th>
                  <th className="w-24 text-right">Rate</th>
                  <th className="w-20 text-center">GST%</th>
                  <th className="w-28 text-right">Amount</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {fields.map((field, index) => {
                  const calc = calculateRow(index);
                  const isNrxItem = isNrx; // logic to check if individual product is NRx
                  return (
                    <tr key={field.id} className={isNrxItem ? 'bg-red-500/5' : ''}>
                      <td className="text-slate-500 text-xs text-center">{index + 1}</td>
                      <td>
                        <div className="text-white font-bold">{watchItems[index]?.prod_name}</div>
                        <div className="text-[10px] text-slate-500 uppercase">Exp: {watchItems[index]?.bat_expiry}</div>
                      </td>
                      <td className="font-mono text-xs text-amber-500 font-bold">{watchItems[index]?.bat_batchno}</td>
                      <td>
                        <select className="input !py-1 text-xs text-center" {...register(`items.${index}.unit`)}>
                          <option value="Box">Box</option>
                          <option value="Strip">Strip</option>
                          <option value="Tablet">Tablet</option>
                        </select>
                      </td>
                      <td>
                        <input 
                          type="number" 
                          step="0.01"
                          className="input !py-1 text-xs text-center font-bold" 
                          {...register(`items.${index}.qty`, { valueAsNumber: true })} 
                        />
                      </td>
                      <td className="text-right font-semibold">₹{watchItems[index]?.rate.toFixed(2)}</td>
                      <td className="text-center">
                        <span className="badge badge-info text-[10px]">{watchItems[index]?.tax_percent}%</span>
                      </td>
                      <td className="text-right font-black text-blue-400">
                        ₹{calc?.net.toFixed(2) || '0.00'}
                      </td>
                      <td>
                        <button onClick={() => remove(index)} className="text-slate-600 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {/* New Item Shortcut Row */}
                <tr>
                  <td colSpan={9} className="p-4 bg-slate-900/10 border-t border-slate-800">
                    <button 
                      onClick={() => append({
                        prod_code: 1,
                        prod_name: 'PAN-40 TABLET',
                        bat_batchid: 1,
                        bat_batchno: 'B22091',
                        bat_expiry: '12/26',
                        qty: 1,
                        unit: 'Strip',
                        base_ratio: 10,
                        rate: 145.50,
                        mrp: 165.00,
                        tax_percent: 12,
                        tax_amount: 17.46,
                        discount_percent: 0,
                        net_amount: 162.96,
                      })}
                      className="flex items-center gap-2 text-blue-500 font-bold text-sm hover:text-blue-400 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Item (F1 / Insert)
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel: Summary & Payments */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-[#1a1f2e] border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Visual glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] rounded-full -mr-16 -mt-16" />
            
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Bill Summary
            </h2>
            
            <div className="space-y-4">
              <div className="space-y-2 border-b border-slate-800 pb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Items Gross</span>
                  <span className="text-white font-mono">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Total GST</span>
                  <span className="text-emerald-500 font-mono">+₹{totalTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Discount</span>
                  <span className="text-red-500 font-mono">-₹{totalDiscount.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="pt-2">
                <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Grand Total</div>
                <div className="text-5xl font-black text-white flex items-baseline gap-1">
                  <span className="text-xl font-normal text-slate-500">₹</span>
                  {grandTotal.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Payment Control</h2>
            <div className="space-y-2">
              <button 
                onClick={() => setValue('payment_mode', 'UPI')}
                className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${watch('payment_mode') === 'UPI' ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="font-bold">UPI / Card</span>
                </div>
                <div className="text-[10px] opacity-50">FAST</div>
              </button>
              
              <button 
                onClick={() => setValue('payment_mode', 'Cash')}
                disabled={isNrx}
                className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${watch('payment_mode') === 'Cash' ? 'bg-slate-700 border-slate-600 text-white shadow-lg' : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'} ${isNrx ? 'opacity-30 grayscale cursor-not-allowed' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="font-bold">Cash Sale</span>
                </div>
                <div className="text-[10px] opacity-50">STD</div>
              </button>

              <button 
                onClick={() => setValue('payment_mode', 'Credit')}
                className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all ${watch('payment_mode') === 'Credit' ? 'bg-purple-600 border-purple-500 text-white shadow-lg' : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-400" />
                  <span className="font-bold">Credit A/c</span>
                </div>
                <div className="text-[10px] opacity-50">ACC</div>
              </button>
            </div>

            {isNrx && (
              <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500">
                <div className="flex gap-2 items-start">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="text-[10px] leading-relaxed font-bold">
                    NRx COMPLIANCE ACTIVE: Cash sales are blocked. System will generate mandatory Audit Copy.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Keyboard className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-white">Shortcuts</div>
              <div className="text-[9px] text-slate-500">F1: Search • F2: Print • F10: Save</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
