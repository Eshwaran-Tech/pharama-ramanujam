'use client';

import { useState } from 'react';
import { 
  Settings, Shield, Printer, Database, 
  ChevronRight, Save, RefreshCcw, Bell,
  Lock, Eye, Edit3, Trash2, UserPlus,
  Monitor, ShoppingCart, Truck, Zap
} from 'lucide-react';

export default function AdminConfigPage() {
  const [activeTab, setActiveTab] = useState<'sales'|'purchase'|'it'|'print'>('sales');

  return (
    <div className="animate-fade-in p-6">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
             <span>Tools</span>
             <ChevronRight className="w-3 h-3" />
             <span>Admin Panel</span>
          </div>
          <h1 className="flex items-center gap-3 text-white">
            <Settings className="w-8 h-8 text-indigo-400" />
            System Configuration
          </h1>
          <p>Global ERP behavior overrides, transaction defaults, and security policies</p>
        </div>
        <div className="flex gap-3">
           <button className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20">
              <Save className="w-4 h-4 mr-2" /> Save Changes (F10)
           </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 mt-8">
        <div className="col-span-12 lg:col-span-3 space-y-2">
           {[
              { id: 'sales', label: 'Sales & Billing', icon: ShoppingCart },
              { id: 'purchase', label: 'Purchase & Stocks', icon: Truck },
              { id: 'print', label: 'Print Profiles', icon: Printer },
              { id: 'it', label: 'IT & Security', icon: Shield },
           ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between p-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${activeTab === tab.id ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-500/20' : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:border-slate-700'}`}
              >
                 <div className="flex items-center gap-3">
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                 </div>
                 {activeTab === tab.id && <ChevronRight className="w-4 h-4" />}
              </button>
           ))}
        </div>

        <div className="col-span-12 lg:col-span-9">
           <div className="card border-slate-800 bg-[#0f172a]/50 p-8 min-h-[600px]">
              {activeTab === 'sales' && (
                 <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                    <div>
                       <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-6 pb-2 border-b border-indigo-500/20">Billing Behavior</h3>
                       <div className="grid grid-cols-2 gap-8">
                          <label className="flex items-start gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-indigo-500/30 transition-all">
                             <input type="checkbox" className="mt-1" defaultChecked />
                             <div>
                                <div className="text-[10px] font-black text-white uppercase mb-1">NRx Default Order Copy</div>
                                <div className="text-[9px] text-slate-500 leading-relaxed font-bold">Automatically print a duplicate copy for all Narcotic/Schedule-H bills for compliance logs.</div>
                             </div>
                          </label>
                          <label className="flex items-start gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer hover:border-indigo-500/30 transition-all">
                             <input type="checkbox" className="mt-1" />
                             <div>
                                <div className="text-[10px] font-black text-white uppercase mb-1">Block Negative Stock Sale</div>
                                <div className="text-[9px] text-slate-500 leading-relaxed font-bold">Prevent generating bills if physical stock is unavailable. Strict physical-to-system parity.</div>
                             </div>
                          </label>
                       </div>
                    </div>

                    <div>
                       <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-6 pb-2 border-b border-indigo-500/20">Tax & Discounts</h3>
                       <div className="grid grid-cols-2 gap-8">
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-500 uppercase">Default Cash Discount (%)</label>
                             <input type="number" className="input bg-slate-950" defaultValue="2.5" />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-black text-slate-500 uppercase">Auto-Debit Notes Threshold (Days)</label>
                             <input type="number" className="input bg-slate-950" defaultValue="45" />
                          </div>
                       </div>
                    </div>
                 </div>
              )}

              {activeTab === 'print' && (
                 <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex justify-between items-center mb-6">
                       <h3 className="text-xs font-black uppercase tracking-widest text-indigo-400">Invoice Templates</h3>
                       <button className="btn btn-secondary border-slate-800 text-[10px] font-black text-white px-4 py-2">Add New Profile</button>
                    </div>
                    <div className="space-y-4">
                       {[
                          { name: 'Standard GST Invoice', type: 'RETAIL', format: 'A4 / Half-A4', default: true },
                          { name: 'NRx Specialized Print', type: 'COMPLIANCE', format: 'A4 Portrait', default: false },
                          { name: 'Wholesale B2B Thermal', type: 'DISTRIBUTION', format: '3-inch / 4-inch', default: false },
                       ].map(p => (
                          <div key={p.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all">
                             <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-slate-800">
                                   <Printer className="w-5 h-5 text-slate-400" />
                                </div>
                                <div>
                                   <div className="flex items-center gap-2">
                                      <span className="text-xs font-black text-white uppercase">{p.name}</span>
                                      {p.default && <span className="bg-emerald-500/10 text-emerald-500 text-[8px] font-black px-1.5 py-0.5 rounded border border-emerald-500/20">DEFAULT</span>}
                                   </div>
                                   <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">{p.type} • {p.format}</div>
                                </div>
                             </div>
                             <div className="flex gap-2">
                                <button className="p-2 rounded bg-slate-800 hover:text-indigo-400 transition-colors"><Edit3 className="w-4 h-4" /></button>
                                <button className="p-2 rounded bg-slate-800 hover:text-rose-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              )}

              {activeTab === 'it' && (
                 <div className="flex flex-col items-center justify-center h-[500px] text-center">
                    <Lock className="w-16 h-16 text-slate-800 mb-4" />
                    <h2 className="text-lg font-black text-slate-600 uppercase tracking-tighter">Security Sub-Panel</h2>
                    <p className="text-[10px] text-slate-700 mt-2 max-w-sm font-bold leading-relaxed">Granular Role-Based Access Control (RBAC) and Audit Logs are managed here. Assign specific permissions to Warehouse, Sales, and Accountant roles.</p>
                 </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
