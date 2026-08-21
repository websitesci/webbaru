
-- Allow editors to manage blog_posts
CREATE POLICY "Editors can manage posts"
ON public.blog_posts
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'editor'::app_role))
WITH CHECK (public.has_role(auth.uid(), 'editor'::app_role));
