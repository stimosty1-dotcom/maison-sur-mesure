import { useCallback, useEffect, useState } from 'react';
import { Menu, X, Scissors, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabase';
import type { StyleProfile, DesignProject, SavedLook, FavoriteReference } from '../lib/types';
import HomeScreen from './HomeScreen';
import StudioScreen from './StudioScreen';
import ConsultantScreen from './ConsultantScreen';
import ReferencesScreen from './ReferencesScreen';
import ProfileScreen from './ProfileScreen';
import AtelierScreen from './AtelierScreen';

const NAV = [
  { key: 'inicio', label: 'Início' },
  { key: 'estudio', label: 'Estúdio' },
  { key: 'consultoria', label: 'Consultoria' },
  { key: 'referencias', label: 'Acervo' },
  { key: 'atelie', label: 'Meu ateliê' },
  { key: 'perfil', label: 'Perfil' },
];

export default function Shell() {
  const { user, signOut } = useAuth();
  const [tab, setTab] = useState(() => {
    const saved = localStorage.getItem('msm-tab');
    return saved && NAV.some((n) => n.key === saved) ? saved : 'inicio';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState<StyleProfile | null>(null);
  const [projects, setProjects] = useState<DesignProject[]>([]);
  const [looks, setLooks] = useState<SavedLook[]>([]);
  const [favorites, setFavorites] = useState<FavoriteReference[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) return;
    const [p, pr, l, f] = await Promise.all([
      supabase.from('style_profiles').select('*').maybeSingle(),
      supabase.from('design_projects').select('*').order('created_at', { ascending: false }),
      supabase.from('saved_looks').select('*').order('created_at', { ascending: false }),
      supabase.from('favorite_references').select('*').order('created_at', { ascending: false }),
    ]);
    if (!p.error && p.data) setProfile(p.data);
    if (!pr.error && pr.data) setProjects(pr.data);
    if (!l.error && l.data) setLooks(l.data);
    if (!f.error && f.data) setFavorites(f.data);
    setLoaded(true);
  }, [user]);

  useEffect(() => {
    setLoaded(false);
    setProfile(null);
    setProjects([]);
    setLooks([]);
    setFavorites([]);
    if (user) refresh();
  }, [user, refresh]);

  const go = (t: string) => {
    setTab(t);
    localStorage.setItem('msm-tab', t);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <Scissors size={22} className="mx-auto mb-4 text-gold-deep animate-pulse" />
          <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted">
            Abrindo o ateliê…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-6">
          <button onClick={() => go('inicio')} className="flex items-center gap-3 shrink-0">
            <Scissors size={17} className="text-gold-deep" />
            <span className="font-serif text-lg tracking-wide">Maison Sur Mesure</span>
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => go(n.key)}
                className={`font-sans-ui text-[12px] tracking-editorial uppercase transition-colors pb-0.5 border-b ${
                  tab === n.key
                    ? 'border-gold-deep text-ink'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {profile?.avatar_url && (
              <img
                src={profile.avatar_url}
                alt="Seu perfil"
                className="hidden md:block w-9 h-9 rounded-full object-cover border border-ink/15"
              />
            )}
            {profile?.style_direction && (
              <span className="hidden xl:inline-flex items-center gap-1.5 font-sans-ui text-[11px] text-gold-deep border border-gold-soft/50 px-3 py-1.5">
                <Sparkles size={11} /> {profile.style_direction}
              </span>
            )}
            <button
              onClick={signOut}
              className="hidden sm:flex font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted hover:text-ink items-center gap-2 transition-colors"
            >
              <LogOut size={13} /> Sair
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2"
              aria-label="Menu"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="lg:hidden border-t border-ink/10 px-6 py-4 space-y-1 bg-cream animate-fade-in">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => go(n.key)}
                className={`block w-full text-left font-sans-ui text-sm py-2.5 border-b border-ink/5 ${
                  tab === n.key ? 'text-gold-deep' : 'text-ink-soft'
                }`}
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={signOut}
              className="block w-full text-left font-sans-ui text-sm py-2.5 text-ink-muted"
            >
              Sair
            </button>
          </nav>
        )}
      </header>

      <main>
        {tab === 'inicio' && <HomeScreen onNavigate={go} profile={profile} />}
        {tab === 'estudio' && (
          <StudioScreen profile={profile} projects={projects} onSaved={refresh} />
        )}
        {tab === 'consultoria' && (
          <ConsultantScreen profile={profile} savedLooks={looks} onSaved={refresh} />
        )}
        {tab === 'referencias' && (
          <ReferencesScreen favorites={favorites} onSaved={refresh} />
        )}
        {tab === 'atelie' && (
          <AtelierScreen
            profile={profile}
            projects={projects}
            looks={looks}
            favorites={favorites}
            onRefresh={refresh}
            onNavigate={go}
          />
        )}
        {tab === 'perfil' && <ProfileScreen profile={profile} onSaved={refresh} />}
      </main>

      <footer className="border-t border-ink/10 mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-serif text-lg">Maison Sur Mesure</p>
          <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted text-center">
            Design de moda · Consultoria de estilo · Personalização
          </p>
          <p className="font-sans-ui text-[11px] text-ink-muted">
            Referências conceituais — nenhuma marca ou peça protegida é reproduzida.
          </p>
        </div>
      </footer>
    </div>
  );
}
