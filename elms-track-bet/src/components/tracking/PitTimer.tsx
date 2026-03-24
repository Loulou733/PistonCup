// ============================================================
// COMPOSANT — PitTimer : chronomètre local d'arrêt aux stands
// Fonctionne côté client à partir du timestamp de début envoyé
// par le serveur. Rafraîchissement à 10 Hz pour un affichage fluide.
// ============================================================

import { useState, useEffect } from 'react';

interface PitTimerProps {
  /** Timestamp (ms) du début de l'arrêt aux stands */
  startedAt: number;
}

export default function PitTimer({ startedAt }: PitTimerProps) {
  // Temps écoulé en secondes depuis le début de l'arrêt
  const [elapsed, setElapsed] = useState(() =>
    Math.max(0, (Date.now() - startedAt) / 1000)
  );

  // Mise à jour toutes les 100 ms (10 Hz)
  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Math.max(0, (Date.now() - startedAt) / 1000));
    }, 100);

    return () => clearInterval(interval);
  }, [startedAt]);

  // Formatage avec une décimale
  const secs = elapsed.toFixed(1);

  return (
    <span className="font-hud text-xs text-warning tabular-nums">
      {secs}s
    </span>
  );
}
