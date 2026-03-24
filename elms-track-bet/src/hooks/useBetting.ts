// ============================================================
// HOOK — Logique de placement de pari
// ============================================================
// Ce hook combine les stores betting et auth pour fournir
// tout ce dont les composants de paris ont besoin.

import { useBettingStore } from '../stores/bettingStore';
import { useAuthStore } from '../stores/authStore';
import { useUIStore } from '../stores/uiStore';

export function useBetting() {
  // Récupérer les données des stores
  const {
    selectedOption,
    stakeAmount,
    isSubmitting,
    betsLocked,
    selectOption,
    setStake,
    placeBet,
    clearSelection,
  } = useBettingStore();

  const user = useAuthStore((s) => s.user);
  const pushToast = useUIStore((s) => s.pushToast);

  // Le solde vient du profil utilisateur
  const balance = user?.piston_points ?? 0;

  // Placer le pari et afficher un toast
  const handlePlaceBet = async () => {
    const result = await placeBet();
    if (result.success) {
      pushToast('Pari placé avec succès !', 'success');
      // Recharger le profil pour avoir le vrai solde
      useAuthStore.getState().fetchMe();
    } else if (result.error) {
      pushToast(result.error, 'error');
    }
  };

  // Est-ce qu'on peut placer un pari ?
  const canPlaceBet =
    !isSubmitting &&           // Pas déjà en cours
    !betsLocked &&             // Pas en safety car
    selectedOption !== null &&  // On a sélectionné quelque chose
    stakeAmount > 0 &&         // La mise est positive
    balance >= stakeAmount;    // On a assez de PitCoins

  return {
    selectedOption,
    stakeAmount,
    balance,
    isSubmitting,
    canPlaceBet,
    betsLocked,
    selectOption,
    setStake,
    handlePlaceBet,
    clearSelection,
  };
}
