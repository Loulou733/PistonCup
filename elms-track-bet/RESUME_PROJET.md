# Piston Cup — Track & Bet

## Résumé du projet

Application frontend de suivi de courses d'endurance (ELMS / 24h du Mans) avec système de paris virtuels en **PitCoins (PC)**. Toutes les données sont mockées en local — pas de backend réel.

---

## Stack Technique

| Technologie | Rôle |
|---|---|
| React 19 + TypeScript | Framework UI |
| Vite 8 | Build tool (~900ms build) |
| Tailwind CSS v3 | Styling — palette custom (bg/surface/s2/s3/accent/gold/danger…) |
| Zustand | State management — 3 stores (race, betting, UI) |
| React Router v6 | Navigation entre les 6 pages |
| Recharts | Graphiques (installé, prêt à utiliser) |
| Lucide React | Icônes |
| Orbitron | Font HUD / chiffres / cotes |
| Rajdhani | Font UI / labels |

---

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | **HomePage** | Hero banner "4H de Spa", section paris tendances (3 cards live), dernières actus (3 articles) |
| `/live` | **LiveStream** | iframe YouTube stream + sidebar paris + timing strip |
| `/tracking` | **LiveTracking** | Circuit SVG Le Mans animé, télémétrie (vitesse/RPM/pneus), classement tableau complet, Paris Express, Radio Équipe |
| `/betting` | **Hub des Paris** | Hero avec solde 2 500 PC + bonus quotidien, onglets (Ouverts/En cours/Historique), marchés par équipe dépliables, Ticket de Pari, Radio Équipe |
| `/news` | **News Hub** | Hero, grille 6 articles (3 colonnes), sidebar Équipes à la Une + Meilleurs Moments + Radio |
| `/profile` | **Profil** | Stats (solde, total misé, paris placés/gagnés), historique des paris |

---

## Architecture Frontend

### Stores Zustand

- **raceStore** — voitures (8 Hypercars), statut course (green/fcy/finished), countdown, tours, voiture sélectionnée
- **bettingStore** — solde PitCoins, marchés, paris placés, option sélectionnée, mise, validation, Optimistic UI
- **uiStore** — onglet actif, toasts, navigation

### Services

- **wsClient.ts** — Client WebSocket simulé avec reconnexion automatique (exponential backoff 1s → 30s), événements typés (car_position, odds_update, betting_locked, pit_stop, safety_car…)
- **secureStorage.ts** — Stockage sécurisé JWT simulé (sessionStorage, simule iOS Keychain / Android Keystore)
- **newsCache.ts** — Cache local news (localStorage, TTL 5min) pour startup rapide et accès hors-ligne partiel
- **pushNotifications.ts** — Notifications push simulées (browser Notification API + fallback toast in-app)

### Hooks

- **useRaceSimulator** — Écoute les événements WebSocket et met à jour les stores (positions, cotes, FCY, pit stops)
- **useCountdown** — Formatte le temps restant depuis le store
- **useBetting** — Logique de placement de pari (validation, soumission async, toasts)

---

## Conformité Cahier des Charges

### §1 — Stack & Architecture

| Exigence | Statut | Implémentation |
|---|---|---|
| React + TypeScript + Zustand | ✅ | React 19, TS strict, 3 stores Zustand |
| Dark Mode par défaut | ✅ | Palette sombre cohérente sur toutes les pages |
| Approche composants (Atomic Design) | ✅ | `ui/`, `layout/`, `tracking/`, `standings/`, `betting/`, `news/` |

### §2 — Live Tracking & WebSockets

| Exigence | Statut | Implémentation |
|---|---|---|
| Client WebSocket avec reconnexion | ✅ | `wsClient.ts` — exponential backoff (1s → 30s max) |
| Rendu haute fréquence isolé | ✅ | `CarDot.tsx` — `memo` + sélecteur Zustand par voiture |
| Timers locaux (pit stop) | ✅ | `PitTimer.tsx` — basé sur timestamp `pitStartedAt` du serveur |

### §3 — Système de Paris

| Exigence | Statut | Implémentation |
|---|---|---|
| Optimistic UI + Rollback | ✅ | Débit immédiat, rollback solde + marquage "perdu" si échec serveur |
| Protection double-soumission | ✅ | Flag `isSubmitting` dans le store, bouton disabled + texte "VALIDATION…" |
| Verrouillage dynamique (WSS) | ✅ | Événements `betting_locked` / `betting_unlocked` via safety car |
| Solde omniprésent (navbar) | ✅ | `BalancePill` avec icône PitCoins dans TopBar, toutes les pages |

### §4 — News & Rétention

| Exigence | Statut | Implémentation |
|---|---|---|
| Cache local (hors-ligne) | ✅ | `newsCache.ts` — localStorage avec TTL 5 minutes |
| Notifications Push | ✅ | `pushNotifications.ts` — browser Notification API + fallback toast |

