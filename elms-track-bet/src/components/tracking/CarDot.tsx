// ============================================================
// COMPOSANT — CarDot : point SVG représentant une voiture sur la carte
// Chaque CarDot s'abonne uniquement à sa propre position dans le store,
// ce qui évite de re-rendre toute la carte à chaque mise à jour (500 ms).
// ============================================================

import { memo } from 'react';
import { useRaceStore } from '../../stores/raceStore';
import { getPositionOnTrack } from '../../utils/trackPath';

interface CarDotProps {
  carId: string;
  isLeader: boolean;
}

function CarDotInner({ carId, isLeader }: CarDotProps) {
  // Lecture ciblée : on ne lit que les données de cette voiture
  const sector = useRaceStore((s) => s.cars.find((c) => c.id === carId)?.sector ?? 0);
  const color = useRaceStore((s) => s.cars.find((c) => c.id === carId)?.color ?? '#fff');
  const number = useRaceStore((s) => s.cars.find((c) => c.id === carId)?.number ?? '');
  const selectedCarId = useRaceStore((s) => s.selectedCarId);
  const selectCar = useRaceStore((s) => s.selectCar);

  const isSelected = selectedCarId === carId;

  // Calcul de la position (x, y) sur le tracé du circuit
  const pos = getPositionOnTrack(sector);

  // Le leader a un cercle plus grand
  const r = isLeader ? 7 : 5;

  return (
    <g
      onClick={() => selectCar(isSelected ? null : carId)}
      style={{ cursor: 'pointer' }}
    >
      {/* Cercle de la voiture */}
      <circle
        cx={pos.x}
        cy={pos.y}
        r={r}
        fill={color}
        stroke={isSelected ? '#00d4ff' : 'rgba(0,0,0,0.5)'}
        strokeWidth={isSelected ? 2.5 : 1.5}
        filter={isLeader ? 'url(#glow)' : undefined}
      />

      {/* Numéro affiché sous le point */}
      <text
        x={pos.x}
        y={pos.y + 16}
        fill="white"
        fontSize="8"
        fontFamily="Orbitron"
        textAnchor="middle"
        opacity={isSelected || isLeader ? 1 : 0.6}
      >
        #{number}
      </text>
    </g>
  );
}

// memo évite les re-rendus si les props n'ont pas changé
export default memo(CarDotInner);
