import { useMemo, useRef, useState, useEffect } from 'react';
import { Plus, Sparkles, ImagePlus, Pencil, Trash2, X, Check } from 'lucide-react';
import { FABRICS, SILHOUETTES } from '../lib/atelierData';
import { buildDesignSuggestion } from '../lib/recommendation';
import type { StyleProfile, DesignProject } from '../lib/types';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';

interface Props {
  profile: StyleProfile | null;
  projects: DesignProject[];
  onSaved: () => void;
}

const CATEGORIES = ['Vestido', 'Blusa', 'Calça', 'Saia', 'Casaco / Blazer', 'Palito / Trench'];
const FINISHES = ['Costura invisível', 'Bainha à mão', 'Pesponto aparente', 'Forro completo', 'Punho estruturado'];

const DRAFT_KEY = 'msm-studio-draft';

interface StudioDraft {
  name: string;
  inspiration: string;
  category: string;
  silhouette: string;
  fabric: string;
  finish: string;
  palette: string[];
  notes: string;
  editingId: string | null;
  savedPhotoUrl: string | null;
}

const DEFAULT_DRAFT: StudioDraft = {
  name: '',
  inspiration: '',
  category: CATEGORIES[0],
  silhouette: '',
  fabric: '',
  finish: FINISHES[0],
  palette: [],
  notes: '',
  editingId: null,
  savedPhotoUrl: null,
};

