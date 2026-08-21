
-- Drop all existing RESTRICTIVE policies and recreate as PERMISSIVE

-- blog_posts
DROP POLICY IF EXISTS "Admins can do everything on posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public can read published posts" ON public.blog_posts;
CREATE POLICY "Admins can do everything on posts" ON public.blog_posts FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Public can read published posts" ON public.blog_posts FOR SELECT TO anon, authenticated USING (status = 'published'::text);

-- contact_messages
DROP POLICY IF EXISTS "Admins can delete contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Admins can read all contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Admins can update contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Anyone can submit contact message" ON public.contact_messages;
CREATE POLICY "Admins can delete contact messages" ON public.contact_messages FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can read all contact messages" ON public.contact_messages FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update contact messages" ON public.contact_messages FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Anyone can submit contact message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);

-- gallery_images
DROP POLICY IF EXISTS "Admins can do everything on gallery" ON public.gallery_images;
DROP POLICY IF EXISTS "Public can read active gallery images" ON public.gallery_images;
CREATE POLICY "Admins can do everything on gallery" ON public.gallery_images FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Public can read active gallery images" ON public.gallery_images FOR SELECT TO anon, authenticated USING (is_active = true);

-- profiles
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);

-- registrations
DROP POLICY IF EXISTS "Admins can read all registrations" ON public.registrations;
DROP POLICY IF EXISTS "Admins can update registrations" ON public.registrations;
DROP POLICY IF EXISTS "Anyone can submit registration" ON public.registrations;
CREATE POLICY "Admins can read all registrations" ON public.registrations FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins can update registrations" ON public.registrations FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Anyone can submit registration" ON public.registrations FOR INSERT TO anon, authenticated WITH CHECK (true);

-- teachers
DROP POLICY IF EXISTS "Admins can do everything on teachers" ON public.teachers;
DROP POLICY IF EXISTS "Public can read active teachers" ON public.teachers;
CREATE POLICY "Admins can do everything on teachers" ON public.teachers FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Public can read active teachers" ON public.teachers FOR SELECT TO anon, authenticated USING (is_active = true);

-- user_roles
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
CREATE POLICY "Admins can view all roles" ON public.user_roles FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));
