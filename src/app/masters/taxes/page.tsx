'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Percent, ShieldCheck, Plus, Trash2, Edit, Save, X, Info } from 'lucide-react';

export default function TaxesPage() {
  const [taxes, setTaxes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTax, setEditingTax] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    fetchTaxes();
  }, []);

  const fetchTaxes = async () => {
    setLoading(true);
    const { data } = await supabase.from('tax_master').select('*').order('tax_code');
    if (data) setTaxes(data);
    setLoading(false);
  };

  const handleSave = async (e: any) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const taxData = {
      tax_name: formData.get('tax_name'),
      tax_cgst: Number(formData.get('tax_cgst')),
      tax_sgst: Number(formData.get('tax_sgst')),
      tax_igst: Number(formData.get('tax_igst')),
    };

    if (editingTax) {
      await supabase.from('tax_master').update(taxData).eq('tax_code', editingTax.tax_code);
    } else {
      await supabase.from('tax_master').insert(taxData);
    }
    setIsFormOpen(false);
    fetchTaxes();
  };

  return (
    <div className="animate-fade-in p-6 text-white">
      <div className="page-header">
        <div>
          <h1 className="flex items-center gap-3">
            <Percent className="w-8 h-8 text-blue-400" />
            Tax & HSN Master
          </h1>
          <p>Configure GST slabs and taxation rules</p>
        </div>
        <button onClick={() => { setEditingTax(null); setIsFormOpen(true); }} className="btn btn-primary">
          <Plus className="w-4 h-4" /> Add Tax Slab
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6 mt-6">
        <div className="col-span-12 lg:col-span-8">
          <div className="card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Slab Name</th>
                  <th className="text-center">CGST%</th>
                  <th className="text-center">SGST%</th>
                  <th className="text-center">IGST%</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {taxes.map(tax => (
                  <tr key={tax.tax_code}>
                    <td className="font-bold">{tax.tax_name}</td>
                    <td className="text-center">{tax.tax_cgst}%</td>
                    <td className="text-center">{tax.tax_sgst}%</td>
                    <td className="text-center">{tax.tax_igst}%</td>
                    <td className="text-right">
                      <button onClick={() => { setEditingTax(tax); setIsFormOpen(true); }} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><Edit className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4">
          <div className="card bg-blue-500/5 border-blue-500/20">
            <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              GST Compliance
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              These slabs are used across Product Master and Billing. Ensure rates match current regulatory standards for pharmaceutical supplies (Standard 12% / 18% for Life Saving).
            </p>
          </div>
        </div>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="card w-full max-w-md animate-scale-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">{editingTax ? 'Edit Slab' : 'New Tax Slab'}</h3>
              <button type="button" onClick={() => setIsFormOpen(false)}><X className="w-6 h-6 text-slate-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Slab Name</label>
                <input name="tax_name" defaultValue={editingTax?.tax_name} className="input" placeholder="e.g. GST 12%" required />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="input-label">CGST%</label>
                  <input name="tax_cgst" type="number" step="0.01" defaultValue={editingTax?.tax_cgst} className="input" required />
                </div>
                <div>
                  <label className="input-label">SGST%</label>
                  <input name="tax_sgst" type="number" step="0.01" defaultValue={editingTax?.tax_sgst} className="input" required />
                </div>
                <div>
                  <label className="input-label">IGST%</label>
                  <input name="tax_igst" type="number" step="0.01" defaultValue={editingTax?.tax_igst} className="input" required />
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-full justify-center mt-4">Save Configuration</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
