
-- Add tracking_code column for public case tracking
ALTER TABLE public.ld_cases ADD COLUMN IF NOT EXISTS tracking_code text UNIQUE;

-- Generator function: TRK + 8 uppercase alphanumeric chars, retries on collision
CREATE OR REPLACE FUNCTION public.ld_generate_tracking_code()
RETURNS text
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
  i int;
  exists_already boolean;
BEGIN
  LOOP
    code := 'TRK';
    FOR i IN 1..8 LOOP
      code := code || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    END LOOP;
    SELECT EXISTS(SELECT 1 FROM public.ld_cases WHERE tracking_code = code) INTO exists_already;
    EXIT WHEN NOT exists_already;
  END LOOP;
  RETURN code;
END;
$$;

-- Trigger to set tracking_code on insert if not provided
CREATE OR REPLACE FUNCTION public.ld_cases_set_tracking_code()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.tracking_code IS NULL OR NEW.tracking_code = '' THEN
    NEW.tracking_code := public.ld_generate_tracking_code();
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS ld_cases_tracking_code_biu ON public.ld_cases;
CREATE TRIGGER ld_cases_tracking_code_biu
BEFORE INSERT ON public.ld_cases
FOR EACH ROW EXECUTE FUNCTION public.ld_cases_set_tracking_code();

-- Backfill existing cases
UPDATE public.ld_cases
SET tracking_code = public.ld_generate_tracking_code()
WHERE tracking_code IS NULL;
