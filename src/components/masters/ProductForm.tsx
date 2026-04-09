'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Save, X, Package, ShieldCheck, 
  Trash2, AlertCircle, ChevronLeft, Loader2 
} from 'lucide-react';
import Link from 'next/link';

const productSchema = z.object({
  prod_code: z.coerce.number().min(1, 'Product code is required'),
  prod_name: z.string().min(3, 'Product name must be at least 3 characters'),
  prod_drugname: z.string().optional(),
  prod_mfrcode: z.coerce.number().optional().nullable(),
  prod_catcode: z.coerce.number().optional().nullable(),
  prod_pack: z.string().min(1, 'Pack size is required (e.g. 10s, 15ML)'),
  prod_hsncode: z.string().optional(),
  prod_uom: z.string().default('Box'),
  prod_base_ratio: z.coerce.number().min(1).default(1),
  prod_scheduletype: z.string().optional(),
  is_nrx: z.boolean().default(false),
  min_stock: z.coerce.number().default(0),
  max_stock: z.coerce.number().default(0),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function ProductForm({ prod_code }: { prod_code?: number }) {
  const [loading, setLoading] = useState(false);
  const [manufacturers, setManufacturers] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const router = useRouter();
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      is_nrx: false,
      prod_base_ratio: 1,
      prod_uom: 'Box',
    },
  });

  const isNrx = watch('is_nrx');

  useEffect(() => {
    fetchMasters();
    if (prod_code) {
      fetchProduct();
    }
  }, [prod_code]);

  const fetchMasters = async () => {
    const [mfr, cat] = await Promise.all([
      supabase.from('mfr_master').select('*').order('mfr_name'),
      supabase.from('category_master').select('*').order('cat_name'),
    ]);
    if (mfr.data) setManufacturers(mfr.data);
    if (cat.data) setCategories(cat.data);
  };

  const fetchProduct = async () => {
    const { data, error } = await supabase
      .from('product_master')
      .select('*')
      .eq('prod_code', prod_code)
      .single();
    
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        setValue(key as any, value);
      });
    }
  };

  const onSubmit = async (values: ProductFormValues) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('product_master')
        .upsert(values as any); // Type cast for upsert

      if (error) throw error;
      router.push('/masters/products');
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
          <Link href="/masters/products" className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1 hover:text-blue-500">
            <ChevronLeft className="w-3 h-3" />
            Back to Products
          </Link>
          <h1 className="flex items-center gap-3">
            <Package className="w-8 h-8 text-blue-500" />
            {prod_code ? 'Edit Product' : 'Add New Product'}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/masters/products" className="btn btn-secondary">
            Cancel
          </Link>
          <button 
            onClick={handleSubmit(onSubmit)} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Product
            <span className="kbd ml-1">F10</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Basic Information</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="input-label">Product Code</label>
                <input 
                  type="number" 
                  className={`input ${errors.prod_code ? 'border-red-500' : ''}`}
                  {...register('prod_code')} 
                />
                {errors.prod_code && <p className="text-red-500 text-[10px] mt-1">{errors.prod_code.message}</p>}
              </div>
              <div className="col-span-2">
                <label className="input-label">Product Name</label>
                <input 
                  className={`input ${errors.prod_name ? 'border-red-500' : ''}`}
                  placeholder="e.g. PAN-40 TABLET"
                  {...register('prod_name')} 
                />
                {errors.prod_name && <p className="text-red-500 text-[10px] mt-1">{errors.prod_name.message}</p>}
              </div>
              <div className="col-span-2">
                <label className="input-label">Drug / Technical Name</label>
                <input 
                  className="input"
                  placeholder="e.g. Pantoprazole 40mg"
                  {...register('prod_drugname')} 
                />
              </div>
              <div>
                <label className="input-label">Manufacturer</label>
                <select className="input" {...register('prod_mfrcode')}>
                  <option value="">Select Manufacturer</option>
                  {manufacturers.map(m => (
                    <option key={m.mfr_code} value={m.mfr_code}>{m.mfr_name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="input-label">Category</label>
                <select className="input" {...register('prod_catcode')}>
                  <option value="">Select Category</option>
                  {categories.map(c => (
                    <option key={c.cat_code} value={c.cat_code}>{c.cat_name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing & Units */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Units & Inventory</div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="input-label">Pack (e.g. 10x15, 10S, 100ML)</label>
                <input className="input" {...register('prod_pack')} />
              </div>
              <div>
                <label className="input-label">HSN Code</label>
                <input className="input" {...register('prod_hsncode')} />
              </div>
              <div>
                <label className="input-label">Base Unit (UOM)</label>
                <select className="input" {...register('prod_uom')}>
                  <option value="Box">Box</option>
                  <option value="Strip">Strip</option>
                  <option value="Bottle">Bottle</option>
                  <option value="Kit">Kit</option>
                </select>
              </div>
              <div>
                <label className="input-label">Base Ratio (Units per Pack)</label>
                <input type="number" className="input" {...register('prod_base_ratio')} />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          {/* Compliance */}
          <div className={`card ${isNrx ? 'border-red-500/50 bg-red-500/5' : ''}`}>
            <div className="card-header border-none mb-2">
              <div className="card-title flex items-center gap-2">
                <ShieldCheck className={isNrx ? 'text-red-500' : 'text-slate-500'} />
                Compliance
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/50 border border-slate-800">
                <div>
                  <div className="text-xs font-bold text-white">NRx (Narcotic)</div>
                  <div className="text-[10px] text-slate-500">Requires special validation</div>
                </div>
                <input 
                  type="checkbox" 
                  className="w-5 h-5 accent-red-500 cursor-pointer"
                  {...register('is_nrx')} 
                />
              </div>
              <div>
                <label className="input-label">Schedule Type</label>
                <select className="input" {...register('prod_scheduletype')}>
                  <option value="None">None</option>
                  <option value="Schedule H">Schedule H</option>
                  <option value="Schedule H1">Schedule H1</option>
                  <option value="Schedule G">Schedule G</option>
                  <option value="Schedule X">Schedule X</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stock Limits */}
          <div className="card">
            <div className="card-header border-none mb-2">
              <div className="card-title">Stock Limits</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="input-label">Min Stock</label>
                <input type="number" className="input text-center" {...register('min_stock')} />
              </div>
              <div>
                <label className="input-label">Max Stock</label>
                <input type="number" className="input text-center" {...register('max_stock')} />
              </div>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10 flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-500 shrink-0" />
              <p className="text-[10px] text-slate-400">
                System will generate re-order alerts when stock falls below Min Stock.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
