// ============================================================
// COMPOSANT — Historique des paris placés
// Affiche la liste des paris de l'utilisateur avec leur statut
// (en cours, gagné, perdu), la mise et le gain potentiel.
// ============================================================

import { useBettingStore } from '../../stores/bettingStore';
import { formatTimestamp } from '../../utils/formatTime';
import Badge from '../ui/Badge';

export default function BetHistory() {
  // Récupération de la liste des paris placés
  const placedBets = useBettingStore((s) => s.placedBets);

  // Cas où aucun pari n'a été placé
  if (placedBets.length === 0) {
    return (
      <div className="p-4 text-center">
        <p className="text-xs text-muted font-ui">Aucun pari placé</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 p-3">
      {placedBets.map((bet) => (
        <div
          key={bet.id}
          className="bg-s2 rounded-lg p-3 border border-dim/20"
        >
          {/* Nom du marché et badge de statut */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted font-ui">{bet.marketName}</span>
            <Badge
              label={bet.status === 'pending' ? 'EN COURS' : bet.status === 'won' ? 'GAGNÉ' : 'PERDU'}
              variant={bet.status === 'pending' ? 'accent' : bet.status === 'won' ? 'success' : 'danger'}
            />
          </div>

          {/* Sélection et cote */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-ui font-semibold text-white">{bet.selection}</span>
            <span className="font-hud text-xs text-accent">×{bet.odds.toFixed(2)}</span>
          </div>

          {/* Mise et gain potentiel */}
          <div className="flex items-center justify-between mt-1 text-xs text-muted font-ui">
            <span>Mise: {bet.stake} PC</span>
            <span>Gain: {bet.potentialGain.toFixed(2)} PC</span>
          </div>

          {/* Date et heure du pari */}
          <div className="text-[10px] text-dim mt-1 font-ui">
            {formatTimestamp(bet.placedAt)}
          </div>
        </div>
      ))}
    </div>
  );
}
