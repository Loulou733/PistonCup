// ============================================================
// COMPOSANT — StandingsList : liste compacte du classement
// Affiche chaque voiture via le composant CarRow, triée par position.
// ============================================================

import { useMemo } from 'react';
import { useRaceStore } from '../../stores/raceStore';
import CarRow from './CarRow';

export default function StandingsList() {
  // Liste des voitures triées par position
  const cars = useRaceStore((s) => s.cars);
  const sorted = useMemo(() => [...cars].sort((a, b) => a.position - b.position), [cars]);

  return (
    <div className="flex flex-col gap-0.5">
      {/* Titre de la section */}
      <h3 className="font-ui text-xs font-semibold text-muted uppercase tracking-wider px-3 mb-1">
        Classement
      </h3>

      {/* Une ligne par voiture */}
      {sorted.map((car) => (
        <CarRow key={car.id} car={car} />
      ))}
    </div>
  );
}
