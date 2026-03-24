// ============================================================
// COMPOSANT — LiveDot : point rouge clignotant indiquant "en direct"
// ============================================================

export default function LiveDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      {/* Cercle animé qui pulse (effet "ping") */}
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75" />
      {/* Cercle fixe rouge au centre */}
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-danger" />
    </span>
  );
}
