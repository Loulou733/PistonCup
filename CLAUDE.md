# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ELMS Track Bet is a motorsport live-tracking and betting web application (school project). It simulates an endurance racing experience with real-time car positions, standings, betting markets, and news — all driven by mock data and a simulated WebSocket client.

The app is in French (UI labels, error messages, currency in euros).

## Commands

All commands run from `elms-track-bet/`:

- **Dev server:** `npm run dev` (Vite HMR)
- **Build:** `npm run build` (runs `tsc -b` then `vite build`)
- **Lint:** `npm run lint` (ESLint flat config)
- **Preview prod build:** `npm run preview`

There is no test framework configured.

## Architecture

### Tech Stack

React 19 + TypeScript + Vite + Tailwind CSS 3 + Zustand (state) + react-router-dom v7

### Key Layers

- **Pages** (`src/pages/`) — route-level components: Home, LiveStream, LiveTracking, Betting, News, Profile
- **State** (`src/stores/`) — Zustand stores:
  - `raceStore` — car positions, race status, timing, selected car
  - `bettingStore` — balance, markets, bet placement with optimistic UI + rollback
  - `uiStore` — UI-level state (toasts, sidebar)
- **Services** (`src/services/`) — `wsClient` is a singleton simulated WebSocket with reconnection/backoff that emits race events (car_position, odds_update, safety_car, pit_stop, betting_locked/unlocked). In production this would connect to a real WS endpoint.
- **Hooks** (`src/hooks/`) — `useRaceSimulator` listens to wsClient events and updates stores; `useBetting` and `useCountdown` provide component-level logic
- **Data** (`src/data/`) — mock cars and betting markets used as initial store state
- **Types** (`src/types/index.ts`) — shared domain types (Car, Market, PlacedBet, etc.)

### Routing

BrowserRouter in `App.tsx` with routes: `/`, `/live`, `/tracking`, `/betting`, `/news`, `/profile`. `AppShell` wraps all routes with TopBar, BottomNav, and ToastStack.

### Betting Flow

Optimistic UI pattern: debit balance immediately on bet placement, send via wsClient, rollback on server failure. Stake validation clamps to [1, 10000] and rounds to 2 decimals. Markets freeze during safety car (FCY) events.
