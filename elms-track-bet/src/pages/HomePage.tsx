// ============================================================
// PAGE — Accueil
// ============================================================
// 3 sections : Hero (course en cours), Paris Tendances, Dernières Actus

import { Link } from 'react-router-dom';
import { Clock, ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { MOCK_MARKETS } from '../data/mockMarkets';
import { useCountdown } from '../hooks/useCountdown';
import LiveDot from '../components/ui/LiveDot';

// --- Hero Banner (la course en cours) ---
function HeroBanner() {
  const countdown = useCountdown();

  return (
    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-s3 via-surface to-bg border border-dim/30">
      {/* Fond décoratif SVG */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-transparent z-10" />
        <svg className="w-full h-full" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice">
          <path d="M0 200 Q200 80 400 150 Q600 220 800 100" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.3" />
          <path d="M0 220 Q200 100 400 170 Q600 240 800 120" stroke="#c9a84c" strokeWidth="1" fill="none" opacity="0.15" />
          <path d="M0 180 Q200 60 400 130 Q600 200 800 80" stroke="#3a4d5c" strokeWidth="1" fill="none" opacity="0.3" />
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="300" stroke="#1a2636" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      {/* Contenu */}
      <div className="relative z-10 p-6 md:p-10 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <LiveDot />
          <span className="text-xs font-hud text-danger font-bold uppercase tracking-wider">LIVE</span>
        </div>

        <h1 className="font-hud text-2xl md:text-4xl font-bold text-white leading-tight">
          4H DE SPA-<br />FRANCORCHAMPS
        </h1>

        <div className="flex items-center gap-2 text-muted">
          <Clock size={16} />
          <span className="font-ui text-sm">Countdown :</span>
          <span className="font-hud text-base text-white">{countdown}</span>
        </div>

        <Link
          to="/live"
          className="mt-2 inline-flex items-center gap-2 w-fit px-6 py-2.5 rounded-lg bg-gold/15 border border-gold/50 text-gold font-ui font-bold text-sm uppercase tracking-wider hover:bg-gold/25 transition-colors"
        >
          REJOINDRE LE LIVE CENTER
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}

// --- Carte de tendance paris ---
interface TrendCardProps {
  category: string;
  carNumber: string;
  team: string;
  odds: number;
  trend: 'up' | 'down' | 'stable';
  teamColor: string;
  highlight?: boolean;
}

function TrendCard({ category, carNumber, team, odds, trend, teamColor, highlight }: TrendCardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-muted';

  return (
    <div className={`relative flex-1 min-w-[200px] rounded-xl border p-4 transition-colors ${
      highlight ? 'bg-gold/5 border-gold/30' : 'bg-surface border-dim/30 hover:border-dim/50'
    }`}>
      {highlight && <div className="absolute top-3 right-3"><LiveDot /></div>}
      <p className="text-[10px] font-ui text-muted uppercase tracking-wider mb-2">{category} :</p>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-1 h-8 rounded-full" style={{ backgroundColor: teamColor }} />
        <p className="font-hud text-base font-bold text-white">#{carNumber} {team}</p>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] text-muted font-ui">cote</span>
          <p className="font-hud text-lg font-bold text-white">x{odds.toFixed(1)}</p>
        </div>
        <div className="flex items-center gap-1">
          <TrendIcon size={14} className={trendColor} />
          <span className={`font-hud text-lg font-bold ${trendColor}`}>x{odds.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

// --- Section Paris Tendances ---
function BettingTrends() {
  const winnerMarket = MOCK_MARKETS.find((m) => m.id === 'winner');
  if (!winnerMarket) return null;

  const cards: TrendCardProps[] = [
    { category: 'VAINQUEUR LMGT3', carNumber: '92', team: 'PORSCHE', odds: winnerMarket.options[2]?.odds ?? 4.2, trend: winnerMarket.options[2]?.trend ?? 'stable', teamColor: '#f0f0f0' },
    { category: 'VAINQUEUR HYPERCAR', carNumber: '72', team: 'FERRARI', odds: winnerMarket.options[0]?.odds ?? 1.85, trend: winnerMarket.options[0]?.trend ?? 'up', teamColor: '#e8303a', highlight: true },
    { category: 'PODIUM', carNumber: '43', team: 'ASTON MARTIN', odds: winnerMarket.options[1]?.odds ?? 2.4, trend: winnerMarket.options[1]?.trend ?? 'down', teamColor: '#006847' },
  ];

  return (
    <section>
      <h2 className="font-hud text-base font-bold text-gold uppercase tracking-wider mb-4">Paris Tendances</h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {cards.map((card, i) => <TrendCard key={i} {...card} />)}
      </div>
    </section>
  );
}

// --- Section Dernières Actus ---
const ARTICLES = [
  { title: 'ALPINE CONFIRME SON ÉQUIPAGE LMP2', time: 'Il y a 2h', gradient: 'from-blue-900/80 to-transparent' },
  { title: 'RÉSUMÉ DU PROLOGUE À SPA', time: 'Il y a 4h', gradient: 'from-red-900/80 to-transparent' },
  { title: 'STRATÉGIE PNEUMATIQUES : LES CLÉS POUR SPA', time: 'Il y a 6h', gradient: 'from-amber-900/80 to-transparent' },
];

function LatestNews() {
  return (
    <section>
      <h2 className="font-hud text-base font-bold text-gold uppercase tracking-wider mb-4">Dernières Actus</h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {ARTICLES.map((article, i) => (
          <div key={i} className="flex-1 min-w-[220px] rounded-xl overflow-hidden border border-dim/30 bg-surface hover:border-gold/30 transition-colors">
            <div className="relative h-32 bg-s3 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-t ${article.gradient}`} />
              <svg className="w-full h-full opacity-30" viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice">
                <path d="M0 90 Q75 30 150 70 Q225 110 300 50" stroke="#c9a84c" strokeWidth="2" fill="none" />
              </svg>
              <div className="absolute bottom-2 left-3">
                <span className="text-[10px] font-ui text-white/60">{article.time}</span>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-ui text-sm font-bold text-white leading-snug mb-3 line-clamp-2">{article.title}</h4>
              <Link to="/news" className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg border border-gold/40 text-gold text-xs font-ui font-bold uppercase tracking-wider hover:bg-gold/10 transition-colors">
                Lire l'article
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- Page ---
export default function HomePage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex flex-col gap-8">
        <HeroBanner />
        <BettingTrends />
        <LatestNews />
      </div>
    </div>
  );
}
