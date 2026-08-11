CREATE TABLE IF NOT EXISTS public.ld_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_name text NOT NULL DEFAULT 'Inductance Dental Lab',
  phone text, email text, address text, logo_url text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_settings ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_settings TO authenticated;
GRANT ALL ON public.ld_settings TO service_role;
CREATE POLICY "auth_read_ld_settings" ON public.ld_settings FOR SELECT TO authenticated USING (true);
CREATE POLICY "admin_write_ld_settings" ON public.ld_settings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE TABLE IF NOT EXISTS public.ld_clients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_name text NOT NULL, contact_person text, phone text, email text,
  address text, city text, status text NOT NULL DEFAULT 'active', notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_clients ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_clients TO authenticated;
GRANT ALL ON public.ld_clients TO service_role;
CREATE POLICY "auth_rw_ld_clients" ON public.ld_clients FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name text NOT NULL, role text, specialty text, seniority_level text,
  phone text, email text, status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_staff ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_staff TO authenticated;
GRANT ALL ON public.ld_staff TO service_role;
CREATE POLICY "auth_rw_ld_staff" ON public.ld_staff FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_work_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, description text, base_price numeric NOT NULL DEFAULT 0,
  estimated_days integer, category text, allocation_price numeric,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_work_types ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_work_types TO authenticated;
