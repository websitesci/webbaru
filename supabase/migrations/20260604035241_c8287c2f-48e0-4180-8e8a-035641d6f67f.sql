
DROP POLICY IF EXISTS "Users read own applicant_docs" ON storage.objects;
DROP POLICY IF EXISTS "Users upload own applicant_docs" ON storage.objects;
DROP POLICY IF EXISTS "Users update own applicant_docs" ON storage.objects;
DROP POLICY IF EXISTS "Users delete own applicant_docs" ON storage.objects;

CREATE POLICY "Users read own applicant-docs"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'applicant-docs' AND (auth.uid()::text = (storage.foldername(name))[1] OR public.has_role(auth.uid(), 'admin')));

CREATE POLICY "Users upload own applicant-docs"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'applicant-docs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users update own applicant-docs"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'applicant-docs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users delete own applicant-docs"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'applicant-docs' AND (auth.uid()::text = (storage.foldername(name))[1] OR public.has_role(auth.uid(), 'admin')));
