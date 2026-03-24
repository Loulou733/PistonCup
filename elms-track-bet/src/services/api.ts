// ============================================================
// API — Communiquer avec le backend FastAPI
// ============================================================
// Ce fichier sert à envoyer des requêtes HTTP au serveur.
// Il ajoute automatiquement le token JWT pour prouver qu'on est connecté.

import { secureStorage } from './secureStorage';

// Adresse du serveur (modifiable dans le fichier .env)
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000';

// --- Classe d'erreur pour les réponses du serveur ---
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// --- Fonction principale : envoyer une requête ---
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // Récupérer le token JWT stocké
  const tokens = secureStorage.getTokens();

  // Préparer les headers (en-têtes de la requête)
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) ?? {}),
  };

  // Si on a un token, l'ajouter dans le header Authorization
  if (tokens?.accessToken) {
    headers['Authorization'] = `Bearer ${tokens.accessToken}`;
  }

  // Envoyer la requête
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  // Si le serveur dit "non autorisé" (token expiré) → déconnecter
  if (res.status === 401) {
    secureStorage.clearTokens();
    window.location.href = '/login';
    throw new ApiError(401, 'Session expirée');
  }

  // Si le serveur renvoie une autre erreur
  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: 'Erreur serveur' }));
    throw new ApiError(res.status, body.detail ?? `Erreur ${res.status}`);
  }

  // Si le serveur dit "OK mais pas de contenu"
  if (res.status === 204) return undefined as T;

  // Sinon, retourner les données en JSON
  return res.json();
}

// --- Raccourcis simples ---
export const api = {
  // Récupérer des données
  get: <T>(path: string) => request<T>(path),

  // Envoyer des données (JSON)
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    }),

  // Modifier des données
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    }),

  // Envoyer un formulaire (pour le login OAuth2)
  postForm: <T>(path: string, data: Record<string, string>) =>
    request<T>(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString(),
    }),
};
