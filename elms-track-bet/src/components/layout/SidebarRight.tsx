// ============================================================
// COMPOSANT — Barre latérale droite
// Contient deux onglets : les marchés de paris et l'historique.
// Le ticket de pari est toujours visible en bas.
// ============================================================

import { useUIStore } from '../../stores/uiStore';
import { MOCK_MARKETS } from '../../data/mockMarkets';
import MarketCard from '../betting/MarketCard';
import BetSlip from '../betting/BetSlip';
import BetHistory from '../betting/BetHistory';

export default function SidebarRight() {
  // Onglet actif et fonction pour changer d'onglet
  const activeTab = useUIStore((s) => s.activeTab);
  const setActiveTab = useUIStore((s) => s.setActiveTab);

  // Définition des onglets disponibles
  const tabs = [
    { key: 'markets' as const, label: 'Marchés' },
    { key: 'mybets' as const, label: 'Mes Paris' },
  ];

  return (
    <aside className="w-full lg:w-[280px] bg-surface border-l border-dim/40 flex flex-col shrink-0 overflow-hidden">
      {/* Navigation par onglets */}
      <div className="flex border-b border-dim/40">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 text-xs font-ui font-semibold uppercase tracking-wider transition-colors ${
              activeTab === tab.key
                ? 'text-accent border-b-2 border-accent'
                : 'text-muted hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenu de l'onglet sélectionné */}
      <div className="flex-1 overflow-y-auto">
        {/* Onglet Marchés : liste des marchés de paris */}
        {activeTab === 'markets' && (
          <div className="flex flex-col gap-3 p-3">
            {MOCK_MARKETS.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>
        )}
        {/* Onglet Mes Paris : historique des paris */}
        {activeTab === 'mybets' && <BetHistory />}
      </div>

      {/* Ticket de pari toujours visible en bas */}
      <BetSlip />
    </aside>
  );
}
