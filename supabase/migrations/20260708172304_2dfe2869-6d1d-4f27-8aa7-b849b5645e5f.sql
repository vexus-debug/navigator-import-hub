ALTER TABLE public.ld_clients
  ADD COLUMN IF NOT EXISTS doctor_name text,
  ADD COLUMN IF NOT EXISTS clinic_code text;