
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'lab_receptionist';
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'lab_director';

INSERT INTO public.ld_expense_categories (name, is_active)
SELECT v.name, true
FROM (VALUES
  ('gas'),
  ('generator_repair'),
  ('job_delivery'),
  ('pick_up'),
  ('destination_of_delivered_jobs'),
  ('materials'),
  ('logistics'),
  ('equipment'),
  ('salaries'),
  ('staff_bonuses'),
  ('wax_pattern'),
  ('metal_trimming'),
  ('porcelain_building'),
  ('denture'),
  ('orthodontic_appliance')
) AS v(name)
WHERE NOT EXISTS (SELECT 1 FROM public.ld_expense_categories c WHERE c.name = v.name);
