
-- ld_cases: add missing columns used by UI
ALTER TABLE public.ld_cases
  ADD COLUMN IF NOT EXISTS is_urgent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS instructions text,
  ADD COLUMN IF NOT EXISTS job_description text,
  ADD COLUMN IF NOT EXISTS date_out date,
  ADD COLUMN IF NOT EXISTS original_technician_id uuid,
  ADD COLUMN IF NOT EXISTS started_date date,
  ADD COLUMN IF NOT EXISTS completed_date date,
  ADD COLUMN IF NOT EXISTS completion_type text,
  ADD COLUMN IF NOT EXISTS courier_name text,
  ADD COLUMN IF NOT EXISTS tracking_number text,
  ADD COLUMN IF NOT EXISTS delivery_notes text,
  ADD COLUMN IF NOT EXISTS qc_passed boolean,
  ADD COLUMN IF NOT EXISTS qc_passed_at timestamptz,
  ADD COLUMN IF NOT EXISTS qc_passed_by text;

-- ld_payments
ALTER TABLE public.ld_payments
  ADD COLUMN IF NOT EXISTS remark text;

-- ld_expenses
ALTER TABLE public.ld_expenses
  ADD COLUMN IF NOT EXISTS payment_method text,
  ADD COLUMN IF NOT EXISTS receipt_reference text;

-- ld_inventory
ALTER TABLE public.ld_inventory
  ADD COLUMN IF NOT EXISTS last_restocked date;

-- ld_credit_notes: add type (credit/debit) and note_number alias
ALTER TABLE public.ld_credit_notes
  ADD COLUMN IF NOT EXISTS type text NOT NULL DEFAULT 'credit',
  ADD COLUMN IF NOT EXISTS note_number text;
