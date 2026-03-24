// ============================================================
// COMPOSANT — Carte de marché par équipe
// Affiche les paris disponibles pour une équipe spécifique.
// Peut être replié ou déplié pour voir les lignes de cotes.
// ============================================================

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { TeamMarket } from '../../types';
import { useBettingStore } from '../../stores/bettingStore';

// Propriétés attendues par le composant
interface TeamMarketCardProps {
  market: TeamMarket;
}

export default function TeamMarketCard({ market }: TeamMarketCardProps) {
  // État local pour le repli/dépli de la carte
  const [expanded, setExpanded] = useState(market.expanded);

  // Récupération des actions et de la sélection depuis le store
  const selectOption = useBettingStore((s) => s.selectOption);
  const selectedOption = useBettingStore((s) => s.selectedOption);

  return (
    <div className="border border-dim/30 rounded-xl overflow-hidden bg-surface">
      {/* Bouton d'en-tête de l'équipe (clic pour replier/déplier) */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-s2/50 transition-colors"
        aria-label={`${expanded ? 'Réduire' : 'Développer'} ${market.team}`}
      >
        {/* Icône de repli/dépli */}
        {expanded ? (
          <ChevronUp size={16} className="text-muted" />
        ) : (
          <ChevronDown size={16} className="text-muted" />
        )}

        {/* Badge couleur de l'équipe avec numéro */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-hud font-bold shrink-0"
          style={{ backgroundColor: market.color + '20', border: `1px solid ${market.color}40` }}
        >
          <span style={{ color: market.color === '#f0f0f0' ? '#f0f0f0' : market.color }}>
            {market.number}
          </span>
        </div>

        {/* Nom de l'équipe */}
        <span className="font-hud text-sm font-bold text-white flex-1 text-left">
          #{market.number} {market.team}
        </span>

        {/* Flèche indicatrice d'état */}
        <ChevronDown
          size={18}
          className={`text-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Lignes de paris (visible uniquement si déplié) */}
      {expanded && (
        <div className="border-t border-dim/20">
          {market.rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center gap-2 px-4 py-2.5 border-b border-dim/10 last:border-b-0"
            >
              {/* Libellé de la ligne de pari */}
              <span className="font-ui text-sm text-muted w-[160px] shrink-0">
                {row.label}
              </span>

              {/* Boutons de cotes pour cette ligne */}
              <div className="flex gap-2 flex-1">
                {row.odds.map((odd, i) => {
                  const optionId = `${row.id}-${i}`;
                  const isSelected =
                    selectedOption?.option.id === optionId;

                  return (
                    <button
                      key={i}
                      onClick={() =>
                        selectOption(market.teamId, {
                          id: optionId,
                          label: `#${market.number} ${market.team}`,
                          odds: odd,
                          trend: row.trend,
                        })
                      }
                      className={`flex-1 py-2 rounded-lg font-hud text-sm font-bold text-center transition-all ${
                        isSelected
                          ? 'bg-gold/20 text-gold border border-gold/50'
                          : 'bg-s2 text-white border border-dim/20 hover:border-gold/30 hover:bg-s3'
                      }`}
                      aria-label={`Cote ${odd} pour ${row.label}`}
                    >
                      x{odd.toFixed(1)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
