// ============================================================
// COMPOSANT — StintBar : barre de progression du relais
// Indique depuis combien de tours la voiture roule sans arrêt.
// Change de couleur quand le relais devient long (usure des pneus).
// ============================================================

import { useRaceStore } from '../../stores/raceStore';

interface StintBarProps {
  lastPitLap: number;
}

export default function StintBar({ lastPitLap }: StintBarProps) {
  // Nombre de tours depuis le dernier arrêt
  const lapCount = useRaceStore((s) => s.lapCount);
  const stintLength = lapCount - lastPitLap;

  // Pourcentage sur une base de 35 tours max
  const pct = Math.min(100, (stintLength / 35) * 100);

  // Couleur selon l'usure : vert → orange → rouge
  const barColor =
    pct > 85 ? 'bg-danger' : pct > 60 ? 'bg-warning' : 'bg-accent';

  return (
    <div className="w-full h-1.5 bg-dim/30 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
