// ============================================================
// COMPOSANT — PistonCupLogo : logo SVG de la Piston Cup
// Piston doré avec arc et étoile filante
// ============================================================

interface LogoProps {
  size?: number;
  className?: string;
}

export default function PistonCupLogo({ size = 32, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Piston Cup"
    >
      {/* Segments de tête du piston (anneaux) */}
      <rect x="30" y="12" width="28" height="6" rx="1.5" fill="#c9a84c" />
      <rect x="30" y="20" width="28" height="4" rx="1" fill="#c9a84c" />
      <rect x="30" y="26" width="28" height="4" rx="1" fill="#c9a84c" />

      {/* Corps du piston */}
      <rect x="34" y="30" width="20" height="24" rx="2" fill="#c9a84c" />

      {/* Bielle (tige de connexion) */}
      <rect x="40" y="54" width="8" height="20" rx="2" fill="#c9a84c" />

      {/* Axe de pied de bielle (trou central) */}
      <circle cx="44" cy="80" r="7" fill="#c9a84c" />
      <circle cx="44" cy="80" r="3.5" fill="#0f1b2d" />

      {/* Arc décoratif */}
      <path
        d="M 18 78 Q 20 42, 58 18"
        stroke="#c9a84c"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Trait de l'étoile filante */}
      <line x1="58" y1="18" x2="78" y2="4" stroke="#c9a84c" strokeWidth="3" strokeLinecap="round" />

      {/* Étoile */}
      <polygon
        points="82,2 84,8 90,8 85,12 87,18 82,14 77,18 79,12 74,8 80,8"
        fill="#c9a84c"
      />
    </svg>
  );
}
