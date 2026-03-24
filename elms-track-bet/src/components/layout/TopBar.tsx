// ============================================================
// COMPOSANT — Barre de navigation supérieure et navigation mobile
// Affiche le logo, les liens de navigation, l'indicateur de
// connexion WebSocket, le solde et le profil utilisateur.
// ============================================================

import { Link, useLocation } from 'react-router-dom';
import { Home, Radio, Map, BarChart3, Newspaper, User, Wifi, WifiOff, LogIn } from 'lucide-react';
import { useState, useEffect } from 'react';
import BalancePill from '../ui/BalancePill';
import PistonCupLogo from '../ui/PistonCupLogo';
import { wsClient } from '../../services/wsClient';
import type { WSStatus } from '../../services/wsClient';
import { useAuthStore } from '../../stores/authStore';

// Éléments de navigation principaux
const NAV_ITEMS = [
  { path: '/', label: 'HOME', icon: Home },
  { path: '/live', label: 'LIVE', icon: Radio },
  { path: '/tracking', label: 'TRACKING', icon: Map },
  { path: '/betting', label: 'PARIS', icon: BarChart3 },
  { path: '/news', label: 'NEWS', icon: Newspaper },
];

// Sous-composant : indicateur de connexion WebSocket
function ConnectionIndicator() {
  const [status, setStatus] = useState<WSStatus>('disconnected');

  // Écoute les changements de statut du WebSocket
  useEffect(() => {
    return wsClient.onStatus(setStatus);
  }, []);

  // Affiche l'icône selon l'état de la connexion
  if (status === 'connected') {
    return <Wifi size={12} className="text-success" aria-label="Connecté au serveur" />;
  }
  if (status === 'connecting') {
    return <Wifi size={12} className="text-gold animate-pulse" aria-label="Connexion en cours" />;
  }
  return <WifiOff size={12} className="text-danger" aria-label="Déconnecté" />;
}

// Composant principal : barre supérieure (desktop)
export default function TopBar() {
  const location = useLocation();
  const user = useAuthStore((s) => s.user);

  return (
    <header className="h-16 bg-surface/95 backdrop-blur-sm border-b border-dim/30 flex items-center justify-between px-6 shrink-0 z-30">
      {/* Logo Piston Cup */}
      <Link to="/" className="flex items-center gap-2.5 shrink-0">
        <PistonCupLogo size={34} />
        <div className="hidden sm:flex flex-col leading-none">
          <span className="font-hud text-gold text-[13px] font-bold tracking-widest">PISTON</span>
          <span className="font-hud text-gold text-[13px] font-bold tracking-widest">CUP</span>
        </div>
      </Link>

      {/* Liens de navigation (masqués sur mobile) */}
      <nav className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`font-ui text-sm font-bold uppercase tracking-wider transition-colors ${
                active
                  ? 'text-gold'
                  : 'text-muted hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Zone droite : connexion, solde et profil */}
      <div className="flex items-center gap-3">
        <ConnectionIndicator />

        {user ? (
          <>
            {/* Utilisateur connecté : solde + avatar */}
            <BalancePill />
            <Link
              to="/profile"
              className="w-8 h-8 rounded-full bg-s3 border border-dim/40 flex items-center justify-center hover:border-gold/40 transition-colors"
              aria-label="Profil"
              title={user.username}
            >
              <User size={16} className="text-muted" />
            </Link>
          </>
        ) : (
          // Utilisateur non connecté : bouton de connexion
          <Link
            to="/login"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gold/15 border border-gold/40 text-gold text-xs font-ui font-bold uppercase hover:bg-gold/25 transition-colors"
          >
            <LogIn size={14} />
            Connexion
          </Link>
        )}
      </div>
    </header>
  );
}

// Composant : barre de navigation mobile (bas de l'écran)
export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-14 bg-surface border-t border-dim/40 flex items-center justify-around z-30">
      {NAV_ITEMS.map((item) => {
        const active = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-0.5 text-xs font-ui font-semibold ${
              active ? 'text-gold' : 'text-muted'
            }`}
            aria-label={item.label}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
