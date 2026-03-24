// ============================================================
// TRACÉ DU CIRCUIT — Le Mans (Circuit de la Sarthe)
// ============================================================
// Ce fichier décrit le tracé du circuit en coordonnées SVG (600×400).
// On utilise ~50 points pour dessiner le circuit.
// La fonction getPositionOnTrack() permet de placer une voiture
// à n'importe quel pourcentage du circuit (0.0 = départ, 1.0 = tour complet).

// --- Les points du circuit (x, y) ---
const TRACK_POINTS: { x: number; y: number }[] = [
  // Ligne de départ/arrivée (bas gauche)
  { x: 135, y: 340 },

  // Virage 1-2 → vers Dunlop
  { x: 120, y: 325 },
  { x: 108, y: 305 },
  { x: 95, y: 280 },

  // Pont Dunlop → courbe
  { x: 78, y: 258 },
  { x: 62, y: 238 },
  { x: 52, y: 218 },

  // Les Esses (virages en S)
  { x: 55, y: 195 },
  { x: 65, y: 178 },
  { x: 72, y: 162 },
  { x: 68, y: 145 },

  // Tertre Rouge → entrée ligne droite des Hunaudières
  { x: 62, y: 128 },
  { x: 68, y: 112 },
  { x: 82, y: 100 },
  { x: 100, y: 92 },

  // Ligne droite Playstation
  { x: 125, y: 85 },
  { x: 155, y: 78 },

  // Ligne droite des Hunaudières (la plus longue au monde !)
  { x: 195, y: 68 },
  { x: 240, y: 56 },
  { x: 290, y: 44 },
  { x: 340, y: 35 },

  // Chicane Michelin (1ère chicane)
  { x: 370, y: 30 },
  { x: 385, y: 34 },
  { x: 395, y: 40 },

  // Suite de la ligne droite
  { x: 415, y: 38 },
  { x: 445, y: 32 },
  { x: 480, y: 28 },

  // Chicane Mulsanne (2ème chicane, en haut à droite)
  { x: 510, y: 28 },
  { x: 530, y: 35 },
  { x: 540, y: 48 },

  // Descente vers Indianapolis
  { x: 545, y: 72 },
  { x: 545, y: 100 },
  { x: 540, y: 130 },

  // Chicane Indianapolis
  { x: 530, y: 150 },
  { x: 518, y: 162 },
  { x: 510, y: 175 },

  // Descente vers Arnage
  { x: 515, y: 195 },
  { x: 522, y: 218 },
  { x: 525, y: 240 },

  // Arnage (virage serré à droite)
  { x: 520, y: 260 },
  { x: 508, y: 275 },
  { x: 490, y: 282 },

  // Courbes Porsche / Maison Blanche (retour vers la gauche)
  { x: 465, y: 285 },
  { x: 438, y: 292 },
  { x: 410, y: 302 },
  { x: 380, y: 315 },
  { x: 350, y: 325 },
  { x: 318, y: 332 },

  // Virage Maison Blanche
  { x: 290, y: 340 },
  { x: 265, y: 348 },
  { x: 242, y: 355 },

  // Ford Chicane (dernière chicane avant la ligne)
  { x: 218, y: 358 },
  { x: 198, y: 355 },
  { x: 182, y: 348 },

  // Retour à la ligne de départ
  { x: 165, y: 345 },
  { x: 148, y: 342 },
  { x: 135, y: 340 },
];

// --- Obtenir la position x,y d'une voiture sur le circuit ---
// pct = pourcentage du tour (0.0 à 1.0)
// Retourne les coordonnées SVG interpolées
export function getPositionOnTrack(pct: number): { x: number; y: number } {
  // S'assurer que pct est entre 0 et 1
  const clamped = ((pct % 1) + 1) % 1;

  // Trouver les 2 points entre lesquels on se trouve
  const total = TRACK_POINTS.length - 1;
  const idx = clamped * total;
  const lower = Math.floor(idx);
  const upper = Math.min(lower + 1, total);
  const t = idx - lower; // Pourcentage entre les 2 points

  // Interpolation linéaire entre les 2 points
  return {
    x: TRACK_POINTS[lower].x + (TRACK_POINTS[upper].x - TRACK_POINTS[lower].x) * t,
    y: TRACK_POINTS[lower].y + (TRACK_POINTS[upper].y - TRACK_POINTS[lower].y) * t,
  };
}

// --- Générer le chemin SVG du circuit (pour l'attribut "d" de <path>) ---
export function getTrackPathD(): string {
  return TRACK_POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
}

// --- Positions des 3 secteurs ---
export const SECTOR_POSITIONS = {
  s1: { pct: 0.0, color: '#00d4ff', label: 'S1' },   // Cyan
  s2: { pct: 0.35, color: '#ff9500', label: 'S2' },   // Orange
  s3: { pct: 0.68, color: '#a855f7', label: 'S3' },   // Violet
};

// --- Noms des virages/lieux sur le circuit ---
export const LANDMARKS: { name: string; pct: number }[] = [
  { name: 'S/F', pct: 0.0 },
  { name: 'Dunlop', pct: 0.07 },
  { name: 'Esses', pct: 0.13 },
  { name: 'Tertre Rouge', pct: 0.2 },
  { name: 'Mulsanne Str.', pct: 0.38 },
  { name: 'Mulsanne', pct: 0.5 },
  { name: 'Indianapolis', pct: 0.58 },
  { name: 'Arnage', pct: 0.68 },
  { name: 'Porsche', pct: 0.75 },
  { name: 'Maison Blanche', pct: 0.84 },
  { name: 'Ford Chicane', pct: 0.92 },
];
