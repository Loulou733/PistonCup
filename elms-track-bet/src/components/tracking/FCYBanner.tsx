// ============================================================
// COMPOSANT — FCYBanner : bannière "Full Course Yellow"
// Affichée quand la course est sous régime de sécurité (FCY)
// ============================================================

import { useRaceStore } from '../../stores/raceStore';

export default function FCYBanner() {
  // On lit le statut de la course depuis le store
  const raceStatus = useRaceStore((s) => s.raceStatus);

  // On n'affiche rien si on n'est pas en FCY
  if (raceStatus !== 'fcy') return null;

  return (
    <div className="w-full py-2 px-4 bg-gold/10 border border-gold/40 rounded-lg animate-pulse flex items-center justify-center gap-2">
      <span className="text-gold text-lg">⚑</span>
      <span className="font-hud text-xs text-gold font-bold uppercase tracking-wider">
        FULL COURSE YELLOW — PARIS GELÉS
      </span>
      <span className="text-gold text-lg">⚑</span>
    </div>
  );
}
