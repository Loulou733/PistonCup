// ============================================================
// TYPES — La forme de toutes nos données
// ============================================================

// Statut d'une voiture : en course, aux stands, ou abandonne
export type CarStatus = 'racing' | 'pit' | 'out';

// Statut de la course : drapeau vert, safety car (jaune), ou terminée
export type RaceStatus = 'green' | 'fcy' | 'finished';

// Statut d'un marché de paris : ouvert, gelé (safety car), ou fermé
export type MarketStatus = 'open' | 'frozen' | 'closed';

// Tendance d'une cote : monte, descend, ou stable
export type OddsTrend = 'up' | 'down' | 'stable';

// Statut d'un pari : en attente, gagné, ou perdu
export type BetStatus = 'pending' | 'won' | 'lost';

// --- Une voiture ---
export interface Car {
  id: string;
  number: string;
  drivers: string[];
  team: string;
  color: string;         // couleur de l'écurie (hex)
  position: number;      // 1 = premier
  laps: number;          // nombre de tours effectués
  gap: string;           // écart avec le leader ("LEADER", "+12.4s", "+1L")
  lastLapTime: string;   // temps du dernier tour
  bestLapTime: string;   // meilleur temps
  sector: number;        // position sur le circuit (0.0 à 1.0)
  lastPitLap: number;    // tour du dernier arrêt
  pitCount: number;      // nombre total d'arrêts
  status: CarStatus;
  pitStartedAt: number | null; // timestamp quand le pit a commencé
}

// --- Une option de pari (ex: "Ferrari gagne à 1.85") ---
export interface OddsOption {
  id: string;
  label: string;    // ex: "#50 Ferrari"
  odds: number;     // la cote (ex: 1.85)
  trend: OddsTrend; // la cote monte ou descend ?
}

// --- Un marché de paris (ex: "Vainqueur Course") ---
export interface Market {
  id: string;
  name: string;
  description: string;
  status: MarketStatus;
  options: OddsOption[];
}

// --- Un marché par équipe (pour la page Paris) ---
export interface TeamBetRow {
  id: string;
  label: string;     // ex: "Vainqueur Général"
  odds: number[];    // les 4 cotes disponibles
  trend: OddsTrend;
}

export interface TeamMarket {
  teamId: string;
  number: string;
  team: string;
  color: string;
  rows: TeamBetRow[];
  expanded: boolean;
}

// --- Un pari placé par l'utilisateur ---
export interface PlacedBet {
  id: string;
  marketId: string;
  marketName: string;
  selection: string;    // ce qu'on a parié (ex: "#50 Ferrari")
  odds: number;         // la cote au moment du pari
  stake: number;        // combien on a misé
  potentialGain: number; // ce qu'on peut gagner
  placedAt: Date;
  status: BetStatus;
}
