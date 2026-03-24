// ============================================================
// STORE AUTH — Connexion, inscription, profil utilisateur
// ============================================================
// Endpoints du backend :
//   POST /api/auth/register → créer un compte
//   POST /api/auth/token    → se connecter (recevoir le JWT)
//   GET  /api/auth/me       → récupérer son profil

import { create } from 'zustand';
import { api } from '../services/api';
import { secureStorage } from '../services/secureStorage';

// Ce que le serveur renvoie pour un utilisateur
interface User {
  id: number;
  username: string;
  email: string;
  piston_points: number;
}

// Ce que le serveur renvoie au login
interface TokenResponse {
  access_token: string;
  token_type: string;
}

// --- Le store ---
interface AuthState {
  user: User | null;      // L'utilisateur connecté (null si pas connecté)
  isLoading: boolean;     // Est-ce qu'on attend une réponse ?
  error: string | null;   // Message d'erreur à afficher

  register: (username: string, email: string, password: string) => Promise<boolean>;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  fetchMe: () => Promise<void>;
  updatePoints: (points: number) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  // --- Inscription ---
  register: async (username, email, password) => {
    set({ isLoading: true, error: null });
    try {
      // Étape 1 : créer le compte
      await api.post('/api/auth/register', { username, email, password });

      // Étape 2 : se connecter automatiquement
      return await get().login(username, password);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur inscription';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  // --- Connexion ---
  login: async (username, password) => {
    set({ isLoading: true, error: null });
    try {
      // Envoyer username + password au serveur (format OAuth2)
      const data = await api.postForm<TokenResponse>('/api/auth/token', {
        username,
        password,
      });

      // Stocker le JWT dans le stockage sécurisé
      secureStorage.setTokens({ accessToken: data.access_token });

      // Charger le profil utilisateur
      await get().fetchMe();

      set({ isLoading: false });
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Identifiants incorrects';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  // --- Déconnexion ---
  logout: () => {
    secureStorage.clearTokens();
    set({ user: null, error: null });
  },

  // --- Charger le profil depuis le serveur ---
  fetchMe: async () => {
    try {
      const user = await api.get<User>('/api/auth/me');
      set({ user });
    } catch {
      // Token invalide → déconnecter silencieusement
      secureStorage.clearTokens();
      set({ user: null });
    }
  },

  // --- Mettre à jour le solde localement (après un pari) ---
  updatePoints: (points) => {
    set((state) => {
      if (!state.user) return state;
      return { user: { ...state.user, piston_points: points } };
    });
  },
}));