function loadDraft(): StudioDraft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<StudioDraft>;
    return {
      ...DEFAULT_DRAFT,
      ...parsed,
      category: CATEGORIES.includes(parsed.category as string) ? parsed.category! : CATEGORIES[0],
      finish: FINISHES.includes(parsed.finish as string) ? parsed.finish! : FINISHES[0],
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export default function StudioScreen({ profile, projects, onSaved }: Props) {
  const { user } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);

  const initial = useRef<StudioDraft>(loadDraft());
  const [name, setName] = useState(initial.current.name);
  const [inspiration, setInspiration] = useState(initial.current.inspiration);
  const [category, setCategory] = useState(initial.current.category);
  const [silhouette, setSilhouette] = useState(initial.current.silhouette);
  const [fabric, setFabric] = useState(initial.current.fabric);
  const [finish, setFinish] = useState(initial.current.finish);
  const [palette, setPalette] = useState<string[]>(initial.current.palette);
  const [notes, setNotes] = useState(initial.current.notes);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(initial.current.savedPhotoUrl);

  const [editingId, setEditingId] = useState<string | null>(initial.current.editingId);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const draft: StudioDraft = {
      name,
      inspiration,
      category,
      silhouette,
      fabric,
      finish,
      palette,
      notes,
      editingId,
      savedPhotoUrl: photoPreview && photoPreview.startsWith('http') ? photoPreview : null,
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  }, [name, inspiration, category, silhouette, fabric, finish, palette, notes, editingId, photoPreview]);

  const suggestion = useMemo(
    () => buildDesignSuggestion(profile, category, inspiration.length + (editingId?.length ?? 0)),
    [profile, category, inspiration, editingId],
  );

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setInspiration('');
    setNotes('');
    setPalette([]);
    setSilhouette('');
    setFabric('');
    setFinish(FINISHES[0]);
    setPhotoFile(null);
    setPhotoPreview(null);
    if (fileRef.current) fileRef.current.value = '';
    localStorage.removeItem(DRAFT_KEY);
  };

  const startEdit = (p: DesignProject) => {
    setEditingId(p.id);
    setName(p.name);
    setInspiration(p.inspiration ?? '');
    setCategory(CATEGORIES.includes(p.category || '') ? p.category! : CATEGORIES[0]);
    setSilhouette(p.silhouette || '');
    setFabric(p.fabric || '');
    setFinish(FINISHES.includes(p.finish || '') ? p.finish! : FINISHES[0]);
    setPalette(p.palette || []);
    setNotes(p.notes ?? '');
    setPhotoFile(null);
    setPhotoPreview(p.image_url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onPickPhoto = (f: File | null) => {
    setPhotoFile(f);
    setPhotoPreview(f ? URL.createObjectURL(f) : null);
  };

  const uploadPhoto = async (): Promise<string | null> => {
    if (!photoFile || !user) return null;
    const ext = photoFile.name.split('.').pop() || 'jpg';
    const path = `${user.id}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from('design-photos')
      .upload(path, photoFile, { upsert: true });
    if (error) throw error;
    const { data } = supabase.storage.from('design-photos').getPublicUrl(path);
    return data.publicUrl;
  };

  const save = async () => {
    if (!name.trim()) {
      setMessage('Dê um nome à peça antes de salvar.');
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      let imageUrl: string | undefined;
      if (photoFile) {
        const uploaded = await uploadPhoto();
        if (uploaded) imageUrl = uploaded;
      }
      const payload: Record<string, unknown> = {
        name: name.trim(),
        inspiration: inspiration.trim() || null,
        category,
        silhouette: silhouette || suggestion.silhouette,
        fabric: fabric || suggestion.fabric,
        finish,
        palette: palette.length ? palette : suggestion.palette,
        notes: notes.trim() || null,
      };
      if (imageUrl) payload.image_url = imageUrl;

      const { error } = editingId
        ? await supabase.from('design_projects').update(payload).eq('id', editingId)
        : await supabase.from('design_projects').insert(payload);
      if (error) throw error;
      setMessage(editingId ? 'Peça atualizada.' : 'Peça salva no seu ateliê.');
      resetForm();
      onSaved();
    } catch {
      setMessage('Não foi possível salvar agora. Verifique a foto (máx. alguns MB) e tente novamente.');
    }
    setSaving(false);
  };

  const removeProject = async (id: string) => {
    await supabase.from('design_projects').delete().eq('id', id);
    if (editingId === id) resetForm();
    onSaved();
  };

  const previewPalette = palette.length ? palette : suggestion.palette;

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 animate-fade-up">
      <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
        Estúdio de design
      </p>
      <h1 className="text-4xl md:text-5xl mb-4">
        {editingId ? 'Editar peça' : 'Crie a sua peça'}
      </h1>
      <p className="font-sans-ui text-sm text-ink-muted max-w-2xl leading-relaxed mb-14">
        Parta de uma referência com foto, defina modelagem e tecido, e visualize a proposta
        antes de confeccionar. Todas as peças salvas podem ser editadas ou excluídas a
        qualquer momento.
      </p>

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12">
        <div className="space-y-10">
          {/* Foto */}
          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
              Foto da peça <span className="normal-case tracking-normal text-ink-muted/60">(referência, esboço ou visualização)</span>
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onPickPhoto(e.target.files?.[0] ?? null)}
            />
            {photoPreview ? (
              <div className="relative w-48 aspect-[3/4] border border-ink/15 overflow-hidden group">
                <img src={photoPreview} alt="Prévia da peça" className="w-full h-full object-cover" />
                <button
                  onClick={() => onPickPhoto(null)}
                  className="absolute top-2 right-2 w-8 h-8 bg-white/85 flex items-center justify-center hover:bg-white transition-colors"
                  aria-label="Remover foto"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => fileRef.current?.click()}
                className="w-full border border-dashed border-ink/30 hover:border-ink/60 transition-colors p-8 flex flex-col items-center gap-3 text-ink-muted hover:text-ink"
              >
                <ImagePlus size={22} />
                <span className="font-sans-ui text-[13px]">Adicionar foto da peça</span>
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Nome da peça
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Trench de linho cru"
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
              />
            </div>
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
              Referência ou ideia
            </label>
            <textarea
              value={inspiration}
              onChange={(e) => setInspiration(e.target.value)}
              rows={3}
              placeholder="Ex.: um trench da alfaiataria britânica, mas em linho lavado, com botões de madrepérola…"
              className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm resize-none transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-5">
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted">
                Modelagem
              </p>
              <button
                onClick={() => {
                  setSilhouette(suggestion.silhouette);
                  setFabric(suggestion.fabric);
                  setPalette(suggestion.palette);
                  setMessage('Sugestão aplicada: modelagem, tecido e paleta harmonizados com o seu perfil.');
                }}
                className="font-sans-ui text-[11px] tracking-editorial uppercase flex items-center gap-2 text-gold-deep hover:text-ink transition-colors"
              >
                <Sparkles size={13} /> Aplicar sugestão do ateliê
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {SILHOUETTES.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setSilhouette(s.name)}
                  className={`text-left border p-4 transition-colors ${
                    silhouette === s.name
                      ? 'border-ink bg-ink text-cream'
                      : 'border-ink/15 hover:border-ink/40'
                  }`}
                >
                  <p className="font-serif text-lg">{s.name}</p>
                  <p className={`font-sans-ui text-[12px] leading-snug mt-1 ${silhouette === s.name ? 'text-cream/70' : 'text-ink-muted'}`}>
                    {s.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-5">
              Tecido
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {FABRICS.slice(0, 9).map((f) => (
                <button
                  key={f.name}
                  onClick={() => setFabric(f.name)}
                  className={`flex items-center gap-3 border px-4 py-3 text-left transition-colors ${
                    fabric === f.name ? 'border-ink bg-cream-deep' : 'border-ink/15 hover:border-ink/40'
                  }`}
                >
                  <span className="w-8 h-8 rounded-full border border-ink/10 shrink-0" style={{ background: f.hex }} />
                  <span>
                    <span className="font-sans-ui text-[13px] block">{f.name}</span>
                    <span className="font-sans-ui text-[11px] text-ink-muted">{f.weight} · caimento {f.drapes}/5</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Acabamento
              </label>
              <select
                value={finish}
                onChange={(e) => setFinish(e.target.value)}
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm"
              >
                {FINISHES.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Anotações do ateliê
              </label>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Detalhes de confecção…"
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Preview + lista editável */}
        <aside className="space-y-6">
          <div className="lg:sticky lg:top-24 border border-ink/15">
            {photoPreview ? (
              <div className="aspect-[3/4] relative overflow-hidden bg-cream-deep">
                <img src={photoPreview} alt="Visualização" className="w-full h-full object-cover" />
                <div className="absolute inset-0 mix-blend-multiply" style={{ background: previewPalette[0], opacity: 0.18 }} />
              </div>
            ) : (
              <div className="aspect-[3/4] relative overflow-hidden bg-cream-deep">
                <img
                  src={
                    SILHOUETTES.find((s) => s.name === (silhouette || suggestion.silhouette))?.image ||
                    SILHOUETTES[0].image
                  }
                  alt="Visualização da modelagem"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 mix-blend-multiply" style={{ background: previewPalette[0], opacity: 0.28 }} />
              </div>
            )}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-5 pointer-events-none">
              <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-white/80">Visualização</p>
              <p className="font-serif text-white text-lg">{name || 'Peça sem título'}</p>
            </div>
            <div className="p-6 space-y-4 font-sans-ui text-[13px]">
              <p className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-muted">Modelagem</span>
                <span>{silhouette || suggestion.silhouette}</span>
              </p>
              <p className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-muted">Tecido</span>
                <span>{fabric || suggestion.fabric}</span>
              </p>
              <p className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-muted">Decote sugerido</span>
                <span>{suggestion.neckline}</span>
              </p>
              <p className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-muted">Manga sugerida</span>
                <span>{suggestion.sleeve}</span>
              </p>
              <p className="flex justify-between border-b border-ink/10 pb-2">
                <span className="text-ink-muted">Comprimento</span>
                <span>{suggestion.length}</span>
              </p>
              <div>
                <p className="text-ink-muted mb-2">Paleta</p>
                <div className="flex gap-2">
                  {previewPalette.map((c, i) => (
                    <span key={`${c}-${i}`} className="w-8 h-8 rounded-full border border-ink/10" style={{ background: c }} />
                  ))}
                </div>
              </div>
              <ul className="pt-2 space-y-2">
                {suggestion.notes.slice(0, 4).map((n, i) => (
                  <li key={i} className="text-[12px] text-ink-muted leading-relaxed flex gap-2">
                    <span className="text-gold-deep">—</span> {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {message && (
            <p className="font-sans-ui text-[13px] bg-cream-deep border border-ink/15 px-4 py-3 leading-relaxed">
              {message}
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={save}
              disabled={saving}
              className="flex-1 bg-ink text-cream font-sans-ui text-xs tracking-editorial uppercase py-4 hover:bg-ink-soft transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving ? 'Salvando…' : editingId ? 'Salvar alterações' : 'Salvar no meu ateliê'}
            </button>
            {editingId && (
              <button
                onClick={resetForm}
                className="border border-ink/25 font-sans-ui text-xs tracking-editorial uppercase px-6 hover:border-ink transition-colors"
              >
                Cancelar
              </button>
            )}
          </div>

          {projects.length > 0 && (
            <div className="pt-4">
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-4">
                Minhas peças ({projects.length}) — clique para editar
              </p>
              <div className="space-y-3">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className={`flex items-center gap-3 border-b border-ink/10 pb-3 cursor-pointer group ${editingId === p.id ? 'opacity-60' : ''}`}
                    onClick={() => startEdit(p)}
                  >
                    {p.image_url ? (
                      <img src={p.image_url} alt="" className="w-12 h-12 object-cover border border-ink/10 shrink-0" />
                    ) : (
                      <div className="flex -space-x-1 shrink-0">
                        {(p.palette || []).slice(0, 3).map((c, i) => (
                          <span key={i} className="w-5 h-5 rounded-full border border-cream" style={{ background: c }} />
                        ))}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-sans-ui text-[13px] truncate">{p.name}</p>
                      <p className="font-sans-ui text-[11px] text-ink-muted">{p.category} · {p.silhouette}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); startEdit(p); }}
                      className="p-1.5 text-ink-muted hover:text-ink transition-colors"
                      aria-label="Editar peça"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); removeProject(p.id); }}
                      className="p-1.5 text-ink-muted hover:text-red-800 transition-colors"
                      aria-label="Excluir peça"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
