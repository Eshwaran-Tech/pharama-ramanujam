'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTabs } from '@/context/TabContext';
import {
  LayoutDashboard, ShoppingCart, Package, FileText, Users, Truck,
  BarChart3, Receipt, Settings, Warehouse, CreditCard, FileSpreadsheet,
  AlertTriangle, Search, ArrowLeftRight, ClipboardList, Building2, RotateCcw,
  ShieldCheck, Database, ClipboardCheck, Banknote, FileCode, TrendingUp, ShoppingBag, Zap,
  Activity, History, Clock, LayoutGrid, Scan, BookOpen, Award
} from 'lucide-react';

const navigation = [
  {
    section: 'Main',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard },
      { name: 'Retail Billing', href: '/billing', icon: ShoppingCart, badge: 'F5' },
      { name: 'Wholesale Billing', href: '/billing/wholesale', icon: Building2 },
      { name: 'Sales Return', href: '/sales-return', icon: RotateCcw },
      { name: 'Sales Order (SO)', href: '/sales-order', icon: ClipboardList },
    ]
  },
  {
    section: 'Purchase',
    items: [
      { name: 'Purchase Entry', href: '/purchase/entry', icon: Truck },
      { name: 'Purchase Return', href: '/purchase/return', icon: ArrowLeftRight },
      { name: 'Purchase Order', href: '/purchase/order', icon: ShoppingCart },
    ]
  },
  {
    section: 'Inventory',
    items: [
      { name: 'Stock Status', href: '/inventory', icon: Warehouse },
      { name: 'Stock Transfer', href: '/inventory/transfer', icon: ArrowLeftRight },
      { name: 'Physical Stock', href: '/inventory/physical', icon: ClipboardCheck },
      { name: 'Batches & Expiry', href: '/inventory/batches', icon: Package, badge: 'Alert' },
      { name: 'Expiry & Damage', href: '/inventory/expiry', icon: AlertTriangle },
    ]
  },
  {
    section: 'Accounts',
    items: [
      { name: 'Voucher Entry', href: '/accounts/vouchers', icon: Receipt },
      { name: 'Customer Ageing', href: '/accounts/ageing', icon: Clock },
      { name: 'Other Income', icon: TrendingUp, href: '/accounts/other-income' },
      { name: 'Monthly Expenses', href: '/accounts/expenses', icon: Banknote },
      { name: 'Tally Bridge', href: '/accounts/tally', icon: FileCode },
    ]
  },
  {
    section: 'Reports',
    items: [
      { name: 'Reports Dashboard', href: '/reports', icon: BarChart3 },
      { name: 'Sales Summary', href: '/reports/sales-summary', icon: TrendingUp },
      { name: 'Stock & Sales Analysis', href: '/reports/inventory-analytics', icon: Activity },
      { name: 'Outstanding List', href: '/reports/outstanding', icon: CreditCard },
      { name: 'Sales Matrix Analysis', href: '/reports/sales-matrix', icon: LayoutGrid },
      { name: 'Quotation Register', href: '/reports/quotation-register', icon: FileCode },
      { name: 'Loyalty Points', href: '/reports/loyalty', icon: Award },
      { name: 'Returns Analysis', href: '/reports/returns-analysis', icon: RotateCcw },
      { name: 'NRx Register', href: '/reports/nrx-register', icon: ShieldCheck },
      { name: 'GST / Tax', href: '/reports/gst-summary', icon: FileSpreadsheet },
      { name: 'e-Invoice Bridge', href: '/gst/e-invoice', icon: Zap },
      { name: 'GSTR-2B Recon', href: '/gst/gstr2b', icon: ShieldCheck },
    ]
  },
  {
    section: 'Admin',
    items: [
      { name: 'Employee Master', href: '/masters/employee', icon: Users },
      { name: 'Ledger Master', href: '/masters/ledgers', icon: BookOpen },
      { name: 'HQ Dashboard', href: '/hq/dashboard', icon: Building2 },
      { name: 'Global Stock', href: '/hq/inventory', icon: Database },
      { name: 'System Config', href: '/admin/config', icon: Settings },
    ]
  }
] as { section: string; items: { name: string; href: string; icon: any; badge?: string }[] }[];

export default function Sidebar() {
  const pathname = usePathname();
  const { addTab } = useTabs();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">JP</div>
          <div className="sidebar-logo-text">
            <h1>Jash Pharma</h1>
            <p>Medical Supplies Pvt Ltd</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 14px 4px' }}>
        <div
          className="input"
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            cursor: 'pointer', padding: '8px 12px',
            fontSize: '12px', color: 'var(--text-muted)'
          }}
        >
          <Search style={{ width: 14, height: 14 }} />
          <span>Search...</span>
          <span className="kbd" style={{ marginLeft: 'auto' }}>⌘K</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navigation.map((group) => (
          <div key={group.section}>
            <p className="sidebar-section-title">{group.section}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <button
                  key={item.href}
                  onClick={() => addTab(item.name, item.href)}
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                >
                  <Icon className="icon" />
                  <span>{item.name}</span>
                  {item.badge && <span className="kbd">{item.badge}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--bg-card)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: 'var(--accent-blue)'
          }}>
            AD
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Admin</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>admin@jashpharma.in</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
