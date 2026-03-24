// ============================================================
// COMPOSANT — CarRow : ligne cliquable représentant une voiture
// Affiche position, numéro, pilote, équipe, statut et barre de relais.
// ============================================================

import type { Car } from '../../types';
import { useRaceStore } from '../../stores/raceStore';
import Badge from '../ui/Badge';
import StintBar from './StintBar';
import PitTimer from '../tracking/PitTimer';

interface CarRowProps {
  car: Car;
}

// Couleur de la position selon le podium
const positionColor = (pos: number): string => {
  if (pos === 1) return 'text-gold';
  if (pos === 2) return 'text-gray-300';
  if (pos === 3) return 'text-orange-400';
  return 'text-muted';
};

export default function CarRow({ car }: CarRowProps) {
  // Sélection de la voiture dans le store
  const selectedCarId = useRaceStore((s) => s.selectedCarId);
  const selectCar = useRaceStore((s) => s.selectCar);
  const isSelected = selectedCarId === car.id;

  return (
    <button
      onClick={() => selectCar(isSelected ? null : car.id)}
      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
        isSelected
          ? 'bg-accent/10 border-l-2 border-accent'
          : 'hover:bg-s2 border-l-2 border-transparent'
      }`}
      aria-label={`Voiture #${car.number} ${car.team}`}
    >
      <div className="flex items-center gap-2">
        {/* Position */}
        <span className={`font-hud text-lg font-bold w-7 text-center ${positionColor(car.position)}`}>
          {car.position}
        </span>

        {/* Barre de couleur de l'équipe */}
        <div
          className="w-1 h-8 rounded-full shrink-0"
          style={{ backgroundColor: car.color }}
        />

        {/* Numéro, pilote et équipe */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-hud text-sm font-bold text-white">#{car.number}</span>
            <span className="text-xs text-muted font-ui truncate">{car.drivers[0]}</span>
          </div>
          <div className="text-xs text-dim font-ui truncate">{car.team}</div>
        </div>

        {/* Statut : aux stands (avec chrono), abandon, ou écart */}
        <div className="text-right shrink-0">
          {car.status === 'pit' ? (
            <div className="flex items-center gap-1.5">
              <Badge label="PIT" variant="warning" />
              {car.pitStartedAt && <PitTimer startedAt={car.pitStartedAt} />}
            </div>
          ) : car.status === 'out' ? (
            <Badge label="OUT" variant="danger" />
          ) : (
            <span className="font-hud text-xs text-muted">{car.gap}</span>
          )}
        </div>
      </div>

      {/* Barre d'usure du relais (seulement si en course) */}
      {car.status === 'racing' && (
        <div className="mt-1.5 ml-9">
          <StintBar lastPitLap={car.lastPitLap} />
        </div>
      )}
    </button>
  );
}
