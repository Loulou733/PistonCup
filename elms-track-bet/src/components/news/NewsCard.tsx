// ============================================================
// COMPOSANT — Carte d'actualité
// Affiche une actualité avec son tag coloré, son titre,
// un résumé et l'heure de publication.
// ============================================================

// Propriétés attendues par le composant
interface NewsCardProps {
  title: string;
  summary: string;
  time: string;
  tag: string;
  tagColor: 'accent' | 'danger' | 'warning' | 'success';
}

// Correspondance entre la variante de tag et les classes Tailwind
const tagColors = {
  accent: 'bg-accent/15 text-accent',
  danger: 'bg-danger/15 text-danger',
  warning: 'bg-gold/15 text-gold',
  success: 'bg-success/15 text-success',
};

export default function NewsCard({ title, summary, time, tag, tagColor }: NewsCardProps) {
  return (
    <div className="bg-surface rounded-lg border border-dim/40 p-4 hover:border-accent/30 transition-colors">
      {/* Tag et heure de publication */}
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-[10px] font-ui font-semibold uppercase px-2 py-0.5 rounded ${tagColors[tagColor]}`}>
          {tag}
        </span>
        <span className="text-[10px] text-dim font-ui">{time}</span>
      </div>

      {/* Titre de l'actualité */}
      <h4 className="font-ui text-sm font-semibold text-white mb-1">{title}</h4>

      {/* Résumé de l'actualité */}
      <p className="text-xs text-muted font-ui leading-relaxed">{summary}</p>
    </div>
  );
}
