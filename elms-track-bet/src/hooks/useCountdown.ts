// ============================================================
// HOOK — Compte à rebours formaté
// ============================================================

import { useRaceStore } from '../stores/raceStore';
import { formatCountdown } from '../utils/formatTime';

// Retourne le temps restant sous forme "1:30:45"
export function useCountdown() {
  const timeRemaining = useRaceStore((s) => s.timeRemaining);
  return formatCountdown(timeRemaining);
}
