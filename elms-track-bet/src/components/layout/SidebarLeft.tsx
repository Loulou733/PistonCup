// ============================================================
// COMPOSANT — Barre latérale gauche
// Affiche le classement des voitures en course.
// Visible uniquement sur les grands écrans (lg et plus).
// ============================================================

import StandingsList from '../standings/StandingsList';

export default function SidebarLeft() {
  return (
    <aside className="hidden lg:flex flex-col w-[240px] bg-surface border-r border-dim/40 overflow-y-auto py-3 shrink-0">
      {/* Liste du classement en direct */}
      <StandingsList />
    </aside>
  );
}
