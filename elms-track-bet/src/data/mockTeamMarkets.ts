// ============================================================
// DONNÉES — Marchés de paris par équipe
// ============================================================
// Chaque équipe a 3 types de paris : Vainqueur, Abandon, Safety Car
// Chaque pari a 4 cotes possibles

import type { TeamMarket } from '../types';

export const MOCK_TEAM_MARKETS: TeamMarket[] = [
  {
    teamId: 't1',
    number: '41',
    team: 'Team WRT',
    color: '#1c69d4',
    expanded: true, // Déplié par défaut
    rows: [
      { id: 't1-win', label: 'Vainqueur Général', odds: [1.8, 2.4, 3.5, 3.5], trend: 'up' },
      { id: 't1-abn', label: 'Prochain Abandon', odds: [1.8, 2.4, 3.5, 3.5], trend: 'stable' },
      { id: 't1-sc', label: 'Safety Car?', odds: [1.8, 2.4, 3.5, 3.5], trend: 'down' },
    ],
  },
  {
    teamId: 't2',
    number: '63',
    team: 'Prema Racing',
    color: '#e8303a',
    expanded: true,
    rows: [
      { id: 't2-win', label: 'Vainqueur Général', odds: [1.8, 2.4, 3.5, 3.5], trend: 'up' },
      { id: 't2-abn', label: 'Prochain Abandon', odds: [1.8, 2.4, 3.5, 3.5], trend: 'stable' },
      { id: 't2-sc', label: 'Safety Car?', odds: [1.8, 2.4, 3.5, 3.5], trend: 'down' },
    ],
  },
  {
    teamId: 't3',
    number: '92',
    team: 'Manthey Porsche GT3',
    color: '#f0f0f0',
    expanded: true,
    rows: [
      { id: 't3-win', label: 'Vainqueur Général', odds: [1.8, 2.4, 3.5, 3.5], trend: 'stable' },
      { id: 't3-abn', label: 'Prochain Abandon', odds: [1.8, 2.4, 3.5, 3.5], trend: 'up' },
      { id: 't3-sc', label: 'Safety Car?', odds: [1.8, 2.4, 3.5, 3.5], trend: 'down' },
    ],
  },
];