### §5 — Sécurité

| Exigence | Statut | Implémentation |
|---|---|---|
| Stockage sécurisé JWT | ✅ | `secureStorage.ts` — sessionStorage (simule Keychain/Keystore) |
| Sanitization front | ✅ | `validateStake()` — NaN, min/max (1–10 000), arrondi 2 décimales |

---

## Branding

- **Logo** — SVG Piston Cup (piston doré + étoile filante), `PistonCupLogo.tsx`
- **Favicon** — Piston doré sur fond navy
- **Monnaie virtuelle** — PitCoins (PC), 2 500 PC de départ
- **Navigation** — HOME · LIVE · TRACKING · PARIS · NEWS
- **Circuit** — Le Mans (Circuit de la Sarthe) avec landmarks (Dunlop, Esses, Tertre Rouge, Mulsanne, Indianapolis, Arnage, Maison Blanche, Ford Chicane)

---

## Structure de Fichiers

```
src/
├── main.tsx
├── App.tsx
├── index.css
├── components/
│   ├── layout/
│   │   ├── TopBar.tsx              ← navbar Piston Cup + nav + avatar + PitCoins
│   │   ├── SidebarLeft.tsx         ← classement (legacy)
│   │   └── SidebarRight.tsx        ← paris + coupon (legacy)
│   ├── tracking/
│   │   ├── TrackMap.tsx            ← SVG circuit Le Mans + CarDots isolés
│   │   ├── CarDot.tsx             ← composant isolé haute fréquence (memo)
│   │   ├── TelemetryPanel.tsx     ← vitesse, RPM, T° pneus
│   │   ├── HudOverlay.tsx         ← best lap, secteurs S1/S2/S3
│   │   ├── TimingStrip.tsx        ← barre timing en bas
│   │   ├── PitTimer.tsx           ← timer local basé sur timestamp serveur
│   │   └── FCYBanner.tsx          ← bannière Full Course Yellow
│   ├── standings/
│   │   ├── StandingsTable.tsx     ← tableau complet POS/#/PILOTE/ÉQUIPE/GAP/PITS
│   │   ├── StandingsList.tsx      ← classement compact (sidebar)
│   │   ├── CarRow.tsx
│   │   └── StintBar.tsx
│   ├── betting/
│   │   ├── TeamMarketCard.tsx     ← marchés par équipe dépliables
│   │   ├── MarketCard.tsx         ← carte marché classique
│   │   ├── OddsButton.tsx
│   │   ├── BetSlip.tsx            ← Ticket de Pari (input mise + gains)
│   │   ├── BetHistory.tsx
│   │   ├── ParisExpress.tsx       ← widgets paris rapides (sidebar)
│   │   └── RadioEquipe.tsx        ← radio équipe simulée
│   ├── news/
│   │   ├── NewsFeed.tsx           ← feed avec cache local
│   │   └── NewsCard.tsx
│   └── ui/
│       ├── PistonCupLogo.tsx      ← logo SVG
│       ├── Badge.tsx
│       ├── Toast.tsx
│       ├── LiveDot.tsx
│       └── BalancePill.tsx        ← solde PitCoins
├── pages/
│   ├── HomePage.tsx
│   ├── LiveStreamPage.tsx
│   ├── LiveTracking.tsx
│   ├── BettingPage.tsx
│   ├── NewsPage.tsx
│   └── ProfilePage.tsx
├── hooks/
│   ├── useRaceSimulator.ts       ← consomme les événements WebSocket
│   ├── useCountdown.ts
│   └── useBetting.ts
├── stores/
│   ├── raceStore.ts
│   ├── bettingStore.ts
│   └── uiStore.ts
├── services/
│   ├── wsClient.ts               ← WebSocket simulé + reconnexion
│   ├── secureStorage.ts          ← JWT secure storage
│   ├── newsCache.ts              ← cache localStorage
│   └── pushNotifications.ts      ← notifications push
├── types/
│   └── index.ts
├── utils/
│   ├── trackPath.ts              ← tracé Le Mans + interpolation
│   ├── odds.ts
│   └── formatTime.ts
└── data/
    ├── mockCars.ts               ← 8 voitures Hypercar
    ├── mockMarkets.ts            ← 4 marchés de paris
    └── mockTeamMarkets.ts        ← 3 marchés par équipe
```

---

## Commandes

```bash
cd elms-track-bet
npm install
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview du build
```

---

## Pistes d'amélioration

- Brancher une vraie URL YouTube sur la page `/live`
- Ajouter des images réelles aux articles news
- Page profil plus étoffée (avatar, paramètres, graphiques Recharts)
- Utiliser Recharts pour des graphes d'évolution des cotes en temps réel
- Polish responsive mobile sur les pages tracking et betting
- Ajouter un calendrier de la saison ELMS
