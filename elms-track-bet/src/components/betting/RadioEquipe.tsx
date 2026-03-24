// ============================================================
// COMPOSANT — Radio Équipe
// Simule les messages radio d'une équipe de course.
// Affiche les communications internes de l'écurie.
// ============================================================

import { Radio } from 'lucide-react';

// Messages radio simulés
const MOCK_MESSAGES = [
  '"Box this lap"',
  '"Push for P1."',
  '"Push for P1."',
  '"Push for P1."',
  '"Push for P1."',
];

export default function RadioEquipe() {
  return (
    <div className="bg-surface border border-dim/30 rounded-xl overflow-hidden">
      {/* En-tête avec icône radio */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-dim/20">
        <Radio size={14} className="text-gold" />
        <span className="font-hud text-xs font-bold text-white uppercase tracking-wider">
          Radio Équipe
        </span>
      </div>

      {/* Liste des messages radio */}
      <div className="px-4 py-3">
        <p className="font-hud text-[11px] text-gold mb-2">#92 (PORSCHE)</p>
        <div className="flex flex-col gap-1">
          {MOCK_MESSAGES.map((msg, i) => (
            <p key={i} className="font-ui text-xs text-muted italic">
              {msg}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
