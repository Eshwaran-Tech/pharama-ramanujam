'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Plus, Search, Edit2, Trash2, Users, 
  ChevronRight, Filter, Download, ShieldCheck, MapPin
} from 'lucide-react';
import Link from 'next/link';

export default function CustomerMaster() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('customer_master')
      .select('*')
      .order('cus_name');

    if (data) setCustomers(data);
    setLoading(false);
  };

  const filteredCustomers = customers.filter(c => 
    c.cus_name.toLowerCase().includes(search.toLowerCase()) ||
    c.cus_code.toString().includes(search) ||
    c.cus_mobile?.includes(search)
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
            <Link href="/" className="hover:text-blue-500">Dashboard</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Masters</span>
          </div>
          <h1 className="flex items-center gap-3">
            <Users className="w-8 h-8 text-purple-500" />
            Customer Master
          </h1>
          <p>Manage pharmacy customers, credit limits, and compliance status</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <Download className="w-4 h-4" />
            Export
          </button>
          <Link href="/masters/customers/new" className="btn btn-primary">
            <Plus className="w-4 h-4" />
            Add Customer
          </Link>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              className="input pl-10"
              placeholder="Search by name, code or mobile..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Customer Name</th>
              <th>Contact</th>
              <th>Area / Place</th>
              <th>Credit Limit</th>
              <th>NRx</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Loading customers...</span>
                  </div>
                </td>
              </tr>
            ) : filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-slate-500 italic">
                  No customers found. Add your first customer to get started.
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr key={customer.cus_code}>
                  <td className="font-mono text-xs font-bold text-slate-400">{customer.cus_code}</td>
                  <td>
                    <div className="font-semibold text-white">{customer.cus_name}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">{customer.cus_gstno || 'No GST'}</div>
                  </td>
                  <td>{customer.cus_mobile || 'N/A'}</td>
                  <td>
                    <div className="flex items-center gap-1.5 text-xs">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {customer.cus_place || 'N/A'}
                    </div>
                  </td>
                  <td className="font-semibold">₹{customer.cus_credit_limit?.toLocaleString()}</td>
                  <td>
                    {customer.cus_is_nrx ? (
                      <span className="badge badge-purple">NRx Approved</span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                  <td className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
