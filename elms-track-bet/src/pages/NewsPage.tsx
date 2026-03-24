// ============================================================
// PAGE — News Hub (actualités)
// ============================================================
// Hero, grille d'articles, sidebar (équipes, vidéos, radio).
// Essaie de charger depuis le backend, sinon affiche les données locales.

import { useEffect, useState } from 'react';
import { Share2, Play } from 'lucide-react';
import RadioEquipe from '../components/betting/RadioEquipe';
import { api } from '../services/api';

// --- Type d'un article ---
interface Article {
  title: string;
  time: string;
  gradient: string;
  icon?: string;
}

// Articles par défaut (si le backend n'est pas disponible)
const ARTICLES_PAR_DEFAUT: Article[] = [
  { title: "ALPINE RÉVÈLE SON ÉQUIPAGE POUR SPA", time: 'il y a 1h', gradient: 'from-amber-900/70' },
  { title: "STRATÉGIE PNEUS : LES CLÉS DE LA VICTOIRE À SPA", time: 'il y a 3h', gradient: 'from-blue-900/70' },
  { title: "ENTRETIEN EXCLUSIF AVEC LE PILOTE DE #92 PORSCHE", time: 'il y a 5h', gradient: 'from-slate-800/70' },
  { title: "PREMA RACING PRÊT POUR LE DÉFI LMP2", time: 'il y a 8h', gradient: 'from-red-900/70' },
  { title: "DÉCOUVRIR LE NOUVEAU TRACÉ DE SPA-FRANCORCHAMPS", time: 'il y a 1j', gradient: 'from-emerald-900/70', icon: 'track' },
  { title: "RETOUR SUR LE PREMIER PODIUM DE LA SAISON", time: 'il y a 2j', gradient: 'from-yellow-900/70' },
];

const EQUIPES = [
  { name: 'Team WRT', color: '#1c69d4' },
  { name: 'Prema Racing', color: '#e8303a' },
  { name: 'Manthey Porsche', color: '#f0f0f0' },
];

