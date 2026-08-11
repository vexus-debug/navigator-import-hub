
CREATE OR REPLACE FUNCTION public.ld_case_production_snapshot()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE
  v_seniority text;
  v_grade text;
  v_rate numeric;
  v_lvl int;
BEGIN
  IF NEW.status = 'completed' AND (OLD.status IS DISTINCT FROM 'completed') THEN
    IF NEW.technician_id IS NOT NULL THEN
      SELECT COALESCE(seniority_level, 'Junior') INTO v_seniority FROM public.ld_staff WHERE id = NEW.technician_id;
      BEGIN
        v_lvl := v_seniority::int;
        v_grade := CASE
          WHEN v_lvl <= 3 THEN 'Junior'
          WHEN v_lvl <= 6 THEN 'Mid'
          ELSE 'Senior'
        END;
      EXCEPTION WHEN others THEN
        v_grade := COALESCE(v_seniority, 'Junior');
      END;
      NEW.technician_grade := v_grade;
      SELECT rate INTO v_rate FROM public.ld_stage_rates WHERE stage_id = NEW.stage_id AND grade = v_grade;
      NEW.amount_earned := COALESCE(v_rate, 0);
    END IF;
    IF NEW.completed_at IS NULL THEN NEW.completed_at := now(); END IF;
  ELSIF NEW.status <> 'completed' THEN
    NEW.amount_earned := 0;
    NEW.completed_at := NULL;
  END IF;
  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS ld_case_production_snapshot_trg ON public.ld_case_production;
CREATE TRIGGER ld_case_production_snapshot_trg
  BEFORE INSERT OR UPDATE ON public.ld_case_production
  FOR EACH ROW EXECUTE FUNCTION public.ld_case_production_snapshot();

UPDATE public.ld_case_production cp
SET technician_grade = sub.grade,
    amount_earned = COALESCE(sub.rate, 0)
FROM (
  SELECT cp2.id AS cp_id,
    CASE
      WHEN COALESCE(NULLIF(s.seniority_level,''), '1') ~ '^[0-9]+$' THEN
        CASE
          WHEN COALESCE(NULLIF(s.seniority_level,''), '1')::int <= 3 THEN 'Junior'
          WHEN COALESCE(NULLIF(s.seniority_level,''), '1')::int <= 6 THEN 'Mid'
          ELSE 'Senior'
        END
      ELSE COALESCE(NULLIF(s.seniority_level,''), 'Junior')
    END AS grade,
    sr.rate AS rate
  FROM public.ld_case_production cp2
  JOIN public.ld_staff s ON s.id = cp2.technician_id
  LEFT JOIN public.ld_stage_rates sr
    ON sr.stage_id = cp2.stage_id
   AND sr.grade = CASE
      WHEN COALESCE(NULLIF(s.seniority_level,''), '1') ~ '^[0-9]+$' THEN
        CASE
          WHEN COALESCE(NULLIF(s.seniority_level,''), '1')::int <= 3 THEN 'Junior'
          WHEN COALESCE(NULLIF(s.seniority_level,''), '1')::int <= 6 THEN 'Mid'
          ELSE 'Senior'
        END
      ELSE COALESCE(NULLIF(s.seniority_level,''), 'Junior')
    END
  WHERE cp2.status = 'completed'
) sub
WHERE cp.id = sub.cp_id;