GRANT ALL ON public.ld_work_types TO service_role;
CREATE POLICY "auth_rw_ld_work_types" ON public.ld_work_types FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_number text,
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  patient_name text,
  work_type_id uuid REFERENCES public.ld_work_types(id) ON DELETE SET NULL,
  work_type_name text,
  assigned_technician_id uuid REFERENCES public.ld_staff(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending',
  received_date date, due_date date, delivered_date date,
  lab_fee numeric NOT NULL DEFAULT 0, discount numeric NOT NULL DEFAULT 0,
  deposit_amount numeric NOT NULL DEFAULT 0, net_amount numeric,
  is_paid boolean NOT NULL DEFAULT false,
  tooth_number text, shade text, job_instructions text[], remark text,
  delivery_method text, notes text,
  courier_amount numeric NOT NULL DEFAULT 0,
  express_surcharge numeric NOT NULL DEFAULT 0,
  clasp_units integer NOT NULL DEFAULT 0,
  clasp_cost numeric NOT NULL DEFAULT 0,
  gingival_masking boolean NOT NULL DEFAULT false,
  gingival_masking_cost numeric NOT NULL DEFAULT 0,
  repeat_of_case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  bonus_reassign_tech_id uuid REFERENCES public.ld_staff(id) ON DELETE SET NULL,
  external_lab_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_cases ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_cases TO authenticated;
GRANT ALL ON public.ld_cases TO service_role;
CREATE POLICY "auth_rw_ld_cases" ON public.ld_cases FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE INDEX IF NOT EXISTS idx_ld_cases_client ON public.ld_cases(client_id);
CREATE INDEX IF NOT EXISTS idx_ld_cases_tech ON public.ld_cases(assigned_technician_id);
CREATE INDEX IF NOT EXISTS idx_ld_cases_status ON public.ld_cases(status);

CREATE TABLE IF NOT EXISTS public.ld_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number text,
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  patient_name text,
  invoice_date date NOT NULL DEFAULT CURRENT_DATE,
  due_date date, date_from date, date_to date,
  subtotal numeric NOT NULL DEFAULT 0, discount numeric NOT NULL DEFAULT 0,
  total_amount numeric NOT NULL DEFAULT 0, amount_paid numeric NOT NULL DEFAULT 0,
  deposit_amount numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'unpaid', notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_invoices ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_invoices TO authenticated;
GRANT ALL ON public.ld_invoices TO service_role;
CREATE POLICY "auth_rw_ld_invoices" ON public.ld_invoices FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_invoice_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid REFERENCES public.ld_invoices(id) ON DELETE CASCADE,
  lab_case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  date_in date, code text, patient_name text, job_description text,
  units numeric NOT NULL DEFAULT 1, unit_price numeric NOT NULL DEFAULT 0,
  total_cost numeric NOT NULL DEFAULT 0, amount_paid numeric NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_invoice_items ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_invoice_items TO authenticated;
GRANT ALL ON public.ld_invoice_items TO service_role;
CREATE POLICY "auth_rw_ld_invoice_items" ON public.ld_invoice_items FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id uuid REFERENCES public.ld_invoices(id) ON DELETE SET NULL,
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  amount numeric NOT NULL DEFAULT 0,
  payment_date date NOT NULL DEFAULT CURRENT_DATE,
  payment_method text, reference text, notes text, recorded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_payments ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_payments TO authenticated;
GRANT ALL ON public.ld_payments TO service_role;
CREATE POLICY "auth_rw_ld_payments" ON public.ld_payments FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid, category text, description text NOT NULL,
  amount numeric NOT NULL DEFAULT 0,
  expense_date date NOT NULL DEFAULT CURRENT_DATE,
  vendor text, receipt_url text, notes text, recorded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_expenses ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_expenses TO authenticated;
GRANT ALL ON public.ld_expenses TO service_role;
CREATE POLICY "auth_rw_ld_expenses" ON public.ld_expenses FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_expense_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_expense_categories ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_expense_categories TO authenticated;
GRANT ALL ON public.ld_expense_categories TO service_role;
CREATE POLICY "auth_rw_ld_expense_categories" ON public.ld_expense_categories FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_inventory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_name text NOT NULL, category text, quantity numeric NOT NULL DEFAULT 0,
  unit text, unit_cost numeric, reorder_level numeric,
  supplier text, location text, notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_inventory ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_inventory TO authenticated;
GRANT ALL ON public.ld_inventory TO service_role;
CREATE POLICY "auth_rw_ld_inventory" ON public.ld_inventory FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_external_labs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, contact_person text, phone text, email text, address text,
  specialties text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'active', notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_external_labs ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_external_labs TO authenticated;
GRANT ALL ON public.ld_external_labs TO service_role;
CREATE POLICY "auth_rw_ld_external_labs" ON public.ld_external_labs FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_outsourced_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  external_lab_id uuid REFERENCES public.ld_external_labs(id) ON DELETE SET NULL,
  sent_date date, expected_return_date date, actual_return_date date,
  cost numeric NOT NULL DEFAULT 0, status text NOT NULL DEFAULT 'sent',
  notes text, created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_outsourced_cases ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_outsourced_cases TO authenticated;
GRANT ALL ON public.ld_outsourced_cases TO service_role;
CREATE POLICY "auth_rw_ld_outsourced_cases" ON public.ld_outsourced_cases FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_external_lab_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_lab_id uuid REFERENCES public.ld_external_labs(id) ON DELETE SET NULL,
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  amount numeric NOT NULL DEFAULT 0,
  payment_date date NOT NULL DEFAULT CURRENT_DATE,
  payment_method text, reference text, notes text, recorded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_external_lab_payments ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_external_lab_payments TO authenticated;
GRANT ALL ON public.ld_external_lab_payments TO service_role;
CREATE POLICY "auth_rw_ld_external_lab_payments" ON public.ld_external_lab_payments FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_number text,
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  shipment_date date NOT NULL DEFAULT CURRENT_DATE,
  delivery_method text NOT NULL DEFAULT 'pickup',
  courier_name text, tracking_number text,
  status text NOT NULL DEFAULT 'pending',
  total_cases integer NOT NULL DEFAULT 0,
  notes text, dispatched_by uuid, dispatched_at timestamptz,
  rider_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  proof_of_delivery_url text, delivered_at timestamptz,
  created_by uuid, created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_shipments ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_shipments TO authenticated;
GRANT ALL ON public.ld_shipments TO service_role;
CREATE POLICY "auth_rw_ld_shipments" ON public.ld_shipments FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_shipment_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id uuid REFERENCES public.ld_shipments(id) ON DELETE CASCADE,
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_shipment_cases ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_shipment_cases TO authenticated;
GRANT ALL ON public.ld_shipment_cases TO service_role;
CREATE POLICY "auth_rw_ld_shipment_cases" ON public.ld_shipment_cases FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_pickup_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  pickup_date date NOT NULL, pickup_time text,
  pickup_type text NOT NULL DEFAULT 'pickup',
  driver_name text, driver_phone text,
  rider_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'scheduled',
  estimated_cases integer, notes text, proof_of_delivery_url text,
  completed_at timestamptz, created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_pickup_schedules ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_pickup_schedules TO authenticated;
GRANT ALL ON public.ld_pickup_schedules TO service_role;
CREATE POLICY "auth_rw_ld_pickup_schedules" ON public.ld_pickup_schedules FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, model text, serial_number text,
  purchase_date date, warranty_expiry date,
  status text NOT NULL DEFAULT 'operational', location text, notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_equipment ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_equipment TO authenticated;
GRANT ALL ON public.ld_equipment TO service_role;
CREATE POLICY "auth_rw_ld_equipment" ON public.ld_equipment FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_equipment_maintenance (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id uuid REFERENCES public.ld_equipment(id) ON DELETE CASCADE,
  maintenance_type text NOT NULL, maintenance_date date NOT NULL,
  next_maintenance_date date, performed_by text, cost numeric,
  description text, notes text, created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_equipment_maintenance ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_equipment_maintenance TO authenticated;
GRANT ALL ON public.ld_equipment_maintenance TO service_role;
CREATE POLICY "auth_rw_ld_equipment_maintenance" ON public.ld_equipment_maintenance FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_recurring_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  work_type_id uuid REFERENCES public.ld_work_types(id) ON DELETE SET NULL,
  work_type_name text NOT NULL DEFAULT '',
  patient_name text NOT NULL DEFAULT '',
  frequency text NOT NULL DEFAULT 'monthly',
  next_due_date date, last_generated_date date,
  lab_fee numeric NOT NULL DEFAULT 0, shade text, instructions text,
  is_active boolean NOT NULL DEFAULT true, created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_recurring_orders ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_recurring_orders TO authenticated;
GRANT ALL ON public.ld_recurring_orders TO service_role;
CREATE POLICY "auth_rw_ld_recurring_orders" ON public.ld_recurring_orders FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_client_prices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE CASCADE,
  work_type_id uuid REFERENCES public.ld_work_types(id) ON DELETE CASCADE,
  custom_price numeric NOT NULL DEFAULT 0, allocation_price numeric,
  discount_percent numeric, effective_from date, effective_to date,
  notes text, created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_client_prices ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_client_prices TO authenticated;
GRANT ALL ON public.ld_client_prices TO service_role;
CREATE POLICY "auth_rw_ld_client_prices" ON public.ld_client_prices FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_warranties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  warranty_months integer NOT NULL DEFAULT 12,
  start_date date NOT NULL DEFAULT CURRENT_DATE, end_date date,
  status text NOT NULL DEFAULT 'active', claim_date date,
  claim_reason text, claim_resolution text, notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_warranties ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_warranties TO authenticated;
GRANT ALL ON public.ld_warranties TO service_role;
CREATE POLICY "auth_rw_ld_warranties" ON public.ld_warranties FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_communications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  communication_type text NOT NULL DEFAULT 'call',
  direction text NOT NULL DEFAULT 'outbound',
  subject text, content text, contact_person text,
  communicated_by uuid, communicated_by_name text,
  communicated_at timestamptz NOT NULL DEFAULT now(),
  follow_up_required boolean NOT NULL DEFAULT false, follow_up_date date,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_communications ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_communications TO authenticated;
GRANT ALL ON public.ld_communications TO service_role;
CREATE POLICY "auth_rw_ld_communications" ON public.ld_communications FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_digital_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  file_name text NOT NULL, file_url text NOT NULL,
  file_type text NOT NULL DEFAULT 'document',
  file_size_kb numeric, description text,
  uploaded_by uuid, uploaded_by_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_digital_files ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_digital_files TO authenticated;
GRANT ALL ON public.ld_digital_files TO service_role;
CREATE POLICY "auth_rw_ld_digital_files" ON public.ld_digital_files FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_shade_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shade_code text NOT NULL, shade_name text NOT NULL,
  shade_system text NOT NULL DEFAULT 'Vita Classical',
  color_hex text, image_url text, description text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_shade_library ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_shade_library TO authenticated;
GRANT ALL ON public.ld_shade_library TO service_role;
CREATE POLICY "auth_rw_ld_shade_library" ON public.ld_shade_library FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_technician_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  technician_id uuid REFERENCES public.ld_staff(id) ON DELETE CASCADE,
  work_type_id uuid REFERENCES public.ld_work_types(id) ON DELETE CASCADE,
  proficiency_level text NOT NULL DEFAULT 'beginner',
  certified boolean NOT NULL DEFAULT false, certification_date date,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_technician_skills ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_technician_skills TO authenticated;
GRANT ALL ON public.ld_technician_skills TO service_role;
CREATE POLICY "auth_rw_ld_technician_skills" ON public.ld_technician_skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_case_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_case_id uuid REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  image_url text NOT NULL, description text, uploaded_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_case_images ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_case_images TO authenticated;
GRANT ALL ON public.ld_case_images TO service_role;
CREATE POLICY "auth_rw_ld_case_images" ON public.ld_case_images FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_case_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_case_id uuid REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  note text NOT NULL, user_id uuid, user_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_case_notes ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_case_notes TO authenticated;
GRANT ALL ON public.ld_case_notes TO service_role;
CREATE POLICY "auth_rw_ld_case_notes" ON public.ld_case_notes FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_case_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_case_id uuid REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  field_changed text NOT NULL, old_value text, new_value text,
  changed_by uuid, changed_by_name text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_case_history ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_case_history TO authenticated;
GRANT ALL ON public.ld_case_history TO service_role;
CREATE POLICY "auth_rw_ld_case_history" ON public.ld_case_history FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_quality_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_case_id uuid REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  check_item text NOT NULL, is_passed boolean,
  checked_by uuid, checked_by_name text, checked_at timestamptz, notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_quality_checks ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_quality_checks TO authenticated;
GRANT ALL ON public.ld_quality_checks TO service_role;
CREATE POLICY "auth_rw_ld_quality_checks" ON public.ld_quality_checks FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_case_materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE CASCADE,
  inventory_id uuid REFERENCES public.ld_inventory(id) ON DELETE SET NULL,
  material_name text NOT NULL, quantity_used numeric NOT NULL DEFAULT 0,
  unit text, unit_cost numeric NOT NULL DEFAULT 0, total_cost numeric NOT NULL DEFAULT 0,
  used_by uuid, used_at timestamptz NOT NULL DEFAULT now(), notes text
);
ALTER TABLE public.ld_case_materials ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_case_materials TO authenticated;
GRANT ALL ON public.ld_case_materials TO service_role;
CREATE POLICY "auth_rw_ld_case_materials" ON public.ld_case_materials FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_credit_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid REFERENCES public.ld_clients(id) ON DELETE SET NULL,
  invoice_id uuid REFERENCES public.ld_invoices(id) ON DELETE SET NULL,
  case_id uuid REFERENCES public.ld_cases(id) ON DELETE SET NULL,
  credit_number text, amount numeric NOT NULL DEFAULT 0, reason text,
  status text NOT NULL DEFAULT 'issued',
  issued_date date NOT NULL DEFAULT CURRENT_DATE, notes text, created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_credit_notes ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_credit_notes TO authenticated;
GRANT ALL ON public.ld_credit_notes TO service_role;
CREATE POLICY "auth_rw_ld_credit_notes" ON public.ld_credit_notes FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_activity_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL, description text NOT NULL,
  entity_type text, entity_id uuid, user_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_activity_log ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_activity_log TO authenticated;
GRANT ALL ON public.ld_activity_log TO service_role;
CREATE POLICY "auth_read_ld_activity_log" ON public.ld_activity_log FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth_insert_ld_activity_log" ON public.ld_activity_log FOR INSERT TO authenticated WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_salary_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id uuid NOT NULL REFERENCES public.ld_staff(id) ON DELETE CASCADE,
  basic_percentage numeric NOT NULL DEFAULT 0,
  output_percentage numeric NOT NULL DEFAULT 0,
  effective_from date NOT NULL DEFAULT CURRENT_DATE, effective_to date,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_salary_config ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_salary_config TO authenticated;
GRANT ALL ON public.ld_salary_config TO service_role;
CREATE POLICY "auth_rw_ld_salary_config" ON public.ld_salary_config FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_salary_deductions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id uuid NOT NULL REFERENCES public.ld_staff(id) ON DELETE CASCADE,
  period_start date NOT NULL, period_end date NOT NULL,
  deduction_type text NOT NULL, amount numeric NOT NULL DEFAULT 0, notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_salary_deductions ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_salary_deductions TO authenticated;
GRANT ALL ON public.ld_salary_deductions TO service_role;
CREATE POLICY "auth_rw_ld_salary_deductions" ON public.ld_salary_deductions FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_staff_revenue_allocations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id uuid REFERENCES public.ld_staff(id) ON DELETE SET NULL,
  period_start date, period_end date, total_cases integer,
  basic_amount numeric, output_amount numeric, bonus_amount numeric,
  deductions numeric, net_amount numeric, notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_staff_revenue_allocations ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_staff_revenue_allocations TO authenticated;
GRANT ALL ON public.ld_staff_revenue_allocations TO service_role;
CREATE POLICY "auth_rw_ld_staff_revenue_alloc" ON public.ld_staff_revenue_allocations FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.ld_salary_rates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stage text NOT NULL CHECK (stage IN (
    'wax_pattern','metal_trimming','porcelain_building',
    'denture','orthodontic','bonus',
    'material','logistics','equipment','salary','repeat_fine'
  )),
  grade text CHECK (grade IN ('OL','SL','PL','CL','AL') OR grade IS NULL),
  rate_naira numeric, percentage numeric,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.ld_salary_rates ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ld_salary_rates TO authenticated;
GRANT ALL ON public.ld_salary_rates TO service_role;
CREATE POLICY "auth_read_ld_salary_rates" ON public.ld_salary_rates FOR SELECT TO authenticated USING (true);
CREATE POLICY "admin_manage_ld_salary_rates" ON public.ld_salary_rates FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

INSERT INTO public.ld_salary_rates (stage, grade, rate_naira) VALUES
  ('wax_pattern','OL',600),('wax_pattern','SL',700),('wax_pattern','PL',800),('wax_pattern','CL',900),('wax_pattern','AL',1000),
  ('metal_trimming','OL',600),('metal_trimming','SL',700),('metal_trimming','PL',800),('metal_trimming','CL',900),('metal_trimming','AL',1000),
  ('porcelain_building','OL',1500),('porcelain_building','SL',1500),('porcelain_building','PL',1600),('porcelain_building','CL',1700),('porcelain_building','AL',2000)
ON CONFLICT DO NOTHING;

INSERT INTO public.ld_salary_rates (stage, grade, percentage) VALUES
  ('denture',NULL,20),('orthodontic',NULL,20),('bonus',NULL,5),
  ('material',NULL,30),('logistics',NULL,20),('equipment',NULL,20),('salary',NULL,20),('repeat_fine',NULL,25)
ON CONFLICT DO NOTHING;

DO $$
DECLARE t text;
BEGIN
  FOR t IN SELECT unnest(ARRAY[
    'ld_settings','ld_clients','ld_staff','ld_work_types','ld_cases',
    'ld_invoices','ld_expenses','ld_inventory','ld_external_labs',
    'ld_outsourced_cases','ld_recurring_orders','ld_client_prices',
    'ld_warranties','ld_shade_library','ld_technician_skills',
    'ld_salary_config','ld_equipment','ld_credit_notes',
    'ld_pickup_schedules','ld_salary_rates',
    'profiles','staff','patients','appointments','invoices',
    'lab_allocation_rules','revenue_allocation_rules','staff_allocation_rules',
    'lab_invoices','clinic_external_labs','clinic_lab_work_types',
    'lab_orders','clinical_notes','prescriptions','treatment_plans','dental_chart_entries'
  ])
  LOOP
    EXECUTE format(
      'DROP TRIGGER IF EXISTS trg_%1$s_updated_at ON public.%1$s;
       CREATE TRIGGER trg_%1$s_updated_at BEFORE UPDATE ON public.%1$s
         FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();', t);
  END LOOP;
END $$;