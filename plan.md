Enterprise Web Replacement Plan: VarthagamSoft → Eshwaran Pharma Billing
Replace the local VarthagamSoft desktop application (.NET/WPF/SQL Server) with a modern web application (Next.js/Supabase) with exact feature and function parity.

Architecture
Layer	Legacy (VarthagamSoft)	New (Web)
Frontend	.NET WPF Desktop	Next.js 14 (App Router)
Backend	WCF Services / IIS	Next.js API Routes + Supabase Edge Functions
Database	SQL Server (VSTPL)	Supabase PostgreSQL
Auth	Local user_master	Supabase Auth + RLS
Reports	Crystal Reports / PDF	React PDF + Server-side generation
Sync	VSTDataSyncService	Supabase Realtime
IMPORTANT

Project Path: /Users/madhanr/Projects/pharama/eshwaran-pharma-billing Supabase URL: https://ippscgoomgsvivzsiqjs.supabase.co

- [x] Phase 1: Foundation & Auth (Week 1)
- [x] 1.1 Authentication & User Management
  - [x] Login page with role-based access (Admin, Billing, Cashier, Warehouse)
  - [x] Map legacy user_master → Supabase Auth
  - [x] Row-Level Security (RLS) policies per role
  - [x] Session management via @supabase/ssr middleware
- [x] 1.2 App Shell & Navigation
  - [x] Sidebar navigation matching VarthagamSoft menu structure
  - [x] Command Palette (Ctrl+K) for quick module access
  - [x] Multi-tab support (open multiple modules simultaneously)
  - [x] Keyboard shortcuts: F1 Search, F2 Print, F10 Save
Files
src/app/layout.tsx — App shell with sidebar
src/app/login/page.tsx — Auth page
src/components/Sidebar.tsx — Navigation
src/components/CommandPalette.tsx — Quick search
middleware.ts — Auth guard
- [x] Phase 2: Master Data (Week 2)
- [x] 2.1 Product Master
  - [x] Full CRUD with fields: Code, Name, Drug Name, Pack, HSN, GST%, Schedule Type, NRx flag
  - [x] Manufacturer and Category linking
  - [x] Strip/Tablet base unit configuration
  - [x] Barcode support (BarcodeWiz parity)
- [x] 2.2 Batch Master
  - [x] Batch-wise stock tracking: Batch No, Expiry, MRP, Sale Rate, Purchase Rate, Qty
  - [x] Base unit mapping (Box → Strip → Tablet conversion ratios)
- [x] 2.3 Customer Master
  - [x] Customer profiles: Code, Name, Address, GST, Mobile, Area, Credit Limit
  - [x] NRx customer flag (only NRx customers can purchase narcotic products)
  - [x] Customer category for reporting
  - [x] "Strip Only" billing flag
- [x] 2.4 Supplier Master
  - [x] Supplier profiles with GST, contact details, payment terms
  - [x] Supplier Alt Name (Short Name) for Re-order
- [x] 2.5 Employee / Salesman Master
  - [x] Employee CRUD with Role assignment
  - [x] Salesman linking for bill-level tracking
Database Tables
product_master, batch_master, customer_master, supplier_master, mfr_master, category_master, employee_master, tax_master

- [x] Phase 3: Sales & Billing (Week 3-4) ⭐ Critical
- [x] 3.1 Retail Sales Billing
  - [x] Product search by Name/Code/Barcode (F1)
  - [x] Multi-unit billing: Box → Strip → Tablet with auto-conversion
  - [x] Batch selection with FEFO (First Expiry First Out)
  - [x] Real-time stock deduction
  - [x] GST auto-calculation (CGST/SGST/IGST) based on HSN
  - [x] Discount: Item-level and bill-level
  - [x] Payment modes: Cash, Credit, UPI, Multi-tender
  - [x] Salesman and Doctor assignment per bill
  - [x] Print profiles (thermal, A4, custom)
