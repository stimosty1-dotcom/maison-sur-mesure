import { useState } from 'react';
import { Heart, X } from 'lucide-react';
import { MOVEMENTS, PALETTES, FABRICS } from '../lib/atelierData';
import type { FavoriteReference } from '../lib/types';
import { supabase } from '../lib/supabase';

interface Props {
  favorites: FavoriteReference[];
  onSaved: () => void;
}

export default function ReferencesScreen({ favorites, onSaved }: Props) {
  const [selected, setSelected] = useState<typeof MOVEMENTS[number] | null>(null);
  const [justSaved, setJustSaved] = useState<string | null>(null);

  const isFav = (key: string) => favorites.some((f) => f.ref_key === key);

  const toggleFav = async (m: typeof MOVEMENTS[number]) => {
    const existing = favorites.find((f) => f.ref_key === m.key);
    if (existing) {
      await supabase.from('favorite_references').delete().eq('id', existing.id);
      onSaved();
      return;
    }
    await supabase.from('favorite_references').insert({
      ref_key: m.key,
      title: m.name,
      label: `${m.house} · ${m.era}`,
      description: m.description,
      image_url: m.image,
      category: 'movimento',
    });
    setJustSaved(m.key);
    setTimeout(() => setJustSaved(null), 1800);
    onSaved();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 animate-fade-up">
      <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
        Alta-costura e moda internacional
      </p>
      <h1 className="text-4xl md:text-5xl mb-4">O acervo</h1>
      <p className="font-sans-ui text-sm text-ink-muted max-w-2xl leading-relaxed mb-14">
        Escolas estéticas que definiram o luxo internacional. Salve as que conversam com a
        sua identidade — elas orientam as recomendações dos seus projetos e looks.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {MOVEMENTS.map((m) => (
          <article key={m.key} className="group">
            <div className="relative overflow-hidden aspect-[16/10] bg-cream-deep mb-5 cursor-pointer" onClick={() => setSelected(m)}>
              <img
                src={m.image}
                alt={m.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <button
                onClick={(e) => { e.stopPropagation(); toggleFav(m); }}
                className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center backdrop-blur-sm transition-colors ${
                  isFav(m.key) ? 'bg-gold-deep text-white' : 'bg-white/80 text-ink hover:bg-white'
                }`}
                aria-label={isFav(m.key) ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
              >
                <Heart size={16} fill={isFav(m.key) ? 'currentColor' : 'none'} />
              </button>
              {justSaved === m.key && (
                <span className="absolute bottom-4 left-4 bg-ink text-cream font-sans-ui text-[11px] tracking-editorial uppercase px-4 py-2 animate-fade-in">
                  Salvo no acervo
                </span>
              )}
            </div>
            <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-deep mb-2">
              {m.house} · {m.era}
            </p>
            <h2 className="text-2xl mb-3">{m.name}</h2>
            <p className="font-sans-ui text-[13px] text-ink-muted leading-relaxed mb-4">{m.description}</p>
            <div className="flex flex-wrap gap-2">
              {m.principles.map((p) => (
                <span key={p} className="font-sans-ui text-[11px] border border-ink/20 px-3 py-1 text-ink-soft">
                  {p}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Paletas e tecidos */}
      <section className="mt-24">
        <h2 className="text-3xl mb-3">Paletas de referência</h2>
        <p className="font-sans-ui text-sm text-ink-muted mb-10 max-w-xl leading-relaxed">
          Combinações cromáticas recorrentes na história das grandes casas — use como ponto
          de partida nos seus projetos.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {PALETTES.map((p) => (
            <div key={p.name} className="border border-ink/15">
              <div className="flex h-24">
                {p.colors.map((c, i) => (
                  <div key={i} className="flex-1 transition-all hover:flex-[2]" style={{ background: c }} />
                ))}
              </div>
              <div className="p-4">
                <p className="font-serif text-lg">{p.name}</p>
                <p className="font-sans-ui text-[12px] text-ink-muted mt-1">{p.description}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-3xl mb-3">Biblioteca de tecidos</h2>
        <p className="font-sans-ui text-sm text-ink-muted mb-10 max-w-xl leading-relaxed">
          Comportamento, peso e estação de cada fibra — a base técnica para escolher o
          caimento certo.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {FABRICS.map((f) => (
            <div key={f.name} className="border border-ink/15 p-4 hover:border-ink/40 transition-colors">
              <span className="block w-full h-14 mb-3 border border-ink/10" style={{ background: f.hex }} />
              <p className="font-sans-ui text-[13px]">{f.name}</p>
              <p className="font-sans-ui text-[11px] text-ink-muted mt-1 leading-relaxed">
                {f.family} · {f.weight} · {f.season}
              </p>
              <p className="font-sans-ui text-[11px] text-ink-soft mt-1">{f.behavior}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modal de movimento */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-cream max-w-2xl w-full max-h-[85vh] overflow-y-auto animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={selected.image} alt={selected.name} className="w-full h-64 md:h-80 object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/85 flex items-center justify-center hover:bg-white transition-colors"
                aria-label="Fechar"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-8">
              <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-deep mb-2">
                {selected.house} · {selected.era}
              </p>
              <h3 className="text-3xl mb-4">{selected.name}</h3>
              <p className="font-sans-ui text-sm leading-relaxed text-ink-soft mb-6">{selected.description}</p>
              <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-ink-muted mb-3">Princípios</p>
              <ul className="space-y-2 mb-8">
                {selected.principles.map((p) => (
                  <li key={p} className="font-sans-ui text-[13px] flex gap-3 items-baseline">
                    <span className="text-gold-deep">✦</span> {p}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => { toggleFav(selected); setSelected(null); }}
                className="w-full bg-ink text-cream font-sans-ui text-xs tracking-editorial uppercase py-4 hover:bg-ink-soft transition-colors flex items-center justify-center gap-2"
              >
                <Heart size={14} fill={isFav(selected.key) ? 'currentColor' : 'none'} />
                {isFav(selected.key) ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
