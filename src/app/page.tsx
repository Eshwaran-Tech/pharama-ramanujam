import {
  TrendingUp, TrendingDown, ShoppingCart, Package,
  AlertTriangle, DollarSign, ArrowRight, Clock, IndianRupee
} from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back — here&apos;s your business at a glance</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link href="/billing" className="btn btn-primary">
            <ShoppingCart style={{ width: 16, height: 16 }} />
            New Sale
            <span className="kbd" style={{ background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>F5</span>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-grid">
        <div className="stat-card blue">
          <div className="stat-label">Today&apos;s Sales</div>
          <div className="stat-value" style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
            <IndianRupee style={{ width: 22, height: 22 }} />
            24,580
          </div>
          <div className="stat-change up">
            <TrendingUp style={{ width: 14, height: 14 }} />
            +12.5% vs yesterday
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Bills Generated</div>
          <div className="stat-value">18</div>
          <div className="stat-change up">
            <TrendingUp style={{ width: 14, height: 14 }} />
            +3 more than yesterday
          </div>
        </div>
        <div className="stat-card amber">
          <div className="stat-label">Pending Collections</div>
          <div className="stat-value" style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
            <IndianRupee style={{ width: 22, height: 22 }} />
            1,42,650
          </div>
          <div className="stat-change down">
            <TrendingDown style={{ width: 14, height: 14 }} />
            5 overdue invoices
          </div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Expiring Stock</div>
          <div className="stat-value">12</div>
          <div className="stat-change down">
            <AlertTriangle style={{ width: 14, height: 14 }} />
            Items expiring within 30 days
          </div>
        </div>
      </div>

      {/* Quick Actions + Recent Sales */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Quick Actions</div>
          </div>
          <div className="quick-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <Link href="/billing" className="quick-action">
              <div className="quick-action-icon" style={{ background: 'rgba(59,130,246,0.12)' }}>
                <ShoppingCart style={{ width: 18, height: 18, color: 'var(--accent-blue)' }} />
              </div>
              <div>
                <div className="quick-action-label">Retail Sale</div>
                <div className="quick-action-desc">Create new bill</div>
              </div>
            </Link>
            <Link href="/purchase" className="quick-action">
              <div className="quick-action-icon" style={{ background: 'rgba(16,185,129,0.12)' }}>
                <Package style={{ width: 18, height: 18, color: 'var(--accent-green)' }} />
              </div>
              <div>
                <div className="quick-action-label">Purchase</div>
                <div className="quick-action-desc">Add stock entry</div>
              </div>
            </Link>
            <Link href="/voucher" className="quick-action">
              <div className="quick-action-icon" style={{ background: 'rgba(139,92,246,0.12)' }}>
                <DollarSign style={{ width: 18, height: 18, color: 'var(--accent-purple)' }} />
              </div>
              <div>
                <div className="quick-action-label">Voucher</div>
                <div className="quick-action-desc">Cash receipt</div>
              </div>
            </Link>
            <Link href="/reports" className="quick-action">
              <div className="quick-action-icon" style={{ background: 'rgba(245,158,11,0.12)' }}>
                <DollarSign style={{ width: 18, height: 18, color: 'var(--accent-amber)' }} />
              </div>
              <div>
                <div className="quick-action-label">Reports</div>
                <div className="quick-action-desc">Sales summary</div>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Sales */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <Clock style={{ width: 16, height: 16, color: 'var(--accent-blue)' }} />
              Recent Sales
            </div>
            <Link href="/reports" style={{ fontSize: 12, color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none', fontWeight: 600 }}>
              View All <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Bill No</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { bill: 'INV-2601', customer: 'Apollo Pharmacy', amount: '₹4,250', status: 'Paid', type: 'success' },
                { bill: 'INV-2600', customer: 'MedPlus Store', amount: '₹2,890', status: 'Credit', type: 'warning' },
                { bill: 'INV-2599', customer: 'Cash Sale', amount: '₹680', status: 'Paid', type: 'success' },
                { bill: 'INV-2598', customer: 'NetMeds', amount: '₹12,400', status: 'Credit', type: 'warning' },
                { bill: 'INV-2597', customer: 'Walk-in', amount: '₹345', status: 'Paid', type: 'success' },
              ].map((sale) => (
                <tr key={sale.bill}>
                  <td style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: 12 }}>{sale.bill}</td>
                  <td>{sale.customer}</td>
                  <td style={{ fontWeight: 600 }}>{sale.amount}</td>
                  <td><span className={`badge badge-${sale.type}`}>{sale.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Moving Products + Expiry Alerts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 20 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <TrendingUp style={{ width: 16, height: 16, color: 'var(--accent-green)' }} />
              Top Moving Products
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'PAN-40 TAB', qty: 450, revenue: '₹65,475' },
                { name: 'DOLO 650 TAB', qty: 380, revenue: '₹9,880' },
                { name: 'AZITHRAL 500', qty: 220, revenue: '₹28,600' },
                { name: 'SHELCAL HD', qty: 190, revenue: '₹24,510' },
              ].map((p) => (
                <tr key={p.name}>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td style={{ fontFamily: 'monospace' }}>{p.qty}</td>
                  <td style={{ fontWeight: 600 }}>{p.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <AlertTriangle style={{ width: 16, height: 16, color: 'var(--accent-red)' }} />
              Expiry Alerts
            </div>
            <span className="badge badge-danger">12 items</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Batch</th>
                <th>Expiry</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'AMOXYCLAV 625', batch: 'B22091', expiry: 'Apr 2026', qty: 45 },
                { name: 'CALPOL SUSP', batch: 'SY4401', expiry: 'Apr 2026', qty: 22 },
                { name: 'METFORMIN 500', batch: 'M33021', expiry: 'May 2026', qty: 180 },
                { name: 'CETIRIZINE 10', batch: 'C10987', expiry: 'May 2026', qty: 95 },
              ].map((p) => (
                <tr key={p.batch}>
                  <td style={{ fontWeight: 600 }}>{p.name}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 12 }}>{p.batch}</td>
                  <td><span className="badge badge-danger">{p.expiry}</span></td>
                  <td>{p.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
