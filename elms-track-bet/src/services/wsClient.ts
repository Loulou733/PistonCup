// ============================================================
// WEBSOCKET — Recevoir les données de course en temps réel
// ============================================================
// Se connecte au serveur FastAPI sur /ws/live.
// Quand la connexion se coupe, on réessaie automatiquement
// avec un délai qui double à chaque fois (exponential backoff).

// --- Types ---
export type WSStatus = 'connected' | 'connecting' | 'disconnected';

export interface WSMessage {
  type: string;
  [key: string]: unknown;
}

// --- Le client WebSocket ---
class WSClient {
  private ws: WebSocket | null = null;
  private status: WSStatus = 'disconnected';
  private url: string;
  private shouldReconnect = false;
  private reconnectAttempts = 0;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;

  // Les fonctions qui écoutent les messages et le statut
  private messageListeners = new Set<(msg: WSMessage) => void>();
  private statusListeners = new Set<(status: WSStatus) => void>();

  constructor() {
    const base = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8000';
    this.url = `${base}/ws/live`;
  }

  // --- Ouvrir la connexion ---
  connect(): void {
    if (this.status === 'connected' || this.status === 'connecting') return;

    this.shouldReconnect = true;
    this.setStatus('connecting');

    try {
      this.ws = new WebSocket(this.url);
    } catch {
      this.scheduleReconnect();
      return;
    }

    // Quand la connexion s'ouvre
    this.ws.onopen = () => {
      this.reconnectAttempts = 0; // Reset le compteur
      this.setStatus('connected');
    };

    // Quand on reçoit un message du serveur
    this.ws.onmessage = (event) => {
      try {
        const msg: WSMessage = JSON.parse(event.data);
        // Prévenir tous les listeners
        this.messageListeners.forEach((fn) => fn(msg));
      } catch {
        // Message pas en JSON — on ignore
      }
    };

    // Quand la connexion se ferme
    this.ws.onclose = () => {
      this.setStatus('disconnected');
      if (this.shouldReconnect) {
        this.scheduleReconnect();
      }
    };

    // Les erreurs sont gérées par onclose
    this.ws.onerror = () => {};
  }

  // --- Fermer la connexion ---
  disconnect(): void {
    this.shouldReconnect = false;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.setStatus('disconnected');
  }

  // --- S'abonner aux messages ---
  onMessage(fn: (msg: WSMessage) => void): () => void {
    this.messageListeners.add(fn);
    // Retourne une fonction pour se désabonner
    return () => { this.messageListeners.delete(fn); };
  }

  // --- S'abonner aux changements de statut ---
  onStatus(fn: (status: WSStatus) => void): () => void {
    this.statusListeners.add(fn);
    fn(this.status); // Appel immédiat avec le statut actuel
    return () => { this.statusListeners.delete(fn); };
  }

  getStatus(): WSStatus {
    return this.status;
  }

  // --- Interne : changer le statut et prévenir les listeners ---
  private setStatus(s: WSStatus): void {
    this.status = s;
    this.statusListeners.forEach((fn) => fn(s));
  }

  // --- Interne : réessayer de se connecter avec un délai croissant ---
  private scheduleReconnect(): void {
    // Délai : 1s, 2s, 4s, 8s, 16s, 32s, 60s max
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 60_000);
    this.reconnectAttempts++;

    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }
}

// Instance unique utilisée partout dans l'app
export const wsClient = new WSClient();
