// ============================================================
// COMPOSANT — TelemetryPanel : panneau de télémétrie simulée
// Affiche vitesse, régime moteur et températures de pneus
// pour la voiture sélectionnée (ou le leader par défaut).
// ============================================================

import { useRaceStore } from '../../stores/raceStore';

export default function TelemetryPanel() {
  // Voiture sélectionnée ou leader par défaut
  const selectedCarId = useRaceStore((s) => s.selectedCarId);
  const cars = useRaceStore((s) => s.cars);

  const car = selectedCarId
    ? cars.find((c) => c.id === selectedCarId)
    : cars.find((c) => c.position === 1);

  if (!car) return null;

  // Valeurs simulées de télémétrie basées sur la position dans le secteur
  const speed = car.status === 'pit' ? 60 : Math.round(180 + car.sector * 120 + Math.random() * 15);
  const rpm = car.status === 'pit' ? 3500 : Math.round(6000 + car.sector * 3500 + Math.random() * 500);

  // Températures simulées des pneus (avant et arrière)
  const tireFrontL = Math.round(95 + Math.random() * 15);
  const tireFrontR = Math.round(98 + Math.random() * 12);
  const tireRearL = Math.round(95 + Math.random() * 15);
  const tireRearR = Math.round(98 + Math.random() * 12);

  return (
    <div className="bg-surface border border-dim/30 rounded-xl p-4">
      {/* Titre avec numéro et équipe */}
      <h3 className="font-hud text-xs font-bold text-gold uppercase tracking-wider mb-3">
        Télémétrie Pilote Sélectionné (#{car.number} {car.team.split(' ')[0]})
      </h3>

      {/* Grille des données de télémétrie */}
      <div className="grid grid-cols-1 gap-1.5 font-hud text-xs">
        <div className="flex justify-between">
          <span className="text-muted">VITESSE :</span>
          <span className="text-white font-bold">{speed} km/h</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">RÉGIME :</span>
          <span className="text-white font-bold">{rpm} RPM</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">T° PNEUS (F):</span>
          <span className="text-white font-bold">{tireFrontL}°C | (R): {tireFrontR}°C</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">T° PNEUS (F):</span>
          <span className="text-white font-bold">{tireRearL}°C | (R): {tireRearR}°C</span>
        </div>
      </div>
    </div>
  );
}
