/*
# Add profile avatar photo

1. Modified Tables
- `style_profiles`: new nullable column `avatar_url` (text) — the user's profile photo URL.

2. Storage
- Create a PUBLIC bucket `avatars` (idempotent) for profile photos.
- RLS policies on `storage.objects` for this bucket:
  - SELECT: anyone (avatars are shown next to the user's name in the app).
  - INSERT / UPDATE / DELETE: only `authenticated`, restricted to a folder named with
    their own user id, so users can only manage their own avatar file.

3. Security
- No changes to table policies; `avatar_url` is covered by the existing table-level
  grants on `style_profiles` for `authenticated`.
- Idempotent: bucket insert uses ON CONFLICT; policies drop-then-create.
*/

ALTER TABLE style_profiles ADD COLUMN IF NOT EXISTS avatar_url text;

INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "avatars_public_read" ON storage.objects;
CREATE POLICY "avatars_public_read"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "avatars_own_insert" ON storage.objects;
CREATE POLICY "avatars_own_insert"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "avatars_own_update" ON storage.objects;
CREATE POLICY "avatars_own_update"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text)
WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "avatars_own_delete" ON storage.objects;
CREATE POLICY "avatars_own_delete"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);
