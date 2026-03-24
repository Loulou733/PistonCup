// ============================================================
// APP — Le routeur principal de l'application
// ============================================================
// Gère la navigation entre les pages et l'authentification.

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import TopBar, { BottomNav } from './components/layout/TopBar';
import ToastStack from './components/ui/Toast';
import HomePage from './pages/HomePage';
import LiveStreamPage from './pages/LiveStreamPage';
import LiveTracking from './pages/LiveTracking';
import BettingPage from './pages/BettingPage';
import NewsPage from './pages/NewsPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import { useRaceSimulator } from './hooks/useRaceSimulator';
import { useAuthStore } from './stores/authStore';
import { secureStorage } from './services/secureStorage';

// --- Route protégée : redirige vers /login si pas connecté ---
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

// --- Layout principal avec la barre de nav + les toasts ---
function AppShell() {
  // Lance le WebSocket et écoute les données de course
  useRaceSimulator();

  return (
    <div className="h-screen flex flex-col bg-bg overflow-hidden">
      <TopBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/live" element={<LiveStreamPage />} />
        <Route path="/tracking" element={<LiveTracking />} />
        <Route path="/betting" element={<ProtectedRoute><BettingPage /></ProtectedRoute>} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      </Routes>
      <BottomNav />
      <ToastStack />
    </div>
  );
}

// --- App : vérifie le token au démarrage ---
export default function App() {
  const [ready, setReady] = useState(false);
  const fetchMe = useAuthStore((s) => s.fetchMe);

  useEffect(() => {
    async function boot() {
      // Si on a un token stocké, charger le profil utilisateur
      if (secureStorage.isAuthenticated()) {
        await fetchMe();
      }
      setReady(true);
    }
    boot();
  }, [fetchMe]);

  // Écran de chargement
  if (!ready) {
    return (
      <div className="h-screen bg-bg flex items-center justify-center">
        <div className="font-hud text-gold text-xl animate-pulse">PISTON CUP</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </BrowserRouter>
  );
}
