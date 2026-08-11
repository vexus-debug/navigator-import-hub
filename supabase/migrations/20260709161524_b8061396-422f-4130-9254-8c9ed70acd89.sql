
-- Production stages catalog
CREATE TABLE public.ld_production_stages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  stage_order integer NOT NULL,
  applies_to_category text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_production_stages TO authenticated;
GRANT ALL ON public.ld_production_stages TO service_role;
ALTER TABLE public.ld_production_stages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read stages" ON public.ld_production_stages FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth manage stages" ON public.ld_production_stages FOR ALL TO authenticated USING (true) WITH CHECK (true);

INSERT INTO public.ld_production_stages (name, stage_order, applies_to_category) VALUES
  ('Wax Pattern', 1, 'PFM'),
  ('Metal Trimming', 2, 'PFM'),
  ('Porcelain Build-up', 3, 'PFM');

-- Stage rates by grade
CREATE TABLE public.ld_stage_rates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stage_id uuid NOT NULL REFERENCES public.ld_production_stages(id) ON DELETE CASCADE,
  grade text NOT NULL,
  rate numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (stage_id, grade)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_stage_rates TO authenticated;
GRANT ALL ON public.ld_stage_rates TO service_role;
ALTER TABLE public.ld_stage_rates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read rates" ON public.ld_stage_rates FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth manage rates" ON public.ld_stage_rates FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Seed default rates
INSERT INTO public.ld_stage_rates (stage_id, grade, rate)
SELECT s.id, g.grade,
  CASE WHEN s.name='Porcelain Build-up' THEN
    CASE g.grade WHEN 'Junior' THEN 1500 WHEN 'Mid' THEN 1800 ELSE 2000 END
  ELSE
    CASE g.grade WHEN 'Junior' THEN 600 WHEN 'Mid' THEN 800 ELSE 1000 END
  END
FROM public.ld_production_stages s
CROSS JOIN (VALUES ('Junior'),('Mid'),('Senior')) g(grade);

-- Case production assignments
CREATE TABLE public.ld_case_production (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  stage_id uuid NOT NULL REFERENCES public.ld_production_stages(id),
  technician_id uuid REFERENCES public.ld_staff(id),
  technician_grade text,
  status text NOT NULL DEFAULT 'pending',
  amount_earned numeric NOT NULL DEFAULT 0,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (case_id, stage_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_case_production TO authenticated;
GRANT ALL ON public.ld_case_production TO service_role;
ALTER TABLE public.ld_case_production ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read prod" ON public.ld_case_production FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth manage prod" ON public.ld_case_production FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TRIGGER trg_case_prod_updated BEFORE UPDATE ON public.ld_case_production
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER trg_stage_rates_updated BEFORE UPDATE ON public.ld_stage_rates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Trigger: snapshot earnings when marked completed
CREATE OR REPLACE FUNCTION public.ld_case_production_snapshot()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
DECLARE
  v_grade text;
  v_rate numeric;
BEGIN
  IF NEW.status = 'completed' AND (OLD.status IS DISTINCT FROM 'completed') THEN
    IF NEW.technician_id IS NOT NULL THEN
      SELECT COALESCE(seniority_level,'Junior') INTO v_grade FROM public.ld_staff WHERE id = NEW.technician_id;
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
$$;

CREATE TRIGGER trg_case_prod_snapshot BEFORE INSERT OR UPDATE ON public.ld_case_production
  FOR EACH ROW EXECUTE FUNCTION public.ld_case_production_snapshot();
