// ============================================================
// DONNÉES — Les marchés de paris
// ============================================================

import type { Market } from '../types';

export const MOCK_MARKETS: Market[] = [
  {
    id: 'winner',
    name: 'Vainqueur Course',
    description: 'Hypercar — Clôture à la fin de course',
    status: 'open',
    options: [
      { id: 'w1', label: '#50 Ferrari', odds: 1.85, trend: 'up' },
      { id: 'w2', label: '#7 Toyota', odds: 2.40, trend: 'down' },
      { id: 'w3', label: '#6 Porsche', odds: 4.20, trend: 'stable' },
      { id: 'w4', label: '#8 Toyota', odds: 6.50, trend: 'stable' },
    ],
  },
  {
    id: 'sc',
    name: 'Prochain Safety Car',
    description: 'Dans les 60 prochaines minutes',
    status: 'open',
    options: [
      { id: 'sc1', label: 'Oui', odds: 1.65, trend: 'up' },
      { id: 'sc2', label: 'Non', odds: 2.15, trend: 'down' },
    ],
  },
  {
    id: 'abandon',
    name: 'Prochain Abandon',
    description: 'Prochaine voiture à abandonner',
    status: 'open',
    options: [
      { id: 'ab1', label: '#22 Jarvis', odds: 2.10, trend: 'up' },
      { id: 'ab2', label: '#31 Farfus', odds: 3.40, trend: 'stable' },
      { id: 'ab3', label: 'Autre', odds: 1.55, trend: 'down' },
    ],
  },
  {
    id: 'pitstops',
    name: 'Stratégie Pit #50 Ferrari',
    description: "Nombre total d'arrêts sur la course",
    status: 'open',
    options: [
      { id: 'ps1', label: '3 arrêts', odds: 1.70, trend: 'up' },
      { id: 'ps2', label: '4 arrêts', odds: 2.20, trend: 'stable' },
      { id: 'ps3', label: '5+ arrêts', odds: 8.00, trend: 'stable' },
    ],
  },
];
