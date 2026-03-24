# Concepts Techniques — À Apprendre

Ce fichier explique tous les concepts techniques utilisés dans le code.
Lis-le avant de lire le code, tu comprendras tout.

---

## 1. TypeScript — Les types

TypeScript c'est du JavaScript avec des types. Ça permet d'éviter les bugs.

```typescript
// On définit la forme d'un objet avec "interface"
interface Voiture {
  id: string;       // texte
  numero: string;
  position: number; // nombre
  enCourse: boolean; // vrai/faux
}

// Quand on crée un objet, TypeScript vérifie qu'il a les bons champs
const maVoiture: Voiture = {
  id: 'c1',
  numero: '50',
  position: 1,
  enCourse: true,
};

// "type" c'est comme interface mais pour des valeurs limitées
type Statut = 'racing' | 'pit' | 'out'; // ne peut être QUE l'une de ces 3 valeurs
```

---

## 2. React — Les composants

Un composant = une fonction qui retourne du HTML (JSX).

```tsx
// Composant simple
function Bonjour() {
  return <h1>Salut !</h1>;
}

// Composant avec des paramètres (appelés "props")
function Carte({ titre, couleur }: { titre: string; couleur: string }) {
  return <div style={{ color: couleur }}>{titre}</div>;
}

// Utilisation
<Carte titre="Ferrari" couleur="red" />
```

---

## 3. useState — Stocker une valeur qui peut changer

```tsx
import { useState } from 'react';

function Compteur() {
  // useState retourne [valeur actuelle, fonction pour la changer]
  const [compte, setCompte] = useState(0);

  return (
    <button onClick={() => setCompte(compte + 1)}>
      Cliqué {compte} fois
    </button>
  );
}
```

---

## 4. useEffect — Faire quelque chose au chargement

```tsx
import { useEffect } from 'react';

function MaPage() {
  useEffect(() => {
    // Ce code s'exécute quand le composant apparaît à l'écran
    console.log('Page chargée !');

    // Ce qu'on retourne s'exécute quand le composant disparaît
    return () => console.log('Page quittée');
  }, []); // [] = s'exécute une seule fois au montage

  return <div>Ma page</div>;
}
```

---

## 5. Zustand — Le "store" (état global partagé)

Zustand c'est une bibliothèque pour partager des données entre composants.
C'est comme une variable globale, mais React se met à jour automatiquement quand elle change.

```typescript
import { create } from 'zustand';

// On crée un store avec create()
const useMonStore = create((set) => ({
  // Les données
  score: 0,

  // Les fonctions pour modifier les données
  // set() dit à React "les données ont changé, mets à jour l'écran"
  augmenter: () => set((state) => ({ score: state.score + 1 })),
}));

// Dans un composant, on lit le store comme ça :
function Affichage() {
  const score = useMonStore((s) => s.score);         // lire une valeur
  const augmenter = useMonStore((s) => s.augmenter); // lire une fonction

  return <button onClick={augmenter}>Score: {score}</button>;
}
```

---

## 6. React Router — La navigation entre pages

```tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      {/* Liens de navigation */}
      <Link to="/">Accueil</Link>
      <Link to="/paris">Paris</Link>

      {/* Définition des pages */}
      <Routes>
        <Route path="/" element={<PageAccueil />} />
        <Route path="/paris" element={<PageParis />} />
      </Routes>
    </BrowserRouter>
  );
}
```

---

## 7. fetch() — Appeler une API (le backend)

```typescript
// GET = récupérer des données
const reponse = await fetch('http://localhost:8000/api/news');
const data = await reponse.json(); // convertir en objet JavaScript

// POST = envoyer des données
const reponse2 = await fetch('http://localhost:8000/api/bets', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ amount: 100, bet_type: 'winner' }),
});
```

---

## 8. WebSocket — Communication temps réel

HTTP c'est "je demande, le serveur répond".
WebSocket c'est "on ouvre un tuyau, et le serveur peut m'envoyer des données quand il veut".

```typescript
// Ouvrir la connexion
const ws = new WebSocket('ws://localhost:8000/ws/live');

// Quand on reçoit un message du serveur
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Reçu:', data);
};

// Quand la connexion s'ouvre
ws.onopen = () => console.log('Connecté !');

// Quand la connexion se ferme
ws.onclose = () => console.log('Déconnecté');
```

