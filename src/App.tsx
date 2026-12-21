import { AuthProvider, useAuth } from './lib/auth';
import AuthScreen from './screens/AuthScreen';
import Shell from './screens/Shell';

function Gate() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <p className="font-sans-ui text-[11px] tracking-editorial uppercase text-ink-muted">
          Maison Sur Mesure
        </p>
      </div>
    );
  }

  return session ? <Shell /> : <AuthScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  );
}
