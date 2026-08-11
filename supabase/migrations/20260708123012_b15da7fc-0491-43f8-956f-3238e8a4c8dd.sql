
CREATE POLICY "anon_upload_case_submissions" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'case-submissions');
CREATE POLICY "staff_read_case_submissions" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'case-submissions' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'lab_receptionist'::app_role)));
CREATE POLICY "staff_delete_case_submissions" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'case-submissions' AND (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'lab_receptionist'::app_role)));
