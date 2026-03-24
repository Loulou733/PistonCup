// ============================================================
// COMPOSANT — Bouton de cote pour un pari
// Affiche une option de pari avec sa cote et sa tendance.
// Se colore différemment si sélectionné ou désactivé.
// ============================================================

import type { OddsOption } from '../../types';
import { formatOdds } from '../../utils/odds';
import { useBettingStore } from '../../stores/bettingStore';

// Propriétés attendues par le composant
interface OddsButtonProps {
  option: OddsOption;
  marketId: string;
  disabled: boolean;
}

export default function OddsButton({ option, marketId, disabled }: OddsButtonProps) {
  // Récupération de l'option sélectionnée et de la fonction de sélection
  const selectedOption = useBettingStore((s) => s.selectedOption);
  const selectOption = useBettingStore((s) => s.selectOption);

  // Vérifie si ce bouton est actuellement sélectionné
  const isSelected =
    selectedOption?.marketId === marketId &&
    selectedOption?.option.id === option.id;

  // Icône de tendance : hausse, baisse ou stable
  const trendIcon =
    option.trend === 'up' ? '▲' : option.trend === 'down' ? '▼' : '—';

  // Couleur de la tendance selon la direction
  const trendColor =
    option.trend === 'up'
      ? 'text-success'
      : option.trend === 'down'
        ? 'text-danger'
        : 'text-muted';

  return (
    <button
      disabled={disabled}
      onClick={() => selectOption(marketId, option)}
      className={`flex flex-col items-center gap-1 px-3 py-2.5 rounded-lg border transition-all text-center ${
        disabled
          ? 'opacity-50 cursor-not-allowed bg-s2 border-dim/20'
          : isSelected
            ? 'bg-accent/10 border-accent text-accent'
            : 'bg-s2 border-dim/40 hover:border-accent/40 hover:bg-s3'
      }`}
      aria-label={`Parier sur ${option.label} à ${formatOdds(option.odds)}`}
    >
      {/* Libellé de l'option */}
      <span className="text-xs font-ui text-muted truncate w-full">{option.label}</span>

      {/* Cote et indicateur de tendance */}
      <div className="flex items-center gap-1">
        <span className="font-hud text-sm font-bold text-white">
          {formatOdds(option.odds)}
        </span>
        <span className={`text-[10px] ${trendColor}`}>{trendIcon}</span>
      </div>
    </button>
  );
}
