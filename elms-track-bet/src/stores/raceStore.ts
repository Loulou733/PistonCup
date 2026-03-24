// ============================================================
// STORE RACE — Les données de course en temps réel
// ============================================================
// Les données arrivent par 2 chemins :
//   1. GET /api/race/state → état initial au chargement
//   2. WebSocket /ws/live  → mises à jour en temps réel

import { create } from 'zustand';
import type { Car, RaceStatus } from '../types';
import { api } from '../services/api';

// Ce que le serveur envoie (via REST ou WebSocket)
interface RaceDataFromServer {
  cars: Car[];
  flag: RaceStatus;
  session: string;
  elapsed: number;
  remaining: number;
  track_status: string;
  lap_count: number;
  total_laps: number;
}

// --- Le store ---
interface RaceState {
  cars: Car[];                   // La liste des voitures
  raceStatus: RaceStatus;        // Drapeau actuel (vert, jaune, fini)
  timeRemaining: number;         // Temps restant en secondes
  elapsed: number;               // Temps écoulé en secondes
  session: string;               // Nom de la session
  lapCount: number;              // Tour actuel
  totalLaps: number;             // Nombre total de tours
  selectedCarId: string | null;  // ID de la voiture sélectionnée
  isLive: boolean;               // Est-ce qu'une course est en cours ?

  applyServerUpdate: (data: RaceDataFromServer) => void;
  fetchInitialState: () => Promise<void>;
  setFeedUnavailable: () => void;
  selectCar: (id: string | null) => void;
}

export const useRaceStore = create<RaceState>((set) => ({
  cars: [],
  raceStatus: 'green',
  timeRemaining: 0,
  elapsed: 0,
  session: '',
  lapCount: 0,
  totalLaps: 0,
  selectedCarId: null,
  isLive: false,

  // Quand le serveur envoie de nouvelles données (via WebSocket)
  applyServerUpdate: (data) =>
    set({
      cars: data.cars,
      raceStatus: data.flag,
      timeRemaining: data.remaining,
      elapsed: data.elapsed,
      session: data.session,
      lapCount: data.lap_count,
      totalLaps: data.total_laps,
      isLive: true,
    }),

  // Charger l'état initial via l'API REST
  fetchInitialState: async () => {
    try {
      const data = await api.get<RaceDataFromServer>('/api/race/state');
      set({
        cars: data.cars,
        raceStatus: data.flag,
        timeRemaining: data.remaining,
        elapsed: data.elapsed,
        session: data.session,
        lapCount: data.lap_count,
        totalLaps: data.total_laps,
        isLive: true,
      });
    } catch {
      // Pas de course en cours — c'est normal
      set({ isLive: false });
    }
  },

  // Le feed live est coupé
  setFeedUnavailable: () => set({ isLive: false }),

  // Sélectionner une voiture (cliquer dessus sur la carte)
  selectCar: (selectedCarId) => set({ selectedCarId }),
}));
