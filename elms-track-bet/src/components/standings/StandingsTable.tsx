// ============================================================
// COMPOSANT — StandingsTable : tableau de classement détaillé
// Affiche position, numéro, pilote, équipe, écart et arrêts.
// ============================================================

import { useMemo } from 'react';
import { useRaceStore } from '../../stores/raceStore';

// Couleur de la position selon le podium
const posColor = (pos: number): string => {
  if (pos === 1) return 'text-gold';
  if (pos === 2) return 'text-gray-300';
  if (pos === 3) return 'text-orange-400';
  return 'text-white';
};

export default function StandingsTable() {
  const cars = useRaceStore((s) => s.cars);
  const selectCar = useRaceStore((s) => s.selectCar);
  const selectedCarId = useRaceStore((s) => s.selectedCarId);

  // Tri des voitures par position
  const sorted = useMemo(() => [...cars].sort((a, b) => a.position - b.position), [cars]);

  return (
    <div className="bg-surface border border-dim/30 rounded-xl overflow-hidden">
      {/* Titre du tableau */}
      <h3 className="font-hud text-xs font-bold text-gold uppercase tracking-wider px-4 py-3 border-b border-dim/20">
        Classement Live LMP2
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-xs font-ui">
          {/* En-têtes des colonnes */}
          <thead>
            <tr className="border-b border-dim/20 text-muted uppercase tracking-wider">
              <th className="px-3 py-2 text-left font-semibold w-10">Pos</th>
              <th className="px-2 py-2 text-left font-semibold w-12">#</th>
              <th className="px-2 py-2 text-left font-semibold">Pilote</th>
              <th className="px-2 py-2 text-left font-semibold">Équipe</th>
              <th className="px-2 py-2 text-right font-semibold">Gap</th>
              <th className="px-3 py-2 text-right font-semibold w-12">Pits</th>
            </tr>
          </thead>

          {/* Lignes de données */}
          <tbody>
            {sorted.map((car) => {
              const isSelected = selectedCarId === car.id;
              return (
                <tr
                  key={car.id}
                  onClick={() => selectCar(isSelected ? null : car.id)}
                  className={`border-b border-dim/10 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-gold/10'
                      : 'hover:bg-s2/50'
                  }`}
                >
                  {/* Position */}
                  <td className={`px-3 py-2 font-hud font-bold ${posColor(car.position)}`}>
                    {car.position}
                  </td>

                  {/* Numéro */}
                  <td className="px-2 py-2">
                    <span className="font-hud font-bold text-white">#{car.number}</span>
                  </td>

                  {/* Nom du pilote */}
                  <td className="px-2 py-2 text-white">{car.drivers[0]}</td>

                  {/* Équipe avec pastille de couleur */}
                  <td className="px-2 py-2">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: car.color }}
                      />
                      <span className="text-muted truncate">{car.team}</span>
                    </div>
                  </td>

                  {/* Écart ou statut */}
                  <td className="px-2 py-2 text-right font-hud text-muted">
                    {car.status === 'pit' ? (
                      <span className="text-warning">PIT</span>
                    ) : car.status === 'out' ? (
                      <span className="text-danger">OUT</span>
                    ) : (
                      car.gap
                    )}
                  </td>

                  {/* Nombre d'arrêts */}
                  <td className="px-3 py-2 text-right font-hud text-white">
                    {car.pitCount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