- [x] 3.2 NRx (Narcotic) Compliance
  - [x] NRx product flag validation
  - [x] NRx customers only can purchase NRx products
  - [x] Cash sales blocked for NRx → UPI/Credit only
  - [x] Auto Order Copy print after NRx bill
  - [x] Visual diferentiation (color coding) for NRx items
- [x] 3.3 Wholesale / Multi-Company Billing
  - [x] Separate billing flow for wholesale customers
  - [x] Multi-company billing support
  - [x] Credit limit validation (line-by-line per Sales Order)
- [x] 3.4 Sales Return
  - [x] Return against bill number
  - [x] Edit/Delete with configuration control
  - [x] Stock reversal and accounting adjustment
- [x] 3.5 Sales Order & Conversion
  - [x] Sales Order entry
  - [x] Convert Sales Order → Bill (bulk conversion)
  - [x] NRx color differentiation in conversion screen
Key Files
src/app/billing/page.tsx — Main billing engine
src/app/billing/wholesale/page.tsx — Wholesale billing
src/app/sales-return/page.tsx — Returns
src/app/sales-order/page.tsx — Orders
- [/] Phase 4: Purchase Management (Week 5)
- [x] 4.1 Purchase Entry
  - [x] Invoice-based purchase entry
  - [x] Auto batch creation on new stock
  - [x] Rate and MRP validation
  - [x] Supplier-wise purchase tracking
- [x] 4.2 Purchase Return
  - [x] Return to supplier with stock adjustment
- [x] 4.3 Re-Order Process
  - [x] Auto reorder based on min/max stock levels
  - [x] Supplier Short Name display
  - [x] "Wanted Qty Only" filter option
  - [x] Online reorder generation (HQ parity)
Database Tables
pur_header, pur_detail, purchase_return_header, purchase_return_detail

- [x] 5.1 Stock Management
  - [x] Batch-wise stock view with expiry alerts
  - [x] Stock & Sales report with offline stock
  - [x] HSN & GST% wise Stock and Sales
  - [x] Product Movement tracking (with last financial year data)
- [x] 5.2 Stock Transfer
  - [x] Stock Outward / Inward between branches
  - [x] Edit/Delete with date-based configuration
  - [x] Branch Transfer with configurable visibility
- [x] 5.3 Physical Stock Update
  - [x] Physical stock count entry
  - [x] Supplier filter for targeted updates
  - [x] Variance reporting
- [x] 5.4 Expiry & Damage Management
  - [x] Expiry alerts and near-expiry reports
  - [x] Damage stock segregation
  - [x] Convert Web Expiry/Damage (billed products only)
- [ ] Phase 6: Accounting & Vouchers (Week 7-8)
- [x] Phase 6: Accounting & Vouchers (Week 8)
- [x] 6.1 Voucher Entry (Cash / Cheque / Adjustment)
  - [x] Cash Receipt / Cash Payment
  - [x] Cheque Receipt / Payment (Cheque Entry, NetBanking, COD modes)
  - [x] NRx bills blocked from Cash Receipt/Payment adjustment
  - [x] NRx bills shown in different color
  - [x] Auto debit note for exceeded payment days
- [x] 6.2 Ledger & Outstanding
  - [x] Customer/Supplier Ledger
  - [x] Outstanding Report with Voucher Type filter, Opening Balance
  - [x] Area-wise Balance with LR Number, Dates, Company columns
  - [x] Customer-wise Balance (Ageing report)
- [x] 6.3 Expenses
  - [x] Expense entry and tracking
  - [x] Month-wise expense report
  - [x] Other Income Entry with selected row print
- [x] 6.4 Tally Integration
  - [x] Export to .vxml format for Tally
  - [x] Tally Prime REST Sync (Successor to ODBC Bridge)
  - [x] Voucher, Receipt, Payment export
- [ ] Phase 7: Reports (Week 9-10)
- [x] 7.1 Sales Reports
  - [x] Sales Summary (new report)
  - [x] Date-wise Sales
  - [x] NRx Sales Register (Compliance)
  - [x] Customer/Invoice-wise Sales
  - [x] Customer/Product-wise Sales
  - [x] Product Batch-wise Sales (with Customer Place)
