import { Heart, Trash2, Sparkles } from 'lucide-react';
import type { DesignProject, SavedLook, FavoriteReference, StyleProfile } from '../lib/types';
import { supabase } from '../lib/supabase';

const SLOT_LABELS: Record<string, string> = {
  base: 'Peça principal',
  camada: 'Camada',
  calcado: 'Calçado',
  acessorio: 'Acessório',
};

interface Props {
  profile: StyleProfile | null;
  projects: DesignProject[];
  looks: SavedLook[];
  favorites: FavoriteReference[];
  onRefresh: () => void;
  onNavigate: (tab: string) => void;
}

export default function AtelierScreen({ profile, projects, looks, favorites, onRefresh, onNavigate }: Props) {
  const removeProject = async (id: string) => {
    await supabase.from('design_projects').delete().eq('id', id);
    onRefresh();
  };

  const removeLook = async (id: string) => {
    await supabase.from('saved_looks').delete().eq('id', id);
    onRefresh();
  };

  const removeFav = async (id: string) => {
    await supabase.from('favorite_references').delete().eq('id', id);
    onRefresh();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 animate-fade-up">
      <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
        Área pessoal
      </p>
      <h1 className="text-4xl md:text-5xl mb-4">
        {profile?.display_name ? `Ateliê de ${profile.display_name}` : 'Meu ateliê'}
      </h1>
      {profile?.avatar_url && (
        <img
          src={profile.avatar_url}
          alt="Seu perfil"
          className="w-20 h-20 rounded-full object-cover border border-ink/15 mb-6"
        />
      )}
      <p className="font-sans-ui text-sm text-ink-muted max-w-2xl leading-relaxed mb-14">
        Tudo o que você criou e salvou: peças em desenvolvimento, looks compostos e as
        referências que orientam a sua identidade estética.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          { n: projects.length, l: 'Peças em design', tab: 'estudio' },
          { n: looks.length, l: 'Looks salvos', tab: 'consultoria' },
          { n: favorites.length, l: 'Referências favoritas', tab: 'referencias' },
        ].map((s) => (
          <button
            key={s.tab}
            onClick={() => onNavigate(s.tab)}
            className="border border-ink/15 p-6 text-left hover:border-ink transition-colors"
          >
            <p className="text-5xl font-light text-gold-deep">{s.n}</p>
            <p className="font-sans-ui text-[12px] tracking-editorial uppercase text-ink-muted mt-2">{s.l}</p>
          </button>
        ))}
      </div>

      {/* Perfil resumo */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">Perfil de vestibilidade</h2>
          <button
            onClick={() => onNavigate('perfil')}
            className="font-sans-ui text-[11px] tracking-editorial uppercase border-b border-ink pb-0.5 hover:text-gold-deep hover:border-gold-deep transition-colors"
          >
            {profile ? 'Editar' : 'Criar perfil'}
          </button>
        </div>
        {profile ? (
          <div className="bg-cream-deep p-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans-ui text-[13px]">
            {[
              { l: 'Direção', v: profile.style_direction },
              { l: 'Paleta', v: profile.palette },
              { l: 'Altura', v: profile.height_band },
              { l: 'Proporções', v: profile.proportions },
              { l: 'Prioridade de caimento', v: profile.fit_priorities },
              { l: 'Decote', v: profile.neckline_affinity },
              { l: 'Tecido', v: profile.fabric_affinity },
              { l: 'Estampas', v: profile.print_affinity },
            ].filter((x) => x.v).map((x) => (
              <div key={x.l}>
                <p className="text-[10px] tracking-editorial uppercase text-ink-muted mb-1">{x.l}</p>
                <p>{x.v}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="font-sans-ui text-[13px] text-ink-muted border border-dashed border-ink/25 p-8 text-center">
            Seu perfil ainda não foi criado — ele é a base de todas as recomendações.
          </p>
        )}
      </section>

      {/* Projetos */}
      <section className="mb-16">
        <h2 className="text-2xl mb-6">Peças em design</h2>
        {projects.length === 0 ? (
          <p className="font-sans-ui text-[13px] text-ink-muted border border-dashed border-ink/25 p-8 text-center">
            Nenhuma peça ainda. Comece no estúdio de design.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article key={p.id} className="border border-ink/15 group">
                {p.image_url ? (
                  <div className="aspect-[16/10] overflow-hidden bg-cream-deep">
                    <img src={p.image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="flex h-24">
                    {(p.palette && p.palette.length ? p.palette : ['#D6C6A8']).map((c, i) => (
                      <div key={i} className="flex-1" style={{ background: c }} />
                    ))}
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-deep">{p.category}</p>
                      <h3 className="font-serif text-xl mt-1">{p.name}</h3>
                    </div>
                    <button
                      onClick={() => removeProject(p.id)}
                      className="text-ink-muted hover:text-red-800 transition-colors p-1"
                      aria-label="Excluir peça"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  {p.inspiration && (
                    <p className="font-sans-ui text-[12px] text-ink-muted mt-2 leading-relaxed line-clamp-2">{p.inspiration}</p>
                  )}
                  <div className="flex flex-wrap gap-2 mt-4 font-sans-ui text-[11px] text-ink-soft">
                    {p.silhouette && <span className="border border-ink/15 px-2 py-0.5">{p.silhouette}</span>}
                    {p.fabric && <span className="border border-ink/15 px-2 py-0.5">{p.fabric}</span>}
                    {p.finish && <span className="border border-ink/15 px-2 py-0.5">{p.finish}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Looks */}
      <section className="mb-16">
        <h2 className="text-2xl mb-6">Looks compostos</h2>
        {looks.length === 0 ? (
          <p className="font-sans-ui text-[13px] text-ink-muted border border-dashed border-ink/25 p-8 text-center">
            Nenhum look salvo ainda. Monte o primeiro na consultoria.
          </p>
        ) : (
          <div className="space-y-4">
            {looks.map((l) => (
              <article key={l.id} className="border border-ink/15">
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
                      <p className="leading-snug">{String(label)}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Favoritos */}
      <section>
        <h2 className="text-2xl mb-6 flex items-center gap-3">
          <Heart size={18} className="text-gold-deep" /> Referências favoritas
        </h2>
        {favorites.length === 0 ? (
          <p className="font-sans-ui text-[13px] text-ink-muted border border-dashed border-ink/25 p-8 text-center">
            Nenhuma referência salva ainda. Explore o acervo.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favorites.map((f) => (
              <article key={f.id} className="group">
                {f.image_url && (
                  <div className="overflow-hidden aspect-[4/3] bg-cream-deep mb-3">
                    <img src={f.image_url} alt={f.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-deep">{f.label}</p>
                    <h3 className="font-serif text-lg mt-1">{f.title}</h3>
                  </div>
                  <button
                    onClick={() => removeFav(f.id)}
                    className="text-ink-muted hover:text-red-800 transition-colors p-1 shrink-0"
                    aria-label="Remover favorito"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {projects.length + looks.length + favorites.length === 0 && (
        <div className="mt-8 bg-ink text-cream p-10 text-center">
          <Sparkles size={22} className="mx-auto mb-4 text-gold-soft" />
          <p className="font-serif text-2xl mb-2">Seu ateliê está pronto para começar</p>
          <p className="font-sans-ui text-sm text-cream/70 mb-8 max-w-md mx-auto leading-relaxed">
            Crie seu perfil, desenhe sua primeira peça ou monte um look — tudo fica guardado aqui.
          </p>
          <button
            onClick={() => onNavigate('perfil')}
            className="bg-cream text-ink font-sans-ui text-xs tracking-editorial uppercase px-8 py-4 hover:bg-gold-soft transition-colors"
          >
            Criar meu perfil de estilo
          </button>
        </div>
      )}
    </div>
  );
}
