// ============================================================
// STOCKAGE SÉCURISÉ — Garder le token JWT en sécurité
// ============================================================
// On utilise sessionStorage (vidé quand on ferme l'onglet).
// C'est plus sûr que localStorage qui persiste indéfiniment.
//
// En vrai sur mobile :
//   - iOS → Keychain
//   - Android → Keystore

const CLE = '__piston_secure__tokens';

export const secureStorage = {
  // Sauvegarder le token
  setTokens(data: { accessToken: string }): void {
    try {
      sessionStorage.setItem(CLE, JSON.stringify(data));
    } catch {
      // Si le navigateur bloque le stockage, tant pis
    }
  },

  // Récupérer le token
  getTokens(): { accessToken: string } | null {
    try {
      const raw = sessionStorage.getItem(CLE);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  // Supprimer le token (déconnexion)
  clearTokens(): void {
    sessionStorage.removeItem(CLE);
  },

  // Est-ce qu'on a un token valide ?
  isAuthenticated(): boolean {
    return this.getTokens() !== null;
  },
};
