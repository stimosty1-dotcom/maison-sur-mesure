import { useState } from 'react';
import { Shirt, Footprints, Gem, Layers, RefreshCw, Bookmark, MapPin, CloudSun, CalendarDays, Check, Pencil, Trash2, X } from 'lucide-react';
import { buildLookSuggestion, type LookSuggestion } from '../lib/recommendation';
import type { StyleProfile, SavedLook } from '../lib/types';
import { supabase } from '../lib/supabase';

interface Props {
  profile: StyleProfile | null;
  savedLooks: SavedLook[];
  onSaved: () => void;
}

const OCCASIONS = ['Trabalho', 'Jantar', 'Cocktail', 'Dia a dia', 'Café', 'Viagem', 'Celebração', 'Casa'];
const CLIMATES = ['Calor', 'Ameno', 'Frio', 'Chuva'];
const SEASONS = ['Primavera', 'Verão', 'Outono', 'Inverno'];

const SLOT_ICONS: Record<string, typeof Shirt> = {
  base: Shirt,
  camada: Layers,
  calcado: Footprints,
  acessorio: Gem,
};

const SLOT_LABELS: Record<string, string> = {
  base: 'Peça principal',
  camada: 'Camada',
  calcado: 'Calçado',
  acessorio: 'Acessório',
};

