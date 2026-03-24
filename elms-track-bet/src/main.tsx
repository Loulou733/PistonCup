// ============================================================
// POINT D'ENTRÉE — Démarre l'application React
// ============================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Trouver la div #root dans index.html et y afficher notre app
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
