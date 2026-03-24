// ============================================================
// STORE UI — Toasts (petites notifications) et onglets
// ============================================================

import { create } from 'zustand';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning';
}

interface UIState {
  activeTab: 'markets' | 'mybets' | 'results';
  toasts: Toast[];

  setActiveTab: (tab: UIState['activeTab']) => void;
  pushToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'markets',
  toasts: [],

  setActiveTab: (activeTab) => set({ activeTab }),

  // Afficher un toast (disparaît après 3 secondes)
  pushToast: (message, type) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 3000);
  },

  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));