// --- Carte article ---
function ArticleCard({ title, time, gradient, icon }: Article) {
  return (
    <div className="bg-surface border border-dim/30 rounded-xl overflow-hidden group hover:border-gold/30 transition-colors">
      {/* Zone image */}
      <div className="relative h-40 bg-s3 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-t ${gradient} to-transparent z-10`} />
        <svg className="w-full h-full" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice">
          {icon === 'track' ? (
            <>
              <path d="M80 120 Q120 40 200 80 Q280 120 320 50" stroke="#c9a84c" strokeWidth="3" fill="none" opacity="0.5" />
              <circle cx="120" cy="95" r="4" fill="#c9a84c" opacity="0.6" />
              <circle cx="260" cy="75" r="4" fill="#c9a84c" opacity="0.6" />
            </>
          ) : (
            <>
              <rect x="60" y="30" width="280" height="100" rx="8" fill="#1a2636" opacity="0.5" />
              <path d="M100 110 Q150 70 200 90 Q250 110 300 80" stroke="#3a4d5c" strokeWidth="1.5" fill="none" />
            </>
          )}
        </svg>
      </div>
      {/* Contenu */}
      <div className="p-4">
        <p className="text-[10px] text-muted font-ui mb-1.5">{time}</p>
        <h4 className="font-ui text-sm font-bold text-white leading-snug mb-3 line-clamp-2 uppercase">{title}</h4>
        <div className="flex items-center gap-2">
          <button className="px-4 py-1.5 rounded-lg border border-gold/40 text-gold text-xs font-ui font-bold hover:bg-gold/10 transition-colors">
            Lire l'article
          </button>
          <button className="p-1.5 rounded-lg border border-dim/30 text-muted hover:text-white transition-colors" aria-label="Partager">
            <Share2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Sidebar : Équipes à la une ---
function EquipesALaUne() {
  return (
    <div className="bg-surface border border-dim/30 rounded-xl p-4">
      <h3 className="font-hud text-xs font-bold text-gold uppercase tracking-wider mb-3">Équipes à la Une</h3>
      <div className="flex flex-col gap-3">
        {EQUIPES.map((team) => (
          <div key={team.name} className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: team.color + '20', border: `1px solid ${team.color}40` }}>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: team.color }} />
            </div>
            <span className="font-ui text-sm font-semibold text-white">{team.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Sidebar : Meilleurs moments ---
function MeilleursMoments() {
  return (
    <div className="bg-surface border border-dim/30 rounded-xl p-4">
      <h3 className="font-hud text-xs font-bold text-gold uppercase tracking-wider mb-3">Retour sur les Meilleurs Moments</h3>
      <div className="grid grid-cols-2 gap-2">
        {[1, 2].map((i) => (
          <div key={i} className="relative h-16 bg-s3 rounded-lg overflow-hidden flex items-center justify-center group cursor-pointer hover:ring-1 hover:ring-gold/30 transition-all">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 64">
              <rect width="120" height="64" fill="#1a2636" />
              <path d="M20 50 Q40 20 60 35 Q80 50 100 25" stroke="#3a4d5c" strokeWidth="1" fill="none" />
            </svg>
            <div className="relative z-10 w-8 h-8 rounded-full bg-bg/70 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <Play size={14} className="text-white ml-0.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Hero Banner ---
function NewsHero() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-dim/30">
      <div className="absolute inset-0 bg-gradient-to-br from-s3 via-surface to-bg" />
      <div className="absolute inset-0 opacity-15">
        <svg className="w-full h-full" viewBox="0 0 900 200" preserveAspectRatio="xMidYMid slice">
          <path d="M0 120 Q200 40 450 100 Q700 160 900 60" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.4" />
        </svg>
      </div>
      <div className="relative z-10 p-8 md:p-12 flex flex-col items-center text-center gap-3">
        <h1 className="font-hud text-2xl md:text-4xl font-bold text-white">Piston Cup News Hub</h1>
        <p className="font-ui text-sm text-muted uppercase tracking-wider">Votre source pour l'endurance</p>
        <button className="mt-2 px-6 py-2.5 rounded-lg bg-gold/15 border border-gold/50 text-gold font-ui font-bold text-sm uppercase tracking-wider hover:bg-gold/25 transition-colors">
          TOUTES LES ACTUALITÉS
        </button>
      </div>
    </div>
  );
}

// --- Page ---
export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>(ARTICLES_PAR_DEFAUT);

  const gradients = ['from-amber-900/70', 'from-blue-900/70', 'from-slate-800/70', 'from-red-900/70', 'from-emerald-900/70', 'from-yellow-900/70'];

  // Essayer de charger les articles depuis le backend
  useEffect(() => {
    async function fetchNews() {
      try {
        const data = await api.get<Array<{ title: string; published_at: string }>>('/api/news');
        if (data.length > 0) {
          setArticles(data.map((item, i) => ({
            title: item.title.toUpperCase(),
            time: new Date(item.published_at).toLocaleDateString('fr-FR'),
            gradient: gradients[i % gradients.length],
          })));
        }
      } catch {
        // Pas grave, on garde les articles par défaut
      }
    }
    fetchNews();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col gap-6">
        <NewsHero />

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Grille d'articles */}
          <div className="flex-1 min-w-0">
            <h2 className="font-hud text-sm font-bold text-gold uppercase tracking-wider mb-4">Dernières Actualités</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {articles.map((article, i) => <ArticleCard key={i} {...article} />)}
            </div>
          </div>

          {/* Sidebar droite */}
          <div className="w-full lg:w-[250px] shrink-0 flex flex-col gap-4">
            <EquipesALaUne />
            <MeilleursMoments />
            <RadioEquipe />
          </div>
        </div>
      </div>
    </div>
  );
}
