
ALTER TABLE public.lab_contact_messages
  ADD COLUMN IF NOT EXISTS role text,
  ADD COLUMN IF NOT EXISTS service text,
  ADD COLUMN IF NOT EXISTS image_urls text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS admin_notes text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

GRANT INSERT ON public.lab_contact_messages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lab_contact_messages TO authenticated;
GRANT ALL ON public.lab_contact_messages TO service_role;

DROP POLICY IF EXISTS "auth can read contact" ON public.lab_contact_messages;
DROP POLICY IF EXISTS "auth can update contact" ON public.lab_contact_messages;
DROP POLICY IF EXISTS "auth can delete contact" ON public.lab_contact_messages;

CREATE POLICY "admin/receptionist can read submissions"
  ON public.lab_contact_messages FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'receptionist')
    OR public.has_role(auth.uid(), 'lab_receptionist')
  );

CREATE POLICY "admin/receptionist can update submissions"
  ON public.lab_contact_messages FOR UPDATE TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'receptionist')
    OR public.has_role(auth.uid(), 'lab_receptionist')
  );

CREATE POLICY "admin can delete submissions"
  ON public.lab_contact_messages FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS trg_lab_contact_messages_updated_at ON public.lab_contact_messages;
CREATE TRIGGER trg_lab_contact_messages_updated_at
  BEFORE UPDATE ON public.lab_contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
