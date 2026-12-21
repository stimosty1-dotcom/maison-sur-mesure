import { useEffect, useRef, useState } from 'react';
import { Save, Check, ImagePlus, X } from 'lucide-react';
import { STYLE_DNAS, PALETTES } from '../lib/atelierData';
import type { StyleProfile, StyleProfileDraft } from '../lib/types';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';

interface Props {
  profile: StyleProfile | null;
  onSaved: () => void;
}

const HEIGHT_BANDS = ['Compacta (até 1,62 m)', 'Média (1,62–1,75 m)', 'Alongada (acima de 1,75 m)'];
const PROPORTIONS = ['Ombros marcados', 'Ombros delicados', 'Cintura definida', 'Cintura reta', 'Troco longo', 'Pernas longas'];
const FITS = ['Ombro', 'Comprimento de manga', 'Comprimento de barra', 'Cintura', 'Decote', 'Largura de quadril'];
const NECKLINES = ['Decote V mediano', 'Decote redondo profundo', 'Gola alta estruturada', 'Decote enviesado', 'Decote nadador'];
const SLEEVES = ['Manga curta estruturada', 'Manga longa justa', 'Manga ampla', 'Manga 3/4', 'Sem manga'];
const RISES = ['Cintura alta', 'Cintura média', 'Cintura baixa'];
const FABRIC_AFF = ['Lã fria', 'Cashmere', 'Seda charmeuse', 'Linho lavado', 'Gabardine de algodão', 'Veludo de seda'];
const PRINT_AFF = ['Lisos absolutos', 'Estampas discretas', 'Estampas marcantes', 'Listras clássicas', 'Florais', 'Geométricos'];

const PROFILE_DRAFT_KEY = 'msm-profile-draft';

const PROFILE_FIELDS: (keyof StyleProfileDraft)[] = [
  'display_name', 'body_notes', 'height_band', 'proportions', 'fit_priorities',
  'neckline_affinity', 'sleeve_affinity', 'rise_affinity', 'palette',
  'style_direction', 'inspiration_houses', 'fabric_affinity', 'print_affinity',
  'signature_note',
];

function loadProfileDraft(): StyleProfileDraft | null {
  try {
    const raw = localStorage.getItem(PROFILE_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as StyleProfileDraft) : null;
  } catch {
    return null;
  }
}

