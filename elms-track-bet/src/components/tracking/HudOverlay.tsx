// ============================================================
// COMPOSANT — HudOverlay : bandeau d'informations en surimpression
// Affiche les données de la voiture sélectionnée (ou du leader),
// la progression dans les secteurs, le temps restant et le tour.
// ============================================================

import { useRaceStore } from '../../stores/raceStore';
import { useCountdown } from '../../hooks/useCountdown';

export default function HudOverlay() {
  // Données depuis le store
  const selectedCarId = useRaceStore((s) => s.selectedCarId);
  const cars = useRaceStore((s) => s.cars);
  const lapCount = useRaceStore((s) => s.lapCount);
  const totalLaps = useRaceStore((s) => s.totalLaps);
  const countdown = useCountdown();

  // Voiture sélectionnée ou leader par défaut
  const car = selectedCarId ? cars.find((c) => c.id === selectedCarId) : cars.find((c) => c.position === 1);

  if (!car) return null;

  // Détermination du secteur actuel (1, 2 ou 3)
  const sectorProgress = car.sector;
  const currentSector = sectorProgress < 0.33 ? 1 : sectorProgress < 0.66 ? 2 : 3;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-surface/80 backdrop-blur-sm rounded-lg border border-dim/40">
      {/* Infos de la voiture : numéro, meilleur tour, dernier tour */}
      <div className="flex items-center gap-4">
        <div>
          <span className="text-[10px] text-muted font-ui uppercase">Voiture</span>
          <p className="font-hud text-sm text-white font-bold">#{car.number}</p>
        </div>
        <div>
          <span className="text-[10px] text-muted font-ui uppercase">Best Lap</span>
          <p className="font-hud text-sm text-accent">{car.bestLapTime}</p>
        </div>
        <div>
          <span className="text-[10px] text-muted font-ui uppercase">Last Lap</span>
          <p className="font-hud text-sm text-white">{car.lastLapTime}</p>
        </div>
      </div>

      {/* Indicateurs de secteur, temps restant et numéro de tour */}
      <div className="flex items-center gap-4">
        {/* Barres de progression des 3 secteurs */}
        <div className="flex gap-1">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-8 h-1.5 rounded-full ${
                currentSector >= s
                  ? s === 1
                    ? 'bg-accent'
                    : s === 2
                      ? 'bg-warning'
                      : 'bg-purple-500'
                  : 'bg-dim/30'
              }`}
            />
          ))}
        </div>

        {/* Temps restant (masqué sur petit écran) */}
        <div className="hidden sm:block">
          <span className="text-[10px] text-muted font-ui uppercase">Temps</span>
          <p className="font-hud text-sm text-white">{countdown}</p>
        </div>

        {/* Tour actuel / total (masqué sur petit écran) */}
        <div className="hidden sm:block">
          <span className="text-[10px] text-muted font-ui uppercase">Tour</span>
          <p className="font-hud text-sm text-white">
            {lapCount}/{totalLaps}
          </p>
        </div>
      </div>
    </div>
  );
}
