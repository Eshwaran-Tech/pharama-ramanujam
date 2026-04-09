'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { 
  Plus, Search, Edit2, Trash2, Users, 
  ChevronRight, Filter, Download, UserCheck, Shield
} from 'lucide-react';
import Link from 'next/link';

export default function EmployeeMaster() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('employee_master')
      .select('*')
      .order('emp_name');

    if (data) setEmployees(data);
    setLoading(false);
  };

  const filteredEmployees = employees.filter(e => 
    e.emp_name.toLowerCase().includes(search.toLowerCase()) ||
    e.emp_role.toLowerCase().includes(search.toLowerCase())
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
            <UserCheck className="w-8 h-8 text-blue-400" />
            Employee / Salesman Master
          </h1>
          <p>Manage staff roles, salesmen assignments, and system access</p>
        </div>
        <div className="flex gap-3">
          <Link href="/masters/employees/new" className="btn btn-primary">
            <Plus className="w-4 h-4" />
            Add Employee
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
              placeholder="Search by name or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee Name</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-sm font-medium">Loading staff...</span>
                  </div>
                </td>
              </tr>
            ) : filteredEmployees.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-500 italic">
                  No employees found. Add your first staff member to get started.
                </td>
              </tr>
            ) : (
              filteredEmployees.map((emp) => (
                <tr key={emp.emp_id}>
                  <td className="font-mono text-xs font-bold text-slate-400">{emp.emp_id}</td>
                  <td className="font-semibold text-white">{emp.emp_name}</td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3 h-3 text-blue-400" />
                      <span className="text-xs font-medium">{emp.emp_role}</span>
                    </div>
                  </td>
                  <td className="text-xs">{emp.emp_mobile || 'N/A'}</td>
                  <td>
                    <span className={`badge ${emp.emp_status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                      {emp.emp_status}
                    </span>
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
