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
  v_units int;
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

      SELECT GREATEST(COALESCE(NULLIF(regexp_replace(COALESCE(tooth_number, ''), '\D', '', 'g'), '')::int, 1), 1)
        INTO v_units
        FROM public.ld_cases WHERE id = NEW.case_id;

      NEW.amount_earned := COALESCE(v_rate, 0) * COALESCE(v_units, 1);
    END IF;
    IF NEW.completed_at IS NULL THEN NEW.completed_at := now(); END IF;
  ELSIF NEW.status <> 'completed' THEN
    NEW.amount_earned := 0;
    NEW.completed_at := NULL;
  END IF;
  RETURN NEW;
END;
$function$;