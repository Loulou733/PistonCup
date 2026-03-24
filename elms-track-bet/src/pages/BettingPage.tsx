// ============================================================
// PAGE — Hub des Paris
// ============================================================
// Hero avec solde + bonus, 3 onglets (Ouverts, En Cours, Historique),
// marchés par équipe à gauche, ticket de pari + radio à droite.

import { useState, useEffect } from 'react';
import { Coins, Clock, Gift } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useBettingStore } from '../stores/bettingStore';
import { useUIStore } from '../stores/uiStore';
import { api } from '../services/api';
import { MOCK_TEAM_MARKETS } from '../data/mockTeamMarkets';
import TeamMarketCard from '../components/betting/TeamMarketCard';
import BetSlip from '../components/betting/BetSlip';
import BetHistory from '../components/betting/BetHistory';
import RadioEquipe from '../components/betting/RadioEquipe';

// --- Hero avec solde et bonus quotidien ---
function BettingHero() {
  const user = useAuthStore((s) => s.user);
  const pushToast = useUIStore((s) => s.pushToast);

  const handleBonus = async () => {
    try {
      // Essayer d'appeler le backend pour le bonus
      const res = await api.post<{ piston_points: number }>('/api/auth/bonus');
      useAuthStore.getState().updatePoints(res.piston_points);
      pushToast('+50 PitCoins bonus quotidien !', 'success');
    } catch {
      // Si le endpoint n'existe pas encore, bonus local
      if (user) {
        useAuthStore.getState().updatePoints(user.piston_points + 50);
        pushToast('+50 PitCoins bonus quotidien !', 'success');
      }
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden border border-dim/30">
      <div className="absolute inset-0 bg-gradient-to-br from-s3 via-surface to-bg" />
      <div className="absolute inset-0 opacity-15">
        <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="xMidYMid slice">
          <path d="M0 120 Q200 40 400 100 Q600 160 800 60" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.4" />
        </svg>
      </div>

      <div className="relative z-10 p-6 md:p-8 flex flex-col items-center text-center gap-3">
        <h1 className="font-hud text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">
          Hub des Paris
        </h1>
        <div className="flex items-center gap-2">
          <span className="font-ui text-sm text-muted">Votre compte :</span>
          <Coins size={16} className="text-gold" />
          <span className="font-hud text-base font-bold text-gold">
            {user?.piston_points.toLocaleString('fr-FR') ?? '—'} PitCoins
          </span>
        </div>
        <div className="flex items-center gap-2 text-muted text-xs font-ui">
          <Clock size={12} />
          <span>Bonus quotidien disponible</span>
        </div>
        <button
          onClick={handleBonus}
          className="mt-1 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gold/15 border border-gold/50 text-gold font-ui font-bold text-sm uppercase tracking-wider hover:bg-gold/25 transition-colors"
        >
          <Gift size={16} />
          RÉCLAMER BONUS QUOTIDIEN (+50 PC)
        </button>
      </div>
    </div>
  );
}

// --- Onglets ---
type BetTab = 'open' | 'pending' | 'history';

const TABS: { key: BetTab; label: string }[] = [
  { key: 'open', label: 'Paris Ouverts' },
  { key: 'pending', label: 'Mes Paris en Cours' },
  { key: 'history', label: 'Historique' },
];

// --- Page ---
export default function BettingPage() {
  const [activeTab, setActiveTab] = useState<BetTab>('open');
  const fetchMyBets = useBettingStore((s) => s.fetchMyBets);

  // Charger les paris du serveur
  useEffect(() => { fetchMyBets(); }, [fetchMyBets]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col gap-6">
        <BettingHero />

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Gauche : onglets + marchés */}
          <div className="flex-1 min-w-0">
            <div className="flex gap-0 border-b border-dim/30 mb-4">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 font-ui text-sm font-bold uppercase tracking-wider transition-colors border-b-2 ${
                    activeTab === tab.key ? 'text-gold border-gold' : 'text-muted border-transparent hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'open' && (
              <div className="flex flex-col gap-4">
                {MOCK_TEAM_MARKETS.map((market) => (
                  <TeamMarketCard key={market.teamId} market={market} />
                ))}
              </div>
            )}
            {activeTab === 'pending' && <BetHistory />}
            {activeTab === 'history' && <BetHistory />}
          </div>

          {/* Droite : ticket de pari + radio */}
          <div className="w-full lg:w-[280px] shrink-0 flex flex-col gap-4">
            <BetSlip />
            <RadioEquipe />
          </div>
        </div>
      </div>
    </div>
  );
}
