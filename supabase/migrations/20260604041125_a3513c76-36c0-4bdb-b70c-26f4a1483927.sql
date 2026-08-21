-- 1. Create spmb_leads table
CREATE TABLE public.spmb_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_name text NOT NULL,
  student_name text NOT NULL,
  whatsapp_number text NOT NULL,
  status text NOT NULL DEFAULT 'LEAD',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_spmb_leads_whatsapp ON public.spmb_leads(whatsapp_number);
CREATE INDEX idx_spmb_leads_status ON public.spmb_leads(status);

-- 2. Grants
GRANT SELECT, INSERT, UPDATE ON public.spmb_leads TO authenticated;
GRANT INSERT ON public.spmb_leads TO anon;
GRANT ALL ON public.spmb_leads TO service_role;

-- 3. RLS
ALTER TABLE public.spmb_leads ENABLE ROW LEVEL SECURITY;

-- 4. Policies
-- Anyone (anon + authenticated) can submit a new lead
CREATE POLICY "Public can submit lead"
ON public.spmb_leads
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Admin: full access
CREATE POLICY "Admin manage leads"
ON public.spmb_leads
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Authenticated parent can read their own lead (by matching profiles.phone_number)
CREATE POLICY "Parent reads own lead"
ON public.spmb_leads
FOR SELECT
TO authenticated
USING (
  whatsapp_number = (SELECT phone_number FROM public.profiles WHERE id = auth.uid())
);

-- 5. Updated_at trigger
CREATE TRIGGER trg_spmb_leads_updated_at
BEFORE UPDATE ON public.spmb_leads
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Public helper to gate OTP login (returns true if WA has PAID status)
CREATE OR REPLACE FUNCTION public.is_whatsapp_paid(_phone text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.spmb_leads
    WHERE whatsapp_number = _phone
      AND status = 'PAID'
  )
$$;

GRANT EXECUTE ON FUNCTION public.is_whatsapp_paid(text) TO anon, authenticated;

-- 7. Link documents to lead
ALTER TABLE public.documents ADD COLUMN IF NOT EXISTS lead_id uuid REFERENCES public.spmb_leads(id) ON DELETE CASCADE;
ALTER TABLE public.documents ADD COLUMN IF NOT EXISTS whatsapp_number text;
CREATE INDEX IF NOT EXISTS idx_documents_lead ON public.documents(lead_id);