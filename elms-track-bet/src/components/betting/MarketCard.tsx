// ============================================================
// COMPOSANT — Carte de marché de paris
// Affiche un marché avec son statut (ouvert, gelé, fermé)
// et la grille de boutons de cotes associés.
// ============================================================

import type { Market } from '../../types';
import Badge from '../ui/Badge';
import OddsButton from './OddsButton';

// Propriétés attendues par le composant
interface MarketCardProps {
  market: Market;
}

export default function MarketCard({ market }: MarketCardProps) {
  // Détermination du statut du marché
  const isFrozen = market.status === 'frozen';
  const isClosed = market.status === 'closed';

  return (
    <div
      className={`rounded-lg border border-dim/40 overflow-hidden ${
        isFrozen ? 'bg-gold/5' : 'bg-surface'
      }`}
    >
      {/* En-tête : nom du marché et badge de statut */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-dim/20">
        <div>
          <h4 className="font-ui text-sm font-semibold text-white">{market.name}</h4>
          <p className="text-xs text-muted font-ui">{market.description}</p>
        </div>
        {/* Badge de statut : gelé, fermé ou ouvert */}
        {isFrozen ? (
          <Badge label="GELÉ" variant="warning" />
        ) : isClosed ? (
          <Badge label="FERMÉ" variant="muted" />
        ) : (
          <Badge label="OUVERT" variant="success" />
        )}
      </div>

      {/* Grille des boutons de cotes */}
      <div
        className={`p-3 grid gap-2 ${
          market.options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {market.options.map((opt) => (
          <OddsButton
            key={opt.id}
            option={opt}
            marketId={market.id}
            disabled={isFrozen || isClosed}
          />
        ))}
      </div>
    </div>
  );
}
