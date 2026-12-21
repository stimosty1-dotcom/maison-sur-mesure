/*
# Create MMSD style platform tables (multi-user, owner-scoped)

1. New Tables
- `style_profiles` — one per user: body characteristics (proportions, measurements in general
  bands, fit preferences, vertical line), aesthetic preferences (palette, style direction,
  inspiration houses/movements, fabric and print affinities), and an open self-description.
  No aesthetic judgment fields: body data is descriptive, never evaluative.
- `design_projects` — garment design studio projects: name, inspiration, category, silhouette,
  fabric, texture, finish, palette (jsonb array of hex colors), notes, status.
- `saved_looks` — composed looks: name, occasion, season/climate, palette, item list (jsonb),
  styling notes, and a computed style-dna summary (jsonb) written at save time.
- `favorite_references` — references the user saved from the atelier/movements library:
  title, house/movement inspiration label, description, image url, category.

2. Modified Tables
- none.

3. Security
- Enable RLS on all four tables.
- Grant SELECT/INSERT/UPDATE/DELETE to `authenticated` only (app has sign-in).
- Owner-scoped CRUD policies (auth.uid() = user_id), 4 separate policies per table,
  no `FOR ALL`. `user_id uuid NOT NULL DEFAULT auth.uid()` so client inserts may omit it.
- References `auth.users(id) ON DELETE CASCADE`.
- Unique index on `style_profiles.user_id` (one profile per user).

4. Notes
- No aesthetic classification of bodies is stored; all fields are descriptive preferences.
- jsonb columns are intentional for flexible palette/item structures.
*/

CREATE TABLE IF NOT EXISTS style_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  body_notes text,
  height_band text,
  proportions text,
  fit_priorities text,
  neckline_affinity text,
  sleeve_affinity text,
  rise_affinity text,
  palette text,
  style_direction text,
  inspiration_houses text,
  fabric_affinity text,
  print_affinity text,
  signature_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS design_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  inspiration text,
  category text,
  silhouette text,
  fabric text,
  texture text,
  finish text,
  palette jsonb NOT NULL DEFAULT '[]'::jsonb,
  notes text,
  status text NOT NULL DEFAULT 'ideia',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS saved_looks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  occasion text,
  season text,
  climate text,
  palette jsonb NOT NULL DEFAULT '[]'::jsonb,
  items jsonb NOT NULL DEFAULT '{}'::jsonb,
  notes text,
  style_dna jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS favorite_references (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  ref_key text NOT NULL,
  title text NOT NULL,
  label text,
  description text,
  image_url text,
  category text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS style_profiles_user_id_key ON style_profiles(user_id);

ALTER TABLE style_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_looks ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorite_references ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON style_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON design_projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON saved_looks TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON favorite_references TO authenticated;

DROP POLICY IF EXISTS "select_own_style_profiles" ON style_profiles;
CREATE POLICY "select_own_style_profiles" ON style_profiles FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_style_profiles" ON style_profiles;
CREATE POLICY "insert_own_style_profiles" ON style_profiles FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_style_profiles" ON style_profiles;
CREATE POLICY "update_own_style_profiles" ON style_profiles FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_style_profiles" ON style_profiles;
CREATE POLICY "delete_own_style_profiles" ON style_profiles FOR DELETE
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "select_own_design_projects" ON design_projects;
CREATE POLICY "select_own_design_projects" ON design_projects FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_design_projects" ON design_projects;
CREATE POLICY "insert_own_design_projects" ON design_projects FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_design_projects" ON design_projects;
CREATE POLICY "update_own_design_projects" ON design_projects FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_design_projects" ON design_projects;
CREATE POLICY "delete_own_design_projects" ON design_projects FOR DELETE
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "select_own_saved_looks" ON saved_looks;
CREATE POLICY "select_own_saved_looks" ON saved_looks FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_saved_looks" ON saved_looks;
CREATE POLICY "insert_own_saved_looks" ON saved_looks FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_saved_looks" ON saved_looks;
CREATE POLICY "update_own_saved_looks" ON saved_looks FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_saved_looks" ON saved_looks;
CREATE POLICY "delete_own_saved_looks" ON saved_looks FOR DELETE
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "select_own_favorite_references" ON favorite_references;
CREATE POLICY "select_own_favorite_references" ON favorite_references FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_favorite_references" ON favorite_references;
CREATE POLICY "insert_own_favorite_references" ON favorite_references FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_favorite_references" ON favorite_references;
CREATE POLICY "delete_own_favorite_references" ON favorite_references FOR DELETE
TO authenticated USING (auth.uid() = user_id);
