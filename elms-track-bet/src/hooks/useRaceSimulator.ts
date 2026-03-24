// ============================================================
// HOOK — Écouter le WebSocket et mettre à jour les données
// ============================================================
// Ce hook fait 3 choses :
//   1. Charge l'état initial de la course via l'API REST
//   2. Connecte le WebSocket pour recevoir les mises à jour
//   3. Met à jour les stores quand un message arrive

import { useEffect } from 'react';
import { wsClient } from '../services/wsClient';
import { useRaceStore } from '../stores/raceStore';
import { useBettingStore } from '../stores/bettingStore';
import { useUIStore } from '../stores/uiStore';
import type { Car, RaceStatus } from '../types';

export function useRaceSimulator() {
  useEffect(() => {
    // 1. Charger l'état initial
    useRaceStore.getState().fetchInitialState();

    // 2. Connecter le WebSocket
    wsClient.connect();

    // Liste des fonctions de nettoyage
    const unsubs: (() => void)[] = [];

    // 3. Écouter les messages du serveur
    unsubs.push(
      wsClient.onMessage((msg) => {
        // --- Le serveur envoie une mise à jour de la course ---
        if (msg.type === 'race_update') {
          // Extraire les données du message
          const data = msg as unknown as {
            cars: Car[];
            flag: RaceStatus;
            session: string;
            elapsed: number;
            remaining: number;
            track_status: string;
            lap_count: number;
            total_laps: number;
          };

          // Mettre à jour le store de course
          useRaceStore.getState().applyServerUpdate(data);

          // Gérer le gel des paris pendant un safety car
          const parisGeles = useBettingStore.getState().betsLocked;

          if (data.flag === 'fcy' && !parisGeles) {
            // Safety Car ! → geler les paris
            useBettingStore.getState().setBetsLocked(true);
            useUIStore.getState().pushToast('FULL COURSE YELLOW — Paris gelés', 'warning');
          } else if (data.flag === 'green' && parisGeles) {
            // Drapeau vert ! → rouvrir les paris
            useBettingStore.getState().setBetsLocked(false);
            useUIStore.getState().pushToast('Drapeau vert — Paris rouverts', 'success');
          }
        }

        // --- Le feed live est coupé ---
        if (msg.type === 'feed_unavailable') {
          useRaceStore.getState().setFeedUnavailable();
          useUIStore.getState().pushToast('Feed live indisponible', 'error');
        }

        // --- Notification du serveur (rappel course, résultat pari) ---
        if (msg.type === 'notification') {
          const title = msg.title as string;
          const body = msg.body as string;
          useUIStore.getState().pushToast(`${title} — ${body}`, 'success');
        }
      })
    );

    // 4. Afficher un toast quand la connexion est perdue
    unsubs.push(
      wsClient.onStatus((status) => {
        if (status === 'disconnected') {
          useUIStore.getState().pushToast('Connexion perdue — Reconnexion...', 'error');
        }
      })
    );

    // Nettoyage quand le composant est démonté
    return () => {
      unsubs.forEach((u) => u());
      wsClient.disconnect();
    };
  }, []);
}
