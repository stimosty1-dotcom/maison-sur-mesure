import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { MOVEMENTS } from '../lib/atelierData';
import type { StyleProfile } from '../lib/types';

interface Props {
  onNavigate: (tab: string) => void;
  profile: StyleProfile | null;
}

const HERO_IMAGES = [
  'https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/14604107/pexels-photo-14604107.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/20387329/pexels-photo-20387329.jpeg?auto=compress&cs=tinysrgb&w=1400',
];

const MARQUEE_WORDS = [
  'Alta-costura', 'Alfaiataria', 'Minimalismo', 'Maximalismo', 'Sob medida',
  'Caimento', 'Textura', 'Proporção', 'Identidade', 'Ateliê',
];

export default function HomeScreen({ onNavigate, profile }: Props) {
  const [heroIdx, setHeroIdx] = useState(0);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative h-[78vh] min-h-[540px] overflow-hidden">
        {HERO_IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ${
              i === heroIdx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30" />

        <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-end pb-20 text-white">
          <p className="font-sans-ui text-[11px] tracking-editorial uppercase mb-5 opacity-90 animate-fade-up">
            Ateliê digital de moda, estilo e personalização
          </p>
          <h1 className="text-5xl md:text-7xl font-light max-w-3xl mb-8 animate-fade-up" style={{ animationDelay: '120ms' }}>
            O luxo da moda,
            <br />
            <em className="italic text-gold-soft">feito para o seu corpo</em>.
          </h1>
          <p className="font-sans-ui text-sm md:text-base font-light max-w-xl leading-relaxed opacity-90 mb-10 animate-fade-up" style={{ animationDelay: '240ms' }}>
            Explore as escolas das grandes maisons, desenvolva peças sob medida para a sua
            proporção e compose looks com a lógica de um ateliê — não de um catálogo.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '360ms' }}>
            <button
              onClick={() => onNavigate('estudio')}
              className="group bg-white text-ink font-sans-ui text-xs tracking-editorial uppercase px-8 py-4 hover:bg-gold-soft transition-colors flex items-center gap-3"
            >
              Criar peça
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('consultoria')}
              className="border border-white/60 text-white font-sans-ui text-xs tracking-editorial uppercase px-8 py-4 hover:bg-white hover:text-ink transition-colors"
            >
              Montar look
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden md:flex gap-2">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroIdx(i)}
              className={`h-[2px] transition-all ${i === heroIdx ? 'w-10 bg-white' : 'w-5 bg-white/40'}`}
              aria-label={`Imagem ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-ink/10 py-5 overflow-hidden bg-cream">
        <div ref={marqueeRef} className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex">
              {MARQUEE_WORDS.map((w) => (
                <span key={`${dup}-${w}`} className="mx-8 font-serif text-xl italic text-ink-soft flex items-center gap-8">
                  {w} <span className="text-gold-soft not-italic">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Diagnóstico de estilo */}
      {profile?.style_direction && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="bg-ink text-cream p-10 md:p-14">
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-soft mb-6">
              Seu diagnóstico de estilo
            </p>
            <div className="grid md:grid-cols-3 gap-10">
              <div>
                <h3 className="text-3xl mb-3">{profile.style_direction}</h3>
                <p className="font-sans-ui text-sm text-cream/70 leading-relaxed">
                  {profile.signature_note || 'Sua assinatura estética ainda está em construção — explore o ateliê.'}
                </p>
              </div>
              <div className="font-sans-ui text-sm space-y-2 text-cream/85">
                <p className="tracking-editorial uppercase text-[11px] text-gold-soft mb-3">Preferências</p>
                {profile.palette && <p>Paleta: {profile.palette}</p>}
                {profile.fabric_affinity && <p>Tecido: {profile.fabric_affinity}</p>}
                {profile.print_affinity && <p>Estampa: {profile.print_affinity}</p>}
              </div>
              <div className="font-sans-ui text-sm space-y-2 text-cream/85">
                <p className="tracking-editorial uppercase text-[11px] text-gold-soft mb-3">Vestibilidade</p>
                {profile.height_band && <p>Altura: {profile.height_band}</p>}
                {profile.proportions && <p>Proporção: {profile.proportions}</p>}
                {profile.fit_priorities && <p>Prioridade de caimento: {profile.fit_priorities}</p>}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Escolas de movimento */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
              Referências das grandes maisons
            </p>
            <h2 className="text-4xl md:text-5xl">Escolas de pensamento</h2>
          </div>
          <p className="hidden md:block font-sans-ui text-sm text-ink-muted max-w-sm leading-relaxed">
            Oito identidades criativas que definiram a moda internacional — inspiração
            conceitual, nunca cópia de peças ou marcas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOVEMENTS.map((m, i) => (
            <article
              key={m.key}
              className={`group cursor-pointer ${i % 2 === 1 ? 'lg:mt-12' : ''}`}
              onClick={() => onNavigate('referencias')}
            >
              <div className="overflow-hidden mb-4 aspect-[3/4] bg-cream-deep">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="font-sans-ui text-[10px] tracking-editorial uppercase text-gold-deep mb-1">
                {m.house} · {m.era}
              </p>
              <h3 className="text-xl mb-2 group-hover:italic transition-all">{m.name}</h3>
              <p className="font-sans-ui text-[13px] text-ink-muted leading-relaxed line-clamp-3">
                {m.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Manifesto */}
      <section className="bg-cream-deep py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Quote size={28} className="mx-auto mb-8 text-gold-soft" />
          <p className="text-2xl md:text-3xl font-light leading-snug mb-8">
            A plataforma não decide o que você deve vestir.
            <em className="italic text-gold-deep"> Ela ensina o ateliê a entender você</em> —
            seu corpo, suas preferências, seu ritmo — e transforma isso em peças e
            composições com a sofisticação das grandes casas.
          </p>
          <button
            onClick={() => onNavigate('perfil')}
            className="font-sans-ui text-xs tracking-editorial uppercase border-b border-ink pb-1 hover:text-gold-deep hover:border-gold-deep transition-colors"
          >
            Criar meu perfil de estilo
          </button>
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 grid md:grid-cols-3 gap-8">
        {[
          { t: 'Estúdio de design', d: 'Desenvolva peças partindo de uma referência, escolha tecido, modelagem e paleta — e visualize antes de confeccionar.', tab: 'estudio' },
          { t: 'Consultoria de looks', d: 'Composições completas considerando ocasião, clima, estação e a harmonia entre roupas, calçados e acessórios.', tab: 'consultoria' },
          { t: 'Meu ateliê', d: 'Seu espaço pessoal: projetos, looks salvos, referências favoritas e o seu perfil de vestibilidade.', tab: 'atelie' },
        ].map((c) => (
          <button
            key={c.tab}
            onClick={() => onNavigate(c.tab)}
            className="text-left border border-ink/15 p-8 hover:border-ink transition-colors group"
          >
            <h3 className="text-2xl mb-3">{c.t}</h3>
            <p className="font-sans-ui text-sm text-ink-muted leading-relaxed mb-6">{c.d}</p>
            <span className="font-sans-ui text-[11px] tracking-editorial uppercase inline-flex items-center gap-2 group-hover:gap-4 transition-all">
              Explorar <ArrowRight size={13} />
            </span>
          </button>
        ))}
      </section>
    </div>
  );
}