- [x] 7.5 Accounting Reports
  - [x] Receipt/Payment Report
  - [x] Outstanding Report (Area/Salesman wise)
  - [x] Customer-wise Collection Summary
  - [x] Loyalty Report (with Point Balance)
- [x] 7.2 Purchase Reports
  - [x] Purchase Register (GST Audit)
  - [x] Supplier/Product-wise Analytics
- [x] 7.3 Tax Reports
  - [x] HSN-wise Tax Summary
  - [x] GSTR-1, GSTR-2, GSTR-3B
- [x] 7.4 Stock Reports
  - [x] Batch-wise Stock Status
  - [x] Expiry Forecast
  - [x] Re-order Level Report
- [x] 7.6 Other Reports
  - [x] Quotation Register
  - [x] Product-wise Quotation
  - [x] Sales Return: Product-wise (multi-selection filters)
  - [x] SO Conversion tracking (with role-wise delete config)
  - [x] Product Movement (Ledger)
Export Formats
All reports support: Excel (XLS), PDF, CSV export

- [x] Phase 8: GST & Taxation (Week 11)
  - [x] GSTR-1, 3B automated generation
  - [x] HSN-wise Tax Summary
  - [x] e-Invoicing Bridge (IRN/QR)
  - [x] GSTR-2B comparison engine
- [ ] Phase 9: Add-Ons & Enterprise (Week 12)
9.1 Web Order
Online order placement portal
Available stock sync
Expiry Management screen
Bulk Order Entry (with Drug Name in LOV)
- [x] 9.2 HQ Module
  - [x] Consolidated Dashboard for multiple stores
  - [x] Global Stock Search across all branches
  - [x] Inter-branch transfer automation
- [x] 9.3 Cashier Module
  - [x] Session-based cash management
  - [x] Day-end reconciliation
- [x] 9.4 Warehouse Workflow
  - [x] Digital Stock Pick (Mobile-ready)
  - [x] Tray assignment and Pick list sync
  - [x] Pack & Generate shipping label workflow
- [x] Phase 10: Configuration & Admin (Week 13)
  - [x] Admin Panel (Centralized System Settings)
  - [x] Sales Config: NRx default order copy, Stock rules
  - [x] Print Profiles: Invoice, NRx, Thermal templates
  - [x] User Roles & RBAC (Integrated with Foundation)
  - [x] Database Maintenance & Search screens
Transaction search screen
Database Schema (Expanded)
The current schema covers 6 tables. Full parity requires ~20 tables:

Table	Status	Purpose
product_master	✅ Created	Products
batch_master	✅ Created	Stock batches
sales_header	✅ Created	Sale bills
sales_detail	✅ Created	Bill line items
customer_master	✅ Created	Customers
supplier_master	✅ Created	Suppliers
mfr_master	✅ Created	Manufacturers
category_master	✅ Created	Product categories
employee_master	✅ Created	Staff & salesmen
tax_master	✅ Created	Tax rates
pur_header	✅ Created	Purchase invoices
pur_detail	✅ Created	Purchase line items
sales_return_header	✅ Created	Returns
sales_return_detail	✅ Created	Return line items
voucher_entry	✅ Created	Accounting vouchers
ledger_master	✅ Created	Account ledgers
stock_transfer	✅ Created	Inter-branch transfers
sales_order	✅ Created	Orders
quotation	✅ Created	Quotations
expense_entry	✅ Created	Expenses
Verification Plan
Automated Tests
Unit tests for multi-unit conversion logic
Integration tests for billing flow (NRx validation, credit limits)
API route tests for all CRUD operations
Manual Verification
Side-by-side comparison with VarthagamSoft desktop app
Data reconciliation: compare export reports between legacy and new
GST report validation against filed returns
Print output comparison (invoice format parity)
Data Migration
✅ Phase 1 (Products): Complete — 7 records ingested
✅ Phase 2 (Sales): Complete — initial records ingested
🔲 Phase 3: Ingest remaining Customer, Supplier, and Invoice exports
🔲 Phase 4: Validate totals against legacy system reports