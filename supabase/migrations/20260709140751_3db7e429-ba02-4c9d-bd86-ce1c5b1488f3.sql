-- Auto-generate ld_cases.case_number starting at 9414
CREATE SEQUENCE IF NOT EXISTS public.ld_case_number_seq START WITH 9414 INCREMENT BY 1 MINVALUE 9414;

-- Advance sequence past any existing numeric case_numbers
DO $$
DECLARE
  max_num BIGINT;
BEGIN
  SELECT COALESCE(MAX(NULLIF(regexp_replace(case_number, '\D', '', 'g'), '')::BIGINT), 9413)
    INTO max_num FROM public.ld_cases WHERE case_number ~ '\d';
  IF max_num >= 9414 THEN
    PERFORM setval('public.ld_case_number_seq', max_num, true);
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.ld_cases_set_case_number()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.case_number IS NULL OR NEW.case_number = '' THEN
    NEW.case_number := nextval('public.ld_case_number_seq')::text;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_ld_cases_set_case_number ON public.ld_cases;
CREATE TRIGGER trg_ld_cases_set_case_number
BEFORE INSERT ON public.ld_cases
FOR EACH ROW EXECUTE FUNCTION public.ld_cases_set_case_number();

GRANT USAGE ON SEQUENCE public.ld_case_number_seq TO authenticated, service_role;