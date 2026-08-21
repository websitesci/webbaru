ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS has_set_password boolean NOT NULL DEFAULT false;

CREATE OR REPLACE FUNCTION public.has_password_by_phone(_phone text)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((SELECT has_set_password FROM public.profiles WHERE phone_number = _phone LIMIT 1), false)
$$;

GRANT EXECUTE ON FUNCTION public.has_password_by_phone(text) TO anon, authenticated;