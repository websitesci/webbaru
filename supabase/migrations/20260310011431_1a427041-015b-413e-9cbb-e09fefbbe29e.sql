
-- Drop all restrictive policies and recreate as permissive

-- blog_posts
DROP POLICY IF EXISTS "Admins can do everything on posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public can read published posts" ON public.blog_posts;

CREATE POLICY "Admins can do everything on posts"
ON public.blog_posts FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public can read published posts"
ON public.blog_posts FOR SELECT TO anon, authenticated
USING (status = 'published');

-- gallery_images
DROP POLICY IF EXISTS "Admins can do everything on gallery" ON public.gallery_images;
DROP POLICY IF EXISTS "Public can read active gallery images" ON public.gallery_images;

CREATE POLICY "Admins can do everything on gallery"
ON public.gallery_images FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public can read active gallery images"
ON public.gallery_images FOR SELECT TO anon, authenticated
USING (is_active = true);

-- teachers
DROP POLICY IF EXISTS "Admins can do everything on teachers" ON public.teachers;
DROP POLICY IF EXISTS "Public can read active teachers" ON public.teachers;

CREATE POLICY "Admins can do everything on teachers"
ON public.teachers FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Public can read active teachers"
ON public.teachers FOR SELECT TO anon, authenticated
USING (is_active = true);

-- contact_messages
DROP POLICY IF EXISTS "Admins can delete contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Admins can read all contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Admins can update contact messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Anyone can submit contact message" ON public.contact_messages;

CREATE POLICY "Admins can manage contact messages"
ON public.contact_messages FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can submit contact message"
ON public.contact_messages FOR INSERT TO anon, authenticated
WITH CHECK (true);

-- user_roles
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can read own roles" ON public.user_roles;

CREATE POLICY "Admins can view all roles"
ON public.user_roles FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can read own roles"
ON public.user_roles FOR SELECT TO authenticated
USING (auth.uid() = user_id);
