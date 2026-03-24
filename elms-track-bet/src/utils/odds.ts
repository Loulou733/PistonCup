// ============================================================
// UTILITAIRES — Calculs de paris
// ============================================================

// Calculer le gain potentiel : mise × cote
// Ex: 100 PC misés à cote 1.85 = 185 PC
export function calcPotentialGain(stake: number, odds: number): number {
  return Math.round(stake * odds * 100) / 100;
}

// Formater une cote en "1.85"
export function formatOdds(odds: number): string {
  return odds.toFixed(2);
}
