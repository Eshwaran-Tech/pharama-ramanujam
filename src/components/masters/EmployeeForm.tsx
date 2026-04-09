'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Save, X, Users, Shield, 
  Phone, UserCheck, ChevronLeft, Loader2 
} from 'lucide-react';
import Link from 'next/link';

const employeeSchema = z.object({
  emp_name: z.string().min(3, 'Employee name must be at least 3 characters'),
  emp_role: z.string().min(1, 'Role is required'),
  emp_mobile: z.string().optional(),
  emp_status: z.string().default('Active'),
});

type EmployeeFormValues = z.infer<typeof employeeSchema>;

export default function EmployeeForm({ emp_id }: { emp_id?: number }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema) as any,
    defaultValues: {
      emp_status: 'Active',
      emp_role: 'Salesman',
    },
  });

  useEffect(() => {
    if (emp_id) {
      fetchEmployee();
    }
  }, [emp_id]);

  const fetchEmployee = async () => {
    const { data } = await supabase
      .from('employee_master')
      .select('*')
      .eq('emp_id', emp_id)
      .single();
    
    if (data) {
      Object.entries(data).forEach(([key, value]) => {
        setValue(key as any, value);
      });
    }
  };

  const onSubmit = async (values: EmployeeFormValues) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('employee_master')
        .upsert(emp_id ? { ...values, emp_id } : values);

      if (error) throw error;
      router.push('/masters/employees');
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-2xl">
      <div className="page-header">
        <div>
          <Link href="/masters/employees" className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1 hover:text-blue-500">
            <ChevronLeft className="w-3 h-3" />
            Back to Employees
          </Link>
          <h1 className="flex items-center gap-3">
            <UserCheck className="w-8 h-8 text-blue-400" />
            {emp_id ? 'Edit Employee' : 'Add New Employee'}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/masters/employees" className="btn btn-secondary">
            Cancel
          </Link>
          <button 
            onClick={handleSubmit(onSubmit)} 
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Staff
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Staff Profile</div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="input-label">Full Name</label>
            <input 
              className={`input ${errors.emp_name ? 'border-red-500' : ''}`}
              placeholder="e.g. John Doe"
              {...register('emp_name')} 
            />
            {errors.emp_name && <p className="text-red-500 text-[10px] mt-1">{errors.emp_name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label">Designation / Role</label>
              <select className="input" {...register('emp_role')}>
                <option value="Salesman">Salesman</option>
                <option value="Admin">Accounting Boss</option>
                <option value="Picker">Warehouse Picker</option>
                <option value="Checker">Warehouse Checker</option>
                <option value="Cashier">Cashier</option>
              </select>
            </div>
            <div>
              <label className="input-label">Status</label>
              <select className="input" {...register('emp_status')}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>

          <div>
            <label className="input-label">Mobile Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input className="input pl-10" {...register('emp_mobile')} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