export default function ProfileScreen({ profile, onSaved }: Props) {
  const { user } = useAuth();
  const avatarRef = useRef<HTMLInputElement>(null);
  const stored = useRef<StyleProfileDraft | null>(loadProfileDraft());
  const [draft, setDraft] = useState<StyleProfileDraft>(() => {
    if (stored.current) return stored.current;
    return {
      display_name: profile?.display_name ?? '',
      body_notes: profile?.body_notes ?? '',
      height_band: profile?.height_band ?? '',
      proportions: profile?.proportions ?? '',
      fit_priorities: profile?.fit_priorities ?? '',
      neckline_affinity: profile?.neckline_affinity ?? '',
      sleeve_affinity: profile?.sleeve_affinity ?? '',
      rise_affinity: profile?.rise_affinity ?? '',
      palette: profile?.palette ?? '',
      style_direction: profile?.style_direction ?? '',
      inspiration_houses: profile?.inspiration_houses ?? '',
      fabric_affinity: profile?.fabric_affinity ?? '',
      print_affinity: profile?.print_affinity ?? '',
      signature_note: profile?.signature_note ?? '',
    };
  });
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(profile?.avatar_url ?? null);

  useEffect(() => {
    localStorage.setItem(PROFILE_DRAFT_KEY, JSON.stringify(draft));
  }, [draft]);

  const set = (key: keyof StyleProfileDraft, value: string) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setSavedOk(false);
  };

  const onPickAvatar = (f: File | null) => {
    setAvatarFile(f);
    setAvatarPreview(f ? URL.createObjectURL(f) : profile?.avatar_url ?? null);
    setSavedOk(false);
  };

  const uploadAvatar = async (): Promise<string | null> => {
    if (!avatarFile || !user) return null;
    const ext = avatarFile.name.split('.').pop() || 'jpg';
    const path = `${user.id}/avatar.${ext}`;
    const { error: upErr } = await supabase.storage
      .from('avatars')
      .upload(path, avatarFile, { upsert: true });
    if (upErr) throw upErr;
    const { data } = supabase.storage.from('avatars').getPublicUrl(path);
    return data.publicUrl;
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      const avatarUrl = await uploadAvatar();
      const payload = Object.fromEntries(
        Object.entries(draft).map(([k, v]) => [k, v === '' ? null : v]),
      );
      if (avatarUrl) payload.avatar_url = avatarUrl;
      const { error: err } = profile
        ? await supabase.from('style_profiles').update(payload).eq('id', profile.id)
        : await supabase.from('style_profiles').insert(payload);
      if (err) throw err;
      setSavedOk(true);
      setAvatarFile(null);
      localStorage.removeItem(PROFILE_DRAFT_KEY);
      onSaved();
      setTimeout(() => setSavedOk(false), 2500);
    } catch {
      setError('Não foi possível salvar agora. Verifique a foto (poucos MB) e tente novamente.');
    }
    setSaving(false);
  };

  const chips = (key: keyof StyleProfileDraft, options: string[]) => (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => set(key, draft[key] === o ? '' : o)}
          className={`font-sans-ui text-[12px] px-3 py-1.5 border transition-colors ${
            draft[key] === o ? 'border-ink bg-ink text-cream' : 'border-ink/20 hover:border-ink/50'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );

  const multiChips = (key: keyof StyleProfileDraft, options: string[]) => {
    const selected = (draft[key] || '').split(', ').filter(Boolean);
    const toggle = (o: string) => {
      const next = selected.includes(o)
        ? selected.filter((s) => s !== o)
        : [...selected, o];
      set(key, next.join(', '));
    };
    return (
      <div>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => toggle(o)}
              className={`font-sans-ui text-[12px] px-3 py-1.5 border transition-colors ${
                selected.includes(o)
                  ? 'border-ink bg-ink text-cream'
                  : 'border-ink/20 hover:border-ink/50'
              }`}
            >
              {o}
            </button>
          ))}
        </div>
        {selected.length > 0 && (
          <p className="font-sans-ui text-[11px] text-ink-muted mt-2">
            Selecionado: {selected.join(' · ')}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-12 py-14 animate-fade-up">
      <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
        Perfil de vestibilidade
      </p>
      <h1 className="text-4xl md:text-5xl mb-4">Seu corpo, suas regras</h1>
      <p className="font-sans-ui text-sm text-ink-muted leading-relaxed mb-14 max-w-2xl">
        Este perfil orienta todas as recomendações da plataforma. Não existe corpo certo ou
        errado — apenas características que o ateliê respeita ao sugerir modelagens,
        comprimentos e caimentos.
      </p>

      <div className="space-y-12">
        <section className="flex items-center gap-8">
          <input
            ref={avatarRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onPickAvatar(e.target.files?.[0] ?? null)}
          />
          <div className="relative shrink-0">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Sua foto de perfil"
                className="w-24 h-24 rounded-full object-cover border border-ink/15"
              />
            ) : (
              <button
                onClick={() => avatarRef.current?.click()}
                className="w-24 h-24 rounded-full border border-dashed border-ink/30 hover:border-ink/60 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
                aria-label="Adicionar foto de perfil"
              >
                <ImagePlus size={22} />
              </button>
            )}
            {avatarPreview && (
              <button
                onClick={() => {
                  onPickAvatar(null);
                  if (avatarRef.current) avatarRef.current.value = '';
                  supabase.from('style_profiles').update({ avatar_url: null }).eq('id', profile?.id ?? '');
                }}
                className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-ink text-cream flex items-center justify-center"
                aria-label="Remover foto"
              >
                <X size={13} />
              </button>
            )}
          </div>
          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-2">
              Foto de perfil
            </p>
            <button
              onClick={() => avatarRef.current?.click()}
              className="font-sans-ui text-[13px] border-b border-ink pb-0.5 hover:text-gold-deep hover:border-gold-deep transition-colors"
            >
              {avatarPreview ? 'Trocar foto' : 'Escolher uma foto'}
            </button>
            <p className="font-sans-ui text-[11px] text-ink-muted mt-2">
              Aparece no seu ateliê. Opcional.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl mb-6 pb-3 border-b border-ink/15">Como você se chama</h2>
          <input
            value={draft.display_name ?? ''}
            onChange={(e) => set('display_name', e.target.value)}
            placeholder="Nome ou assinatura"
            className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
          />
        </section>

        <section>
          <h2 className="text-2xl mb-2 pb-3 border-b border-ink/15">Corpo e proporções</h2>
          <p className="font-sans-ui text-[13px] text-ink-muted mb-6 leading-relaxed">
            Marque todas as opções que se aplicam a você — as recomendações consideram cada
            uma delas em conjunto.
          </p>
          <p className="font-sans-ui text-[13px] text-ink-muted mb-6 leading-relaxed">
            Informações descritivas — usadas apenas para acertar modelagem, nunca para
            classificar ou julgar.
          </p>
          <div className="space-y-8">
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">Linha vertical (altura)</p>
              {chips('height_band', HEIGHT_BANDS)}
            </div>
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                Equilíbrio de proporções <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantas quiser)</span>
              </p>
              {multiChips('proportions', PROPORTIONS)}
            </div>
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                O que o caimento precisa acertar primeiro <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantas quiser)</span>
              </p>
              {multiChips('fit_priorities', FITS)}
            </div>
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Conte livremente sobre o seu corpo e vestibilidade
              </label>
              <textarea
                value={draft.body_notes ?? ''}
                onChange={(e) => set('body_notes', e.target.value)}
                rows={3}
                placeholder="Ex.: tenho ombros largos e gosto de peças que não marquem a cintura; prefiro mangas mais longas que o padrão…"
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm resize-none transition-colors"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl mb-6 pb-3 border-b border-ink/15">Preferências de modelagem</h2>
          <div className="space-y-8">
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                Decotes que você prefere <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantos quiser)</span>
              </p>
              {multiChips('neckline_affinity', NECKLINES)}
            </div>
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                Mangas <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantas quiser)</span>
              </p>
              {multiChips('sleeve_affinity', SLEEVES)}
            </div>
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                Subida das calças <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantas quiser)</span>
              </p>
              {multiChips('rise_affinity', RISES)}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl mb-6 pb-3 border-b border-ink/15">Identidade estética</h2>
          <div className="space-y-8">
            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">Direção de estilo</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {STYLE_DNAS.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => set('style_direction', draft.style_direction === d.label ? '' : d.label)}
                    className={`text-left border p-4 transition-colors ${
                      draft.style_direction === d.label ? 'border-ink bg-ink text-cream' : 'border-ink/15 hover:border-ink/40'
                    }`}
                  >
                    <p className="font-serif text-lg">{d.label}</p>
                    <p className={`font-sans-ui text-[12px] mt-1 leading-snug ${draft.style_direction === d.label ? 'text-cream/70' : 'text-ink-muted'}`}>
                      {d.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">Paleta de assinatura</p>
              <div className="space-y-2">
                {PALETTES.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => set('palette', draft.palette === p.name ? '' : p.name)}
                    className={`w-full flex items-center gap-4 border p-3 transition-colors ${
                      draft.palette === p.name ? 'border-ink bg-cream-deep' : 'border-ink/15 hover:border-ink/40'
                    }`}
                  >
                    <span className="flex gap-1 shrink-0">
                      {p.colors.map((c, i) => (
                        <span key={i} className="w-6 h-6 rounded-full border border-ink/10" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="text-left">
                      <span className="font-sans-ui text-[13px] block">{p.name}</span>
                      <span className="font-sans-ui text-[11px] text-ink-muted">{p.description}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                  Tecido de afinidade <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantos quiser)</span>
                </p>
                {multiChips('fabric_affinity', FABRIC_AFF)}
              </div>
              <div>
                <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-3">
                  Estampas <span className="normal-case tracking-normal text-ink-muted/60">(escolha quantas quiser)</span>
                </p>
                {multiChips('print_affinity', PRINT_AFF)}
              </div>
            </div>

            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Casas e movimentos que te inspiram
              </label>
              <input
                value={draft.inspiration_houses ?? ''}
                onChange={(e) => set('inspiration_houses', e.target.value)}
                placeholder="Ex.: minimalismo milanês, alfaiataria britânica, vanguarda japonesa…"
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
              />
            </div>

            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Sua assinatura de estilo (uma frase)
              </label>
              <input
                value={draft.signature_note ?? ''}
                onChange={(e) => set('signature_note', e.target.value)}
                placeholder="Ex.: elegante sem esforço, sempre com um toque inesperado."
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
              />
            </div>
          </div>
        </section>

        {error && (
          <p className="font-sans-ui text-sm text-red-800 bg-red-50 border border-red-200 px-4 py-3">{error}</p>
        )}

        <button
          onClick={save}
          disabled={saving}
          className="w-full bg-ink text-cream font-sans-ui text-xs tracking-editorial uppercase py-4 hover:bg-ink-soft transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {savedOk ? <><Check size={15} /> Perfil salvo</> : <><Save size={14} /> {saving ? 'Salvando…' : 'Salvar perfil'}</>}
        </button>
      </div>
    </div>
  );
}
