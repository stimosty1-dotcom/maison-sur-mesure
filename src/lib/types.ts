export interface StyleProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  body_notes: string | null;
  height_band: string | null;
  proportions: string | null;
  fit_priorities: string | null;
  neckline_affinity: string | null;
  sleeve_affinity: string | null;
  rise_affinity: string | null;
  palette: string | null;
  style_direction: string | null;
  inspiration_houses: string | null;
  fabric_affinity: string | null;
  print_affinity: string | null;
  signature_note: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export type StyleProfileDraft = Partial<
  Omit<StyleProfile, 'id' | 'user_id' | 'created_at' | 'updated_at'>
>;

export interface DesignProject {
  id: string;
  user_id: string;
  name: string;
  inspiration: string | null;
  category: string | null;
  silhouette: string | null;
  fabric: string | null;
  texture: string | null;
  finish: string | null;
  palette: string[];
  notes: string | null;
  status: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export type DesignProjectDraft = Omit<
  DesignProject,
  'id' | 'user_id' | 'created_at' | 'updated_at' | 'palette'
> & { palette: string[] };

export interface SavedLook {
  id: string;
  user_id: string;
  name: string;
  occasion: string | null;
  season: string | null;
  climate: string | null;
  palette: string[];
  items: Record<string, string>;
  notes: string | null;
  style_dna: Record<string, string>;
  created_at: string;
}

export type SavedLookDraft = Omit<
  SavedLook,
  'id' | 'user_id' | 'created_at' | 'palette' | 'items' | 'style_dna'
> & {
  palette: string[];
  items: Record<string, string>;
  style_dna: Record<string, string>;
};

export interface FavoriteReference {
  id: string;
  user_id: string;
  ref_key: string;
  title: string;
  label: string | null;
  description: string | null;
  image_url: string | null;
  category: string | null;
  created_at: string;
}
