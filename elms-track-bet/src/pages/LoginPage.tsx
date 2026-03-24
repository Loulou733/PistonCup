// ============================================================
// PAGE — Connexion / Inscription
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import PistonCupLogo from '../components/ui/PistonCupLogo';

type Mode = 'login' | 'register';

export default function LoginPage() {
  // Quel formulaire afficher : connexion ou inscription
  const [mode, setMode] = useState<Mode>('login');

  // Les champs du formulaire
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Le store d'authentification
  const { login, register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  // Quand on soumet le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêcher le rechargement de la page

    let success = false;
    if (mode === 'login') {
      success = await login(username, password);
    } else {
      success = await register(username, email, password);
    }

    // Si tout s'est bien passé, aller à la page d'accueil
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <PistonCupLogo size={64} />
          <div className="text-center">
            <h1 className="font-hud text-2xl font-bold text-gold tracking-widest">PISTON CUP</h1>
            <p className="font-ui text-sm text-muted mt-1">Track & Bet</p>
          </div>
        </div>

        {/* Carte */}
        <div className="bg-surface border border-dim/30 rounded-2xl p-6">
          {/* Onglets Connexion / Inscription */}
          <div className="flex gap-0 mb-6 border-b border-dim/30">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 pb-3 font-ui text-sm font-bold uppercase tracking-wider border-b-2 transition-colors ${
                mode === 'login' ? 'text-gold border-gold' : 'text-muted border-transparent hover:text-white'
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => setMode('register')}
              className={`flex-1 pb-3 font-ui text-sm font-bold uppercase tracking-wider border-b-2 transition-colors ${
                mode === 'register' ? 'text-gold border-gold' : 'text-muted border-transparent hover:text-white'
              }`}
            >
              Inscription
            </button>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs text-muted font-ui block mb-1">Nom d'utilisateur</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-lg bg-s2 border border-dim/30 font-ui text-sm text-white placeholder-dim focus:border-gold/50 focus:outline-none"
                placeholder="ex: pilote42"
              />
            </div>

            {/* Email seulement pour l'inscription */}
            {mode === 'register' && (
              <div>
                <label className="text-xs text-muted font-ui block mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 rounded-lg bg-s2 border border-dim/30 font-ui text-sm text-white placeholder-dim focus:border-gold/50 focus:outline-none"
                  placeholder="pilote@piston-cup.com"
                />
              </div>
            )}

            <div>
              <label className="text-xs text-muted font-ui block mb-1">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={4}
                className="w-full px-3 py-2.5 rounded-lg bg-s2 border border-dim/30 font-ui text-sm text-white placeholder-dim focus:border-gold/50 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {/* Message d'erreur */}
            {error && (
              <p className="text-xs text-danger font-ui bg-danger/10 border border-danger/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            {/* Bouton */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-lg bg-gold/20 border border-gold/50 text-gold font-ui font-bold text-sm uppercase tracking-wider hover:bg-gold/30 transition-colors disabled:opacity-40"
            >
              {isLoading
                ? 'Chargement...'
                : mode === 'login'
                  ? 'SE CONNECTER'
                  : 'CRÉER MON COMPTE'
              }
            </button>
          </form>

          {mode === 'register' && (
            <p className="text-xs text-muted font-ui text-center mt-4">
              1 000 Piston Points offerts à l'inscription !
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
