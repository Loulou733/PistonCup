// ============================================================
// PAGE — Profil utilisateur
// ============================================================
// Affiche le solde, les stats, et l'historique des paris.

import { useAuthStore } from '../stores/authStore';
import { useBettingStore } from '../stores/bettingStore';
import { Wallet, TrendingUp, Trophy, Target, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import BetHistory from '../components/betting/BetHistory';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const placedBets = useBettingStore((s) => s.placedBets);
  const fetchMyBets = useBettingStore((s) => s.fetchMyBets);
  const navigate = useNavigate();

  // Charger les paris depuis le serveur
  useEffect(() => {
    fetchMyBets();
  }, [fetchMyBets]);

  if (!user) return null;

  // Calculer les stats
  const totalMise = placedBets.reduce((sum, b) => sum + b.stake, 0);
  const totalParis = placedBets.length;
  const parisGagnes = placedBets.filter((b) => b.status === 'won').length;

  const stats = [
    { label: 'Solde', value: `${user.piston_points.toLocaleString('fr-FR')} PC`, icon: Wallet, color: 'text-gold' },
    { label: 'Total misé', value: `${totalMise.toLocaleString('fr-FR')} PC`, icon: TrendingUp, color: 'text-accent' },
    { label: 'Paris placés', value: String(totalParis), icon: Target, color: 'text-white' },
    { label: 'Paris gagnés', value: String(parisGagnes), icon: Trophy, color: 'text-success' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 max-w-2xl mx-auto w-full">
      {/* En-tête profil */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-s3 border border-dim/40 flex items-center justify-center">
            <User size={24} className="text-muted" />
          </div>
          <div>
            <h2 className="font-ui text-lg font-bold text-white">{user.username}</h2>
            <p className="text-xs text-muted font-ui">{user.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-danger/10 border border-danger/20 text-danger text-xs font-ui font-bold uppercase hover:bg-danger/20 transition-colors"
        >
          <LogOut size={14} />
          Déconnexion
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface rounded-lg border border-dim/40 p-4 flex flex-col items-center gap-2">
            <stat.icon size={20} className={stat.color} />
            <span className={`font-hud text-lg font-bold ${stat.color}`}>{stat.value}</span>
            <span className="text-xs text-muted font-ui">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Historique des paris */}
      <div className="bg-surface rounded-lg border border-dim/40 overflow-hidden">
        <div className="px-4 py-3 border-b border-dim/40">
          <h3 className="font-ui text-sm font-semibold text-white">Historique des paris</h3>
        </div>
        <BetHistory />
      </div>
    </div>
  );
}
