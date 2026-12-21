/*
# Add project photos and file storage

1. Modified Tables
- `design_projects`: new nullable column `image_url` (text) — optional photo the user
  uploads of the piece being designed (reference sketch, fabric swatch, or visualization).

2. Storage
- Create a PUBLIC bucket `design-photos` (idempotent) so uploaded garment photos can be
  displayed directly by URL. Photos are design references, not sensitive data.
- RLS policies on `storage.objects` for the bucket:
  - SELECT: anyone (public read of design reference photos).
  - INSERT / UPDATE / DELETE: only `authenticated`, and only inside a folder named with
    their own user id (`(storage.foldername(name))[1] = auth.uid()`), so users can only
    manage their own files.

3. Security
- No changes to existing table policies; `image_url` is covered by existing grants
  (table-level INSERT/UPDATE already granted to `authenticated`).
- Bucket creation is idempotent (`ON CONFLICT DO NOTHING`); policies drop-then-create.
*/

ALTER TABLE design_projects ADD COLUMN IF NOT EXISTS image_url text;

INSERT INTO storage.buckets (id, name, public)
VALUES ('design-photos', 'design-photos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "design_photos_public_read" ON storage.objects;
CREATE POLICY "design_photos_public_read"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'design-photos');

DROP POLICY IF EXISTS "design_photos_own_insert" ON storage.objects;
CREATE POLICY "design_photos_own_insert"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'design-photos' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "design_photos_own_update" ON storage.objects;
CREATE POLICY "design_photos_own_update"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'design-photos' AND (storage.foldername(name))[1] = auth.uid()::text)
WITH CHECK (bucket_id = 'design-photos' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "design_photos_own_delete" ON storage.objects;
CREATE POLICY "design_photos_own_delete"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'design-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
