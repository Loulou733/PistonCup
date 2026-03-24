// ============================================================
// COMPOSANT — TrackMap : carte SVG du circuit
// Affiche le tracé statique, les repères, les secteurs et
// la ligne de départ/arrivée. Les voitures sont rendues par
// des composants CarDot isolés pour éviter les re-rendus inutiles.
// ============================================================

import { useMemo } from 'react';
import { useRaceStore } from '../../stores/raceStore';
import { getPositionOnTrack, getTrackPathD, SECTOR_POSITIONS, LANDMARKS } from '../../utils/trackPath';
import CarDot from './CarDot';

export default function TrackMap() {
  const cars = useRaceStore((s) => s.cars);

  // Voitures actives et identifiant du leader (recalculé seulement quand la liste change)
  const { activeCars, leaderId } = useMemo(() => {
    const active = cars.filter((c) => c.status !== 'out');
    const leader = cars.find((c) => c.position === 1);
    return { activeCars: active, leaderId: leader?.id ?? null };
  }, [cars]);

  // Tracé SVG du circuit (statique, calculé une seule fois)
  const trackPathD = useMemo(() => getTrackPathD(), []);

  return (
    <div className="w-full aspect-[3/2] relative">
      <svg viewBox="0 0 600 400" className="w-full h-full">
        {/* Filtre de lueur pour le leader */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Surface de la piste */}
        <path
          d={trackPathD}
          fill="none"
          stroke="#1a2636"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Ligne centrale en pointillés */}
        <path
          d={trackPathD}
          fill="none"
          stroke="#2a3a4a"
          strokeWidth="1"
          strokeDasharray="8 6"
        />

        {/* Noms des repères (virages, lignes droites, etc.) */}
        {LANDMARKS.map((lm) => {
          const pos = getPositionOnTrack(lm.pct);
          const isTop = pos.y < 200;
          const yOff = isTop ? -22 : 22;
          return (
            <text
              key={lm.name}
              x={pos.x}
              y={pos.y + yOff}
              fill="#3a4d5c"
              fontSize="8"
              fontFamily="Rajdhani"
              fontWeight="600"
              textAnchor="middle"
            >
              {lm.name}
            </text>
          );
        })}

        {/* Marqueurs de secteurs (S1, S2, S3) */}
        {Object.values(SECTOR_POSITIONS).map((sec) => {
          const pos = getPositionOnTrack(sec.pct);
          return (
            <g key={sec.label}>
              <line
                x1={pos.x - 10}
                y1={pos.y - 16}
                x2={pos.x + 10}
                y2={pos.y - 16}
                stroke={sec.color}
                strokeWidth="2"
              />
              <text
                x={pos.x}
                y={pos.y - 22}
                fill={sec.color}
                fontSize="10"
                fontFamily="Orbitron"
                fontWeight="700"
                textAnchor="middle"
              >
                {sec.label}
              </text>
            </g>
          );
        })}

        {/* Ligne de départ / arrivée (damier) */}
        {(() => {
          const sf = getPositionOnTrack(0);
          return (
            <g>
              <line
                x1={sf.x - 2}
                y1={sf.y - 16}
                x2={sf.x - 2}
                y2={sf.y + 16}
                stroke="white"
                strokeWidth="2"
              />
              <rect x={sf.x - 6} y={sf.y - 16} width="8" height="4" fill="white" />
              <rect x={sf.x - 6} y={sf.y - 10} width="4" height="4" fill="white" />
              <rect x={sf.x - 2} y={sf.y - 12} width="4" height="4" fill="white" />
              <text
                x={sf.x + 12}
                y={sf.y - 18}
                fill="white"
                fontSize="9"
                fontFamily="Orbitron"
                fontWeight="700"
              >
                S/F
              </text>
            </g>
          );
        })()}

        {/* Points des voitures — chaque CarDot est isolé pour la performance */}
        {activeCars.map((car) => (
          <CarDot
            key={car.id}
            carId={car.id}
            isLeader={car.id === leaderId}
          />
        ))}
      </svg>
    </div>
  );
}
