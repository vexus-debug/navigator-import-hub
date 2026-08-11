
ALTER TABLE public.ld_external_lab_payments
  ADD COLUMN IF NOT EXISTS units numeric,
  ADD COLUMN IF NOT EXISTS unit_type text;
