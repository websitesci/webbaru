
CREATE TABLE public.extracurriculars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text[] NOT NULL DEFAULT '{}',
  category_label text,
  description text,
  detail_desc text,
  schedule text,
  image_url text,
  image_alt_text text,
  icon_name text DEFAULT 'Sparkles',
  color_class text DEFAULT 'text-primary',
  bg_class text DEFAULT 'bg-primary/10',
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.extracurriculars ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can do everything on extracurriculars"
ON public.extracurriculars FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public can read active extracurriculars"
ON public.extracurriculars FOR SELECT TO anon, authenticated
USING (is_active = true);

-- Also fix the RESTRICTIVE policies issue - recreate all as PERMISSIVE
-- blog_posts
DROP POLICY IF EXISTS "Admins can do everything on posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public can read published posts" ON public.blog_posts;

CREATE POLICY "Admins full access posts"
ON public.blog_posts FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public read published posts"
ON public.blog_posts FOR SELECT TO anon, authenticated
USING (status = 'published');

-- gallery_images
DROP POLICY IF EXISTS "Admins can do everything on gallery" ON public.gallery_images;
DROP POLICY IF EXISTS "Public can read active gallery images" ON public.gallery_images;

CREATE POLICY "Admins full access gallery"
ON public.gallery_images FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public read active gallery"
ON public.gallery_images FOR SELECT TO anon, authenticated
USING (is_active = true);

-- teachers
DROP POLICY IF EXISTS "Admins can do everything on teachers" ON public.teachers;
DROP POLICY IF EXISTS "Public can read active teachers" ON public.teachers;

CREATE POLICY "Admins full access teachers"
ON public.teachers FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public read active teachers"
ON public.teachers FOR SELECT TO anon, authenticated
USING (is_active = true);

-- contact_messages
DROP POLICY IF EXISTS "Admins can manage contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Anyone can submit contact message" ON public.contact_messages;

CREATE POLICY "Admins full access messages"
ON public.contact_messages FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anon submit messages"
ON public.contact_messages FOR INSERT TO anon, authenticated
WITH CHECK (true);

-- user_roles
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can read own roles" ON public.user_roles;

CREATE POLICY "Admins view all roles"
ON public.user_roles FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users read own roles"
ON public.user_roles FOR SELECT TO authenticated
USING (auth.uid() = user_id);