---

## 9. JWT — Le token d'authentification

JWT = un "badge" que le serveur te donne quand tu te connectes.
Tu le montres à chaque requête pour prouver que c'est bien toi.

```
1. Login : POST /api/auth/token avec username + password
2. Le serveur répond : { access_token: "eyJhbGci..." }
3. On stocke ce token
4. À chaque requête on l'envoie dans le header :
   Authorization: Bearer eyJhbGci...
```

---

## 10. async / await — Le code asynchrone

Quand on appelle une API, ça prend du temps. `await` dit "attends la réponse".

```typescript
// Sans await (callback hell)
fetch('/api/data').then((res) => res.json()).then((data) => console.log(data));

// Avec await (plus lisible)
async function chargerDonnees() {
  const reponse = await fetch('/api/data');
  const data = await reponse.json();
  console.log(data);
}
```

---

## 11. Tailwind CSS — Le style

Au lieu d'écrire du CSS dans un fichier séparé, on met les classes directement dans le HTML.

```html
<!-- CSS classique -->
<div class="ma-carte">Salut</div>
<!-- + fichier CSS : .ma-carte { background: black; padding: 16px; border-radius: 8px; } -->

<!-- Tailwind (tout est dans la classe) -->
<div class="bg-black p-4 rounded-lg">Salut</div>
```

Classes Tailwind les plus utilisées dans notre projet :
- `bg-surface` → fond de carte (couleur custom)
- `text-gold` → texte doré
- `font-hud` → police Orbitron (chiffres)
- `font-ui` → police Rajdhani (texte)
- `p-4` → padding 16px
- `gap-3` → espace entre éléments 12px
- `rounded-xl` → bords arrondis
- `border border-dim/30` → bordure grise semi-transparente
- `flex` → disposition en ligne
- `flex-col` → disposition en colonne
- `hidden lg:flex` → caché sur mobile, visible sur grand écran

---

## 12. Optimistic UI — Mettre à jour avant la confirmation

Quand l'utilisateur place un pari :
1. On déduit le solde immédiatement (l'utilisateur voit le changement tout de suite)
2. On envoie la requête au serveur en arrière-plan
3. Si le serveur dit OK → rien à faire, c'est déjà affiché
4. Si le serveur dit ERREUR → on remet le solde comme avant (rollback)

---

## 13. Exponential Backoff — La reconnexion intelligente

Si le WebSocket se déconnecte, on ne réessaie pas tout de suite en boucle :
- 1er essai : attendre 1 seconde
- 2ème essai : attendre 2 secondes
- 3ème essai : attendre 4 secondes
- 4ème essai : attendre 8 secondes
- ... jusqu'à max 60 secondes

Ça évite de surcharger le serveur.

---

## 14. SVG — Les dessins vectoriels

SVG c'est du dessin dans le HTML. On l'utilise pour le circuit et le logo.

```html
<svg viewBox="0 0 600 400">
  <!-- Un cercle -->
  <circle cx="100" cy="100" r="5" fill="red" />

  <!-- Une ligne courbe -->
  <path d="M 0 0 L 100 100" stroke="white" fill="none" />
</svg>
```

---

## 15. La structure du projet

```
src/
├── types/          → Les interfaces TypeScript (la forme des données)
├── data/           → Les données en dur (voitures, marchés de paris)
├── utils/          → Les petites fonctions utilitaires
├── services/       → La communication avec le serveur (API, WebSocket)
├── stores/         → L'état global (Zustand) — les données partagées
├── hooks/          → La logique réutilisable (useRaceSimulator, useBetting)
├── components/     → Les morceaux d'interface (boutons, cartes, etc.)
├── pages/          → Les pages complètes (Home, Paris, News, etc.)
├── App.tsx         → Le routeur — quelle page afficher selon l'URL
└── main.tsx        → Le point d'entrée — démarre React
```

L'ordre de lecture recommandé :
1. `types/index.ts` — comprendre les données
2. `services/api.ts` — comprendre comment on parle au serveur
3. `stores/authStore.ts` — comprendre la connexion
4. `services/wsClient.ts` — comprendre le temps réel
5. `stores/raceStore.ts` — comprendre les données de course
6. `App.tsx` — comprendre la navigation
7. Les pages et composants
