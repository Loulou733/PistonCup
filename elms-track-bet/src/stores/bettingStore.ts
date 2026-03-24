// ============================================================
// STORE BETTING — Gérer les paris
// ============================================================
// Endpoints du backend :
//   POST /api/bets → placer un pari
//   GET  /api/bets → récupérer mes paris

import { create } from 'zustand';
import type { OddsOption, PlacedBet } from '../types';
import { calcPotentialGain } from '../utils/odds';
import { api, ApiError } from '../services/api';
import { useAuthStore } from './authStore';

// Limites de mise
const MISE_MIN = 1;
const MISE_MAX = 10_000;

// Ce que le serveur renvoie pour un pari
interface BetFromServer {
  id: number;
  race_name: string;
  bet_type: string;
  predicted_value: string;
  amount: number;
  status: 'pending' | 'won' | 'lost' | 'locked';
  created_at: string;
}

// --- Le store ---
interface BettingState {
  placedBets: PlacedBet[];       // Mes paris
  selectedOption: { marketId: string; option: OddsOption } | null; // Ce qu'on veut parier
  stakeAmount: number;           // Combien on veut miser
  isSubmitting: boolean;         // En train d'envoyer un pari ?
  betsLocked: boolean;           // Paris gelés (safety car) ?

  selectOption: (marketId: string, option: OddsOption) => void;
  clearSelection: () => void;
  setStake: (amount: number) => void;
  validateStake: (raw: number) => { valid: boolean; sanitized: number; error?: string };
  placeBet: () => Promise<{ success: boolean; error?: string }>;
  fetchMyBets: () => Promise<void>;
  setBetsLocked: (locked: boolean) => void;
}

export const useBettingStore = create<BettingState>((set, get) => ({
  placedBets: [],
  selectedOption: null,
  stakeAmount: 25,
  isSubmitting: false,
  betsLocked: false,

  // Sélectionner une cote
  selectOption: (marketId, option) =>
    set({ selectedOption: { marketId, option } }),

  // Annuler la sélection
  clearSelection: () => set({ selectedOption: null, stakeAmount: 25 }),

  // Changer la mise
  setStake: (amount) => {
    const { sanitized } = get().validateStake(amount);
    set({ stakeAmount: sanitized });
  },

  // Vérifier que la mise est valide
  validateStake: (raw: number) => {
    if (typeof raw !== 'number' || !Number.isFinite(raw) || Number.isNaN(raw)) {
      return { valid: false, sanitized: MISE_MIN, error: 'Montant invalide' };
    }
    const rounded = Math.round(raw * 100) / 100;
    if (rounded < MISE_MIN) {
      return { valid: false, sanitized: MISE_MIN, error: `Mise minimum : ${MISE_MIN} PC` };
    }
    if (rounded > MISE_MAX) {
      return { valid: false, sanitized: MISE_MAX, error: `Mise maximum : ${MISE_MAX} PC` };
    }
    return { valid: true, sanitized: rounded };
  },

  // --- Placer un pari (avec Optimistic UI) ---
  placeBet: async () => {
    const { stakeAmount, selectedOption, isSubmitting, betsLocked } = get();
    const user = useAuthStore.getState().user;

    // Vérifications
    if (isSubmitting) return { success: false, error: 'Pari en cours...' };
    if (!selectedOption) return { success: false, error: 'Aucune sélection' };
    if (betsLocked) return { success: false, error: 'Paris gelés (Safety Car)' };
    if (!user) return { success: false, error: 'Non connecté' };

    const { valid, error: stakeError } = get().validateStake(stakeAmount);
    if (!valid) return { success: false, error: stakeError };

    if (user.piston_points < stakeAmount) {
      return { success: false, error: 'Solde insuffisant' };
    }

    // OPTIMISTIC UI : on déduit le solde AVANT la réponse du serveur
    const ancienSolde = user.piston_points;
    useAuthStore.getState().updatePoints(ancienSolde - stakeAmount);

    // Créer le pari temporaire
    const tempBet: PlacedBet = {
      id: `temp-${Date.now()}`,
      marketId: selectedOption.marketId,
      marketName: selectedOption.marketId,
      selection: selectedOption.option.label,
      odds: selectedOption.option.odds,
      stake: stakeAmount,
      potentialGain: calcPotentialGain(stakeAmount, selectedOption.option.odds),
      placedAt: new Date(),
      status: 'pending',
    };

    set((state) => ({
      isSubmitting: true,
      placedBets: [tempBet, ...state.placedBets],
      selectedOption: null,
      stakeAmount: 25,
    }));

    // Envoyer au serveur
    try {
      await api.post('/api/bets', {
        race_name: selectedOption.marketId,
        bet_type: selectedOption.marketId,
        predicted_value: selectedOption.option.label,
        amount: stakeAmount,
      });

      set({ isSubmitting: false });
      return { success: true };
    } catch (err) {
      // ROLLBACK : le serveur a refusé → on remet le solde
      useAuthStore.getState().updatePoints(ancienSolde);
      set((state) => ({
        isSubmitting: false,
        placedBets: state.placedBets.filter((b) => b.id !== tempBet.id),
      }));

      const message = err instanceof ApiError ? err.message : 'Erreur serveur';
      return { success: false, error: message };
    }
  },

  // --- Charger mes paris depuis le serveur ---
  fetchMyBets: async () => {
    try {
      const serverBets = await api.get<BetFromServer[]>('/api/bets');
      const bets: PlacedBet[] = serverBets.map((b) => ({
        id: String(b.id),
        marketId: b.bet_type,
        marketName: b.race_name,
        selection: b.predicted_value,
        odds: 2.0,
        stake: b.amount,
        potentialGain: b.amount * 2,
        placedAt: new Date(b.created_at),
        status: b.status === 'locked' ? 'pending' : b.status,
      }));
      set({ placedBets: bets });
    } catch {
      // Pas grave, on garde les paris locaux
    }
  },

  // Geler ou dégeler les paris
  setBetsLocked: (locked) => set({ betsLocked: locked }),
}));
