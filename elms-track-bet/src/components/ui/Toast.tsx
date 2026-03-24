// ============================================================
// COMPOSANT — ToastStack : pile de notifications temporaires
// ============================================================

import { X } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';

// Couleur de la bordure gauche selon le type de notification
const borderColor = {
  success: 'border-accent',
  error: 'border-danger',
  warning: 'border-gold',
};

export default function ToastStack() {
  // Récupération des toasts et de la fonction de suppression depuis le store
  const toasts = useUIStore((s) => s.toasts);
  const removeToast = useUIStore((s) => s.removeToast);

  // Rien à afficher si la liste est vide
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg bg-surface border-l-4 ${borderColor[toast.type]} shadow-lg animate-slide-up min-w-[280px]`}
        >
          {/* Message de la notification */}
          <span className="text-sm font-ui text-white flex-1">{toast.message}</span>

          {/* Bouton pour fermer la notification */}
          <button
            onClick={() => removeToast(toast.id)}
            className="text-muted hover:text-white transition-colors"
            aria-label="Fermer la notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
