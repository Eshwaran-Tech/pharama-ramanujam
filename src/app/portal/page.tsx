'use client';

import { useState } from 'react';
import { 
  ShoppingBag, Search, Filter, ShoppingCart, 
  ChevronRight, ArrowRight, Package, Tag,
  Clock, AlertCircle, CheckCircle2, Menu, X,
  User, LogOut, History, Zap
} from 'lucide-react';

export default function WebOrderPortal() {
  const [cart, setCart] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'shop' | 'orders'>('shop');

  const products = [
    { id: 1, name: 'DOLO 650 MG', mfr: 'MICRO LABS', mrp: 30.50, ptr: 24.80, stock: 1450, exp: '12/26', nrx: false },
    { id: 2, name: 'CALPOL 500 MG', mfr: 'GSK', mrp: 15.20, ptr: 12.40, stock: 850, exp: '04/27', nrx: false },
    { id: 3, name: 'AZITHRAL 500 MG', mfr: 'ALEMBIC', mrp: 120.00, ptr: 98.50, stock: 120, exp: '09/26', nrx: true },
    { id: 4, name: 'AUGMENTIN 625 DUO', mfr: 'GSK', mrp: 210.00, ptr: 172.00, stock: 45, exp: '11/25', nrx: true },
    { id: 5, name: 'PAN D CAPSULE', mfr: 'ALKEM', mrp: 185.00, ptr: 151.00, stock: 320, exp: '01/27', nrx: false },
  ];

  const addToCart = (p: any) => {
    setCart([...cart, { ...p, qty: 10 }]);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-indigo-500/30">
      {/* Portal Header */}
      <header className="sticky top-0 z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <ShoppingBag className="w-6 h-6 text-white" />
           </div>
           <div>
              <h1 className="text-sm font-black text-white uppercase tracking-widest hidden sm:block">Varthagam Order Portal</h1>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase">
                 <span className="text-indigo-400">HEALTHCARE PLUS</span>
                 <span>•</span>
                 <span>ID: CU-99201</span>
              </div>
           </div>
        </div>

        <nav className="flex items-center gap-2">
           <button 
             onClick={() => setView('shop')}
             className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${view === 'shop' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-500 hover:text-white'}`}
           >
              Shop
           </button>
           <button 
             onClick={() => setView('orders')}
             className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${view === 'orders' ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-500 hover:text-white'}`}
           >
              My Orders
           </button>
        </nav>

        <div className="flex items-center gap-4">
           <div className="relative cursor-pointer group">
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-black text-white flex items-center justify-center border-2 border-[#020617]">
                 {cart.length}
              </div>
              <ShoppingCart className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
           </div>
           <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
              <User className="w-4 h-4 text-slate-400" />
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {view === 'shop' ? (
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-3 space-y-6">
               <div className="card border-slate-800/50 bg-slate-900/10">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Quick Filters</h3>
                  <div className="space-y-2">
                     <button className="w-full px-3 py-2 rounded-lg bg-indigo-500/5 border border-indigo-500/20 text-[10px] font-black text-indigo-400 uppercase text-left flex items-center justify-between">
                        Live Promos
                        <Zap className="w-3 h-3" />
                     </button>
                     <button className="w-full px-3 py-2 rounded-lg bg-slate-800/30 border border-slate-800 text-[10px] font-black text-slate-400 uppercase text-left">
                        Short Expiry (High Disc)
                     </button>
                     <button className="w-full px-3 py-2 rounded-lg bg-slate-800/30 border border-slate-800 text-[10px] font-black text-slate-400 uppercase text-left">
                        NRx Items Only
                     </button>
                  </div>
               </div>

               <div className="card border-slate-800/50 bg-slate-900/10">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Account Health</h3>
                  <div className="space-y-3">
                     <div className="flex justify-between text-[10px] font-black">
                        <span className="text-slate-500 uppercase">Credit Limit</span>
                        <span className="text-white">₹5.00 L</span>
                     </div>
                     <div className="flex justify-between text-[10px] font-black">
                        <span className="text-slate-500 uppercase">Outstanding</span>
                        <span className="text-rose-400">₹42,200</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="col-span-12 lg:col-span-9 space-y-6">
               <div className="relative">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-600" />
                  <input 
                    className="w-full h-16 pl-16 pr-6 bg-slate-900/30 border-2 border-slate-800/50 rounded-2xl text-lg font-black text-white uppercase tracking-tight focus:border-indigo-500/50 focus:bg-slate-900/50 outline-none transition-all placeholder:text-slate-700"
                    placeholder="Search by Product Name, Molecule, or Mfr..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map(p => (
                    <div key={p.id} className="group relative bg-[#0f172a] border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/50 transition-all cursor-pointer">
                       <div className="flex justify-between items-start mb-4">
                          <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${p.nrx ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
                             {p.nrx ? 'NRx Block' : 'General'}
                          </div>
                          <div className="text-[10px] font-black text-slate-500 font-mono">EXP: {p.exp}</div>
                       </div>
                       
                       <h4 className="text-sm font-black text-white uppercase group-hover:text-indigo-400 transition-colors">{p.name}</h4>
                       <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase leading-snug">{p.mfr}</p>
                       
                       <div className="mt-6 flex items-end justify-between">
                          <div>
                             <div className="flex items-baseline gap-1">
                                <span className="text-[10px] font-bold text-slate-600 uppercase">PTR</span>
                                <span className="text-xl font-black text-emerald-400 font-mono">₹{p.ptr.toFixed(2)}</span>
                             </div>
                             <div className="text-[9px] text-slate-500 font-bold">MRP: ₹{p.mrp.toFixed(2)}</div>
                          </div>
                          <div className="text-right">
                             <div className={`text-[10px] font-black uppercase ${p.stock < 100 ? 'text-amber-500' : 'text-slate-500'}`}>
                                Stock: {p.stock}
                             </div>
                             <button 
                               onClick={() => addToCart(p)}
                               className="mt-2 h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-black uppercase tracking-widest transition-all transform active:scale-95"
                             >
                                ADD
                             </button>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
             <div className="card p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
                   <h3 className="text-xs font-black uppercase tracking-widest text-white">Order History</h3>
                   <span className="text-[10px] font-black text-slate-500 uppercase">Last 6 Months</span>
                </div>
                <table className="w-full text-left">
                   <thead>
                      <tr className="bg-slate-950 text-[10px] uppercase font-black tracking-widest text-slate-500 border-b border-slate-800">
                         <th className="p-4">Date</th>
                         <th className="p-4">Order ID</th>
                         <th className="p-4">Items</th>
                         <th className="p-4 text-right">Value</th>
                         <th className="p-4 text-center">Status</th>
                         <th className="p-4 text-right">Action</th>
                      </tr>
                   </thead>
                   <tbody>
                      {[1, 2, 3].map(i => (
                        <tr key={i} className="border-b border-slate-800/50 text-xs text-slate-400 hover:bg-slate-900/30">
                           <td className="p-4 font-mono font-bold">2026-03-{26-i}</td>
                           <td className="p-4 font-black text-white uppercase">ORD-99381{i}</td>
                           <td className="p-4">12 SKUs</td>
                           <td className="p-4 text-right font-mono font-black text-white">₹14,500.00</td>
                           <td className="p-4 text-center">
                              <span className="px-2 py-0.5 rounded-full text-[8px] font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase">Proccessing</span>
                           </td>
                           <td className="p-4 text-right">
                              <button className="text-indigo-400 hover:text-white transition-colors"><ChevronRight /></button>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          </div>
        )}
      </main>

      {/* Persistent Checkout Bar */}
      {cart.length > 0 && (
         <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6">
            <div className="bg-indigo-600 rounded-2xl p-4 shadow-2xl shadow-indigo-500/40 flex items-center justify-between border border-indigo-500">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                     <ShoppingCart className="w-5 h-5 text-white" />
                  </div>
                  <div>
                     <div className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Cart Summary</div>
                     <div className="text-sm font-black text-white">{cart.length} Products Selected</div>
                  </div>
               </div>
               <div className="flex items-center gap-6">
                  <div className="text-right">
                     <div className="text-[10px] font-bold text-indigo-200 uppercase">Est. Total</div>
                     <div className="text-xl font-black text-white font-mono">₹4,250.00</div>
                  </div>
                  <button className="h-12 px-8 rounded-xl bg-white text-indigo-600 font-black uppercase text-xs tracking-widest hover:bg-slate-100 transition-all shadow-lg active:scale-95">
                     Checkout
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
