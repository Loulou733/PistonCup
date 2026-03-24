// ============================================================
// COMPOSANT — TimingStrip : barre horizontale de chronométrage
// Affiche toutes les voitures triées par position avec leur
// numéro, écart et statut (PIT / OUT).
// ============================================================

import { useMemo } from 'react';
import { useRaceStore } from '../../stores/raceStore';
import Badge from '../ui/Badge';

export default function TimingStrip() {
  // Liste des voitures triées par position
  const cars = useRaceStore((s) => s.cars);
  const sorted = useMemo(() => [...cars].sort((a, b) => a.position - b.position), [cars]);

  return (
    <div className="w-full overflow-x-auto bg-surface border-t border-dim/40">
      <div className="flex gap-0 min-w-max">
        {sorted.map((car) => (
          <div
            key={car.id}
            className="flex items-center gap-2 px-3 py-2 border-r border-dim/20 min-w-[140px]"
          >
            {/* Position */}
            <span className="font-hud text-xs font-bold text-muted w-4">
              P{car.position}
            </span>

            {/* Couleur de l'équipe */}
            <div
              className="w-0.5 h-5 rounded-full shrink-0"
              style={{ backgroundColor: car.color }}
            />

            {/* Numéro de la voiture */}
            <span className="font-hud text-xs text-white font-bold">#{car.number}</span>

            {/* Statut ou écart */}
            {car.status === 'pit' ? (
              <Badge label="PIT" variant="warning" />
            ) : car.status === 'out' ? (
              <Badge label="OUT" variant="danger" />
            ) : (
              <span className="font-hud text-[11px] text-muted">{car.gap}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
