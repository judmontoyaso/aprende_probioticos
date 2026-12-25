-- =====================================================
-- SEGURIDAD: solo un administrador puede escribir
-- Ejecutar en Supabase → SQL Editor. Se puede repetir sin problema.
--
-- Antes de ejecutarlo:
--   1. Authentication → Users → Add user (tu correo y una contraseña nueva).
--   2. Authentication → Sign In / Providers → desactiva "Allow new users to sign up".
-- Después, asigna el rol a esa cuenta (cambia el correo):
--   UPDATE auth.users
--   SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'
--   WHERE email = 'TU-CORREO';
-- =====================================================

BEGIN;

-- El rol sale de app_metadata, que el propio usuario no puede modificar.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql STABLE
SET search_path = ''
AS $$
  SELECT COALESCE(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
$$;

-- 1. Artículos y categorías: borrar TODAS las políticas previas, incluidas las
--    creadas a mano en el panel, y dejar solo las de aquí.
DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT policyname, tablename FROM pg_policies
    WHERE schemaname = 'public' AND tablename IN ('articles', 'categories')
  LOOP
    EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, p.tablename);
  END LOOP;
END $$;

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lectura de publicados" ON public.articles
  FOR SELECT USING (status = 'published');
CREATE POLICY "Admin gestiona articulos" ON public.articles
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Lectura de categorias" ON public.categories
  FOR SELECT USING (true);
CREATE POLICY "Admin gestiona categorias" ON public.categories
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- 2. La vista debe respetar las políticas de quien consulta.
ALTER VIEW public.articles_with_stats SET (security_invoker = true);

-- 3. Imágenes: solo el admin sube, cambia o borra en article-images.
--    Se quitan las políticas que nombran ese bucket; las de otros no se tocan.
DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND COALESCE(qual, '') || COALESCE(with_check, '') LIKE '%article-images%'
  LOOP
    EXECUTE format('DROP POLICY %I ON storage.objects', p.policyname);
  END LOOP;
END $$;

CREATE POLICY "article-images admin" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'article-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'article-images' AND public.is_admin());

COMMIT;

-- REVISIÓN: no debe aparecer ninguna política de escritura (INSERT, UPDATE,
-- DELETE o ALL) aparte de las tres "admin". Si sale otra en storage.objects,
-- permite escribir sin ser admin: bórrala o revísala.
SELECT schemaname, tablename, policyname, cmd, roles, qual, with_check
FROM pg_policies
WHERE (schemaname = 'public' AND tablename IN ('articles', 'categories'))
   OR (schemaname = 'storage' AND tablename = 'objects')
ORDER BY 1, 2, 3;