export default function ConsultantScreen({ profile, savedLooks, onSaved }: Props) {
  const [occasion, setOccasion] = useState('Jantar');
  const [climate, setClimate] = useState('Ameno');
  const [season, setSeason] = useState('Outono');
  const [seed, setSeed] = useState(0);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const look: LookSuggestion = buildLookSuggestion(
    { occasion, climate, season },
    profile,
    seed,
  );

  const regenerate = () => {
    setSeed((s) => s + 1);
    setSaved(false);
  };

  const saveLook = async () => {
    setSaving(true);
    const { error } = await supabase.from('saved_looks').insert({
      name: look.name,
      occasion,
      season,
      climate,
      palette: look.palette,
      items: Object.fromEntries(look.items.map((i) => [i.slot, `${i.label} — ${i.detail}`])),
      notes: look.notes.join('\n'),
      style_dna: look.styleDna,
    });
    if (!error) {
      setSaved(true);
      onSaved();
    }
    setSaving(false);
  };

  const startEdit = (l: SavedLook) => {
    setEditingId(l.id);
    setEditName(l.name);
    setEditNotes(l.notes ?? '');
  };

  const saveEdit = async () => {
    if (!editingId) return;
    await supabase
      .from('saved_looks')
      .update({ name: editName.trim() || 'Look sem título', notes: editNotes })
      .eq('id', editingId);
    setEditingId(null);
    onSaved();
  };

  const removeLook = async (id: string) => {
    await supabase.from('saved_looks').delete().eq('id', id);
    if (editingId === id) setEditingId(null);
    onSaved();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 animate-fade-up">
      <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
        Consultoria de estilo
      </p>
      <h1 className="text-4xl md:text-5xl mb-4">Componha o look</h1>
      <p className="font-sans-ui text-sm text-ink-muted max-w-2xl leading-relaxed mb-6">
        Diga onde você vai e como está o tempo. O sistema monta uma produção completa —
        com peças específicas, não genéricas — respeitando o seu perfil. Gere quantas
        direções diferentes quiser.
      </p>
      {savedLooks.length > 0 && (
        <p className="font-sans-ui text-[13px] text-ink-muted mb-14">
          Você tem {savedLooks.length} look{savedLooks.length > 1 ? 's' : ''} salvo{savedLooks.length > 1 ? 's' : ''} — pode editar ou excluir qualquer um deles abaixo.
        </p>
      )}

      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12">
        <div className="space-y-10 h-fit lg:sticky lg:top-24">
          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-4 flex items-center gap-2">
              <MapPin size={13} /> Ocasião
            </p>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((o) => (
                <button
                  key={o}
                  onClick={() => { setOccasion(o); setSeed(0); setSaved(false); }}
                  className={`font-sans-ui text-[13px] px-4 py-2 border transition-colors ${
                    occasion === o ? 'border-ink bg-ink text-cream' : 'border-ink/20 hover:border-ink/50'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-4 flex items-center gap-2">
              <CloudSun size={13} /> Clima
            </p>
            <div className="flex flex-wrap gap-2">
              {CLIMATES.map((c) => (
                <button
                  key={c}
                  onClick={() => { setClimate(c); setSaved(false); }}
                  className={`font-sans-ui text-[13px] px-4 py-2 border transition-colors ${
                    climate === c ? 'border-ink bg-ink text-cream' : 'border-ink/20 hover:border-ink/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted mb-4 flex items-center gap-2">
              <CalendarDays size={13} /> Estação
            </p>
            <div className="flex flex-wrap gap-2">
              {SEASONS.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSeason(s); setSaved(false); }}
                  className={`font-sans-ui text-[13px] px-4 py-2 border transition-colors ${
                    season === s ? 'border-ink bg-ink text-cream' : 'border-ink/20 hover:border-ink/50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {!profile && (
            <p className="font-sans-ui text-[13px] text-ink-muted bg-cream-deep border border-ink/15 p-4 leading-relaxed">
              Dica: preencha o seu perfil de vestibilidade para que as recomendações considerem
              as suas proporções e prioridades de caimento.
            </p>
          )}
        </div>

        {/* Look result */}
        <div>
          <div className="border border-ink/15">
            <div className="bg-ink text-cream p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-soft mb-2">
                    Produção sugerida
                  </p>
                  <h2 className="text-2xl md:text-3xl">{look.name}</h2>
                </div>
                <button
                  onClick={regenerate}
                  className="border border-cream/30 p-3 hover:bg-cream/10 transition-colors shrink-0"
                  aria-label="Nova direção de produção"
                >
                  <RefreshCw size={15} />
                </button>
              </div>
              <div className="flex gap-2">
                {look.palette.map((c, i) => (
                  <span key={i} className="w-10 h-10 rounded-full border border-cream/20" style={{ background: c }} />
                ))}
              </div>
            </div>

            <div className="divide-y divide-ink/10">
              {look.items.map((item) => {
                const Icon = SLOT_ICONS[item.slot] || Shirt;
                return (
                  <div key={item.slot} className="flex gap-5 p-6">
                    <span className="w-11 h-11 border border-ink/15 flex items-center justify-center shrink-0 text-gold-deep">
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-ink-muted mb-1">
                        {SLOT_LABELS[item.slot] || item.slot}
                      </p>
                      <p className="font-serif text-lg leading-snug">{item.label}</p>
                      <p className="font-sans-ui text-[13px] text-ink-muted mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-cream-deep p-6 space-y-3">
              <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-ink-muted mb-2">
                Parecer do ateliê
              </p>
              {look.notes.map((n, i) => (
                <p key={i} className="font-sans-ui text-[13px] leading-relaxed text-ink-soft flex gap-2">
                  <span className="text-gold-deep shrink-0">—</span> {n}
                </p>
              ))}
            </div>
          </div>

          <button
            onClick={saveLook}
            disabled={saving || saved}
            className="mt-6 w-full bg-ink text-cream font-sans-ui text-xs tracking-editorial uppercase py-4 hover:bg-ink-soft transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {saved ? (
              <><Check size={14} /> Salvo no meu ateliê</>
            ) : (
              <><Bookmark size={14} /> {saving ? 'Salvando…' : 'Salvar este look'}</>
            )}
          </button>
        </div>
      </div>

      {/* Looks salvos — editáveis */}
      {savedLooks.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl mb-8">Meus looks salvos</h2>
          <div className="space-y-4">
            {savedLooks.map((l) => (
              <article key={l.id} className="border border-ink/15">
                {editingId === l.id ? (
                  <div className="p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-ink-muted">
                        Editando look
                      </p>
                      <button
                        onClick={() => setEditingId(null)}
                        className="p-1 text-ink-muted hover:text-ink"
                        aria-label="Cancelar edição"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Nome do look"
                      className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm"
                    />
                    <textarea
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      rows={4}
                      placeholder="Notas sobre este look…"
                      className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm resize-none"
                    />
                    <button
                      onClick={saveEdit}
                      className="bg-ink text-cream font-sans-ui text-xs tracking-editorial uppercase px-6 py-3 hover:bg-ink-soft transition-colors flex items-center gap-2"
                    >
                      <Check size={13} /> Salvar alterações
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="bg-ink text-cream px-6 py-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-soft">
                          {[l.occasion, l.season, l.climate].filter(Boolean).join(' · ')}
                        </p>
                        <h3 className="font-serif text-xl mt-1">{l.name}</h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                          {(l.palette || []).map((c, i) => (
                            <span key={i} className="w-6 h-6 rounded-full border border-cream/20" style={{ background: c }} />
                          ))}
                        </div>
                        <button
                          onClick={() => startEdit(l)}
                          className="text-cream/60 hover:text-white transition-colors p-1"
                          aria-label="Editar look"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => removeLook(l.id)}
                          className="text-cream/60 hover:text-white transition-colors p-1"
                          aria-label="Excluir look"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans-ui text-[13px]">
                      {Object.entries(l.items || {}).map(([slot, label]) => (
                        <div key={slot}>
                          <p className="text-[10px] tracking-editorial uppercase text-ink-muted mb-1">{SLOT_LABELS[slot] || slot}</p>
                          <p className="leading-relaxed">{String(label)}</p>
                        </div>
                      ))}
                    </div>
                    {l.notes && (
                      <div className="px-6 pb-6">
                        <p className="font-sans-ui text-[12px] text-ink-muted leading-relaxed whitespace-pre-line">{l.notes}</p>
                      </div>
                    )}
                  </>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
