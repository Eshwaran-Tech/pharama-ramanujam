-- Jash Pharma Enterprise ERP Schema (Supabase/PostgreSQL)
-- Parity with VarthagamSoft SQL Server Structure

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Manufacturer Master
CREATE TABLE IF NOT EXISTS mfr_master (
    mfr_code SERIAL PRIMARY KEY,
    mfr_name TEXT NOT NULL,
    mfr_shortname TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 2. Category Master (Product Categories)
CREATE TABLE IF NOT EXISTS category_master (
    cat_code SERIAL PRIMARY KEY,
    cat_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 3. Tax Master
CREATE TABLE IF NOT EXISTS tax_master (
    tax_code SERIAL PRIMARY KEY,
    tax_name TEXT NOT NULL,
    tax_vat DECIMAL(5,2) DEFAULT 0,
    tax_cgst DECIMAL(5,2) DEFAULT 0,
    tax_sgst DECIMAL(5,2) DEFAULT 0,
    tax_igst DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 4. Product Master
CREATE TABLE IF NOT EXISTS product_master (
    prod_code INT PRIMARY KEY,
    prod_name TEXT NOT NULL,
    prod_drugname TEXT,
    prod_mfrcode INT REFERENCES mfr_master(mfr_code),
    prod_catcode INT REFERENCES category_master(cat_code),
    prod_pack TEXT,
    prod_hsncode TEXT,
    prod_uom TEXT DEFAULT 'Box',
    prod_base_ratio INT DEFAULT 1, -- Conversion ratio (e.g. 1 Box = 10 Strips)
    prod_scheduletype TEXT, -- H, H1, NRx, etc.
    is_nrx BOOLEAN DEFAULT false,
    min_stock INT DEFAULT 0,
    max_stock INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 5. Batch Master (Inventory)
CREATE TABLE IF NOT EXISTS batch_master (
    bat_batchid SERIAL PRIMARY KEY,
    prod_code INT REFERENCES product_master(prod_code),
    bat_batchno TEXT NOT NULL,
    bat_expiry DATE,
    bat_mrp DECIMAL(12,2) DEFAULT 0,
    bat_salerate DECIMAL(12,2) DEFAULT 0,
    bat_purrate DECIMAL(12,2) DEFAULT 0,
    bat_qty DECIMAL(12,2) DEFAULT 0, -- Stock in base units
    bat_companyid INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 6. Customer Master
CREATE TABLE IF NOT EXISTS customer_master (
    cus_code INT PRIMARY KEY,
    cus_name TEXT NOT NULL,
    cus_address TEXT,
    cus_place TEXT,
    cus_mobile TEXT,
    cus_gstno TEXT,
    cus_credit_limit DECIMAL(12,2) DEFAULT 0,
    cus_is_nrx BOOLEAN DEFAULT false,
    cus_strip_only BOOLEAN DEFAULT false,
    cus_areacode INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 7. Supplier Master
CREATE TABLE IF NOT EXISTS supplier_master (
    sup_code INT PRIMARY KEY,
    sup_name TEXT NOT NULL,
    sup_address TEXT,
    sup_mobile TEXT,
    sup_gstno TEXT,
    sup_shortname TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 8. Employee Master
CREATE TABLE IF NOT EXISTS employee_master (
    emp_id SERIAL PRIMARY KEY,
    emp_name TEXT NOT NULL,
    emp_role TEXT DEFAULT 'Salesman', -- Salesman, Admin, Picker, Checker
    emp_mobile TEXT,
    emp_status TEXT DEFAULT 'Active',
    supabase_id UUID UNIQUE, -- Link to auth.users.id
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 9. Sales Header
CREATE TABLE IF NOT EXISTS sales_header (
    sh_seqno SERIAL PRIMARY KEY,
    sh_billno TEXT UNIQUE,
    sh_billdate DATE DEFAULT CURRENT_DATE,
    sh_custcode INT REFERENCES customer_master(cus_code),
    sh_billamount DECIMAL(12,2) DEFAULT 0,
    sh_cashamt DECIMAL(12,2) DEFAULT 0,
    sh_creditamt DECIMAL(12,2) DEFAULT 0,
    sh_taxamount DECIMAL(12,2) DEFAULT 0,
    sh_discount DECIMAL(12,2) DEFAULT 0,
    sh_salesman_id INT REFERENCES employee_master(emp_id),
    doctor_name TEXT,
    sh_tranyear INT,
    sh_companyid INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 10. Sales Detail
CREATE TABLE IF NOT EXISTS sales_detail (
    sd_id SERIAL PRIMARY KEY,
    sd_seqno INT REFERENCES sales_header(sh_seqno) ON DELETE CASCADE,
    sd_product_code INT REFERENCES product_master(prod_code),
    sd_batchid INT REFERENCES batch_master(bat_batchid),
    sd_qty DECIMAL(12,2) NOT NULL,
    sd_rate DECIMAL(12,2) NOT NULL,
    sd_taxamount DECIMAL(12,2) DEFAULT 0,
    sd_netamount DECIMAL(12,2) NOT NULL,
    sd_tranyear INT
);

-- 11. Purchase Header
CREATE TABLE IF NOT EXISTS pur_header (
    ph_seqno SERIAL PRIMARY KEY,
    ph_invno TEXT NOT NULL,
    ph_invdate DATE DEFAULT CURRENT_DATE,
    ph_supcode INT REFERENCES supplier_master(sup_code),
    ph_billamount DECIMAL(12,2) DEFAULT 0,
    ph_taxamount DECIMAL(12,2) DEFAULT 0,
    ph_tranyear INT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 12. Purchase Detail
CREATE TABLE IF NOT EXISTS pur_detail (
    pd_id SERIAL PRIMARY KEY,
    pd_seqno INT REFERENCES pur_header(ph_seqno) ON DELETE CASCADE,
    pd_product_code INT REFERENCES product_master(prod_code),
    pd_batchid INT REFERENCES batch_master(bat_batchid),
    pd_qty DECIMAL(12,2) NOT NULL,
    pd_rate DECIMAL(12,2) NOT NULL,
    pd_taxamount DECIMAL(12,2) DEFAULT 0,
    pd_netamount DECIMAL(12,2) NOT NULL
);

-- 13. Voucher Entry (Accounting)
CREATE TABLE IF NOT EXISTS voucher_entry (
    v_id SERIAL PRIMARY KEY,
    v_type TEXT NOT NULL, -- Cash Receipt, Cash Payment, Cheque Receipt, etc.
    v_date DATE DEFAULT CURRENT_DATE,
    v_refno TEXT,
    v_party_code INT, -- Link to cus_code or sup_code
    v_amount DECIMAL(12,2) DEFAULT 0,
    v_mode TEXT DEFAULT 'Cash',
    v_remarks TEXT,
    v_is_nrx_adj BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 14. Stock Transfer
CREATE TABLE IF NOT EXISTS stock_transfer (
    st_id SERIAL PRIMARY KEY,
    st_date DATE DEFAULT CURRENT_DATE,
    st_from_branch INT,
    st_to_branch INT,
    st_product_code INT REFERENCES product_master(prod_code),
    st_batchid INT REFERENCES batch_master(bat_batchid),
    st_qty DECIMAL(12,2),
    st_type TEXT, -- Inward, Outward
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 15. Expense Entry
CREATE TABLE IF NOT EXISTS expense_entry (
    exp_id SERIAL PRIMARY KEY,
    exp_date DATE DEFAULT CURRENT_DATE,
    exp_head TEXT NOT NULL,
    exp_amount DECIMAL(12,2) DEFAULT 0,
    exp_remarks TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 16. Sales Return Header
CREATE TABLE IF NOT EXISTS sales_return_header (
    srh_seqno SERIAL PRIMARY KEY,
    srh_billno TEXT, -- Reference to original bill
    srh_date DATE DEFAULT CURRENT_DATE,
    srh_custcode INT REFERENCES customer_master(cus_code),
    srh_amount DECIMAL(12,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 17. Sales Return Detail
CREATE TABLE IF NOT EXISTS sales_return_detail (
    srd_id SERIAL PRIMARY KEY,
    srd_seqno INT REFERENCES sales_return_header(srh_seqno) ON DELETE CASCADE,
    srd_product_code INT REFERENCES product_master(prod_code),
    srd_qty DECIMAL(12,2),
    srd_rate DECIMAL(12,2)
);

-- 18. Sales Order
CREATE TABLE IF NOT EXISTS sales_order (
    so_id SERIAL PRIMARY KEY,
    so_date DATE DEFAULT CURRENT_DATE,
    so_custcode INT REFERENCES customer_master(cus_code),
    so_product_code INT REFERENCES product_master(prod_code),
    so_qty DECIMAL(12,2),
    so_status TEXT DEFAULT 'Pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 19. Quotation
CREATE TABLE IF NOT EXISTS quotation_master (
    q_id SERIAL PRIMARY KEY,
    q_date DATE DEFAULT CURRENT_DATE,
    q_custname TEXT,
    q_amount DECIMAL(12,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- 20. App Configuration
CREATE TABLE IF NOT EXISTS app_config (
    config_key TEXT PRIMARY KEY,
    config_value TEXT,
    config_group TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert Default Config
INSERT INTO app_config (config_key, config_value, config_group) VALUES
('nrx_order_copy', 'true', 'sales'),
('auto_debit_note', '15', 'accounts'),
('allow_stock_edit', 'false', 'inventory')
ON CONFLICT (config_key) DO NOTHING;
