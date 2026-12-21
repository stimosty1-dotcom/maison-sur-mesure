import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function AuthScreen() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } =
      mode === 'signup'
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
    if (err) {
      const msg = err.message.includes('already registered')
        ? 'Este e-mail já possui conta. Entre com sua senha.'
        : err.message.includes('Invalid login')
          ? 'E-mail ou senha incorretos.'
          : err.message;
      setError(msg);
    }
    setBusy(false);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <img
          src="https://images.pexels.com/photos/25194063/pexels-photo-25194063.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Editorial de moda"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <p className="font-sans-ui text-xs tracking-editorial uppercase opacity-80 mb-4">
            Ateliê digital
          </p>
          <p className="text-3xl font-light leading-snug max-w-md">
            "A moda passa; o estilo permanece."
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-16 bg-cream">
        <div className="w-full max-w-md animate-fade-up">
          <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-gold-deep mb-3">
            Maison Sur Mesure
          </p>
          <h1 className="text-4xl mb-3">
            {mode === 'signin' ? 'Bem-vindo de volta' : 'Crie seu ateliê'}
          </h1>
          <p className="font-sans-ui text-sm text-ink-muted leading-relaxed mb-10">
            {mode === 'signin'
              ? 'Entre para acessar seus projetos, looks e seu perfil de estilo.'
              : 'Uma conta guarda tudo o que você criar: perfil, designs e composições.'}
          </p>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                E-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
                placeholder="voce@exemplo.com"
              />
            </div>
            <div>
              <label className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted block mb-2">
                Senha
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border-b border-ink/25 focus:border-ink outline-none py-3 font-sans-ui text-sm transition-colors"
                placeholder="mínimo 6 caracteres"
              />
            </div>

            {error && (
              <p className="font-sans-ui text-sm text-red-800 bg-red-50 border border-red-200 px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full bg-ink text-cream font-sans-ui text-xs tracking-editorial uppercase py-4 hover:bg-ink-soft transition-colors disabled:opacity-50"
            >
              {busy ? 'Aguarde…' : mode === 'signin' ? 'Entrar' : 'Criar conta'}
            </button>
          </form>

          <button
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin');
              setError(null);
            }}
            className="mt-8 font-sans-ui text-sm text-ink-muted hover:text-ink transition-colors"
          >
            {mode === 'signin'
              ? 'Ainda não tem conta? Criar agora'
              : 'Já tem conta? Entrar'}
          </button>
        </div>
      </div>
    </div>
  );
}
