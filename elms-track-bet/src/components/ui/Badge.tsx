// ============================================================
// COMPOSANT — Badge : pastille colorée pour afficher un statut
// ============================================================

// Propriétés du badge
interface BadgeProps {
  label: string;
  variant: 'success' | 'warning' | 'danger' | 'accent' | 'muted';
}

// Classes Tailwind pour chaque variante de couleur
const variantClasses: Record<BadgeProps['variant'], string> = {
  success: 'bg-success/15 text-success border-success/30',
  warning: 'bg-gold/15 text-gold border-gold/30',
  danger: 'bg-danger/15 text-danger border-danger/30',
  accent: 'bg-accent/15 text-accent border-accent/30',
  muted: 'bg-muted/15 text-muted border-muted/30',
};

// Affiche un petit badge avec un libellé et une couleur
export default function Badge({ label, variant }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-ui font-semibold uppercase tracking-wider rounded border ${variantClasses[variant]}`}
    >
      {label}
    </span>
  );
}
