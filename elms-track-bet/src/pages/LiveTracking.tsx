// ============================================================
// PAGE — Live Tracking (circuit + classement + télémétrie)
// ============================================================

import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { useRaceStore } from '../stores/raceStore';
import { useCountdown } from '../hooks/useCountdown';
import TrackMap from '../components/tracking/TrackMap';
import TelemetryPanel from '../components/tracking/TelemetryPanel';
import FCYBanner from '../components/tracking/FCYBanner';
import StandingsTable from '../components/standings/StandingsTable';
import ParisExpress from '../components/betting/ParisExpress';
import RadioEquipe from '../components/betting/RadioEquipe';
import LiveDot from '../components/ui/LiveDot';

// --- Bannière Hero (infos de la course) ---
function TrackingHero() {
  const countdown = useCountdown();
  const lapCount = useRaceStore((s) => s.lapCount);
  const totalLaps = useRaceStore((s) => s.totalLaps);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-dim/30">
      <div className="absolute inset-0 bg-gradient-to-br from-s3 via-surface to-bg" />
      <div className="absolute inset-0 opacity-15">
        <svg className="w-full h-full" viewBox="0 0 900 180" preserveAspectRatio="xMidYMid slice">
          <path d="M0 100 Q200 30 450 90 Q700 150 900 50" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.4" />
        </svg>
      </div>

      <div className="relative z-10 p-5 md:p-8 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <LiveDot />
          <span className="font-hud text-xs text-danger font-bold uppercase tracking-wider">LIVE</span>
        </div>
        <h1 className="font-hud text-xl md:text-3xl font-bold text-white leading-tight">
          LIVE CENTER : 4H DE<br className="hidden sm:block" /> SPA-FRANCORCHAMPS
        </h1>
        <div className="flex items-center gap-4 text-muted font-ui text-sm">
          <div className="flex items-center gap-1.5">
            <Clock size={14} />
            <span>TEMPS ÉCOULÉ :</span>
          </div>
          <span className="font-hud text-white font-bold">{countdown}</span>
          <span className="text-dim">|</span>
          <span className="font-hud text-white font-bold">Tours {lapCount}/{totalLaps}</span>
        </div>
        <Link
          to="/tracking"
          className="mt-2 inline-flex items-center gap-2 w-fit px-5 py-2 rounded-lg bg-gold/15 border border-gold/50 text-gold font-ui font-bold text-xs uppercase tracking-wider hover:bg-gold/25 transition-colors"
        >
          ACCÉDER AU CLASSEMENT COMPLET ET TÉLÉMÉTRIE
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

// --- Page ---
export default function LiveTracking() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-4 flex flex-col gap-4">

        {/* Ligne 1 : Hero + Paris Express */}
        <div className="flex gap-4 flex-col lg:flex-row">
          <div className="flex-1 min-w-0"><TrackingHero /></div>
          <div className="w-full lg:w-[240px] shrink-0 hidden lg:block"><ParisExpress /></div>
        </div>

        <FCYBanner />

        {/* Ligne 2 : Circuit + Classement + Sidebar */}
        <div className="flex gap-4 flex-col xl:flex-row">
          {/* Colonne 1 : carte du circuit + télémétrie */}
          <div className="flex flex-col gap-4 xl:w-[420px] shrink-0">
            <div>
              <h3 className="font-hud text-xs font-bold text-gold uppercase tracking-wider mb-2">
                Télémétrie en Direct : Voitures sur Piste
              </h3>
              <TrackMap />
            </div>
            <TelemetryPanel />
          </div>

          {/* Colonne 2 : tableau du classement */}
          <div className="flex-1 min-w-0"><StandingsTable /></div>

          {/* Colonne 3 : paris + radio */}
          <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-4">
            <div className="lg:hidden"><ParisExpress /></div>
            <RadioEquipe />
          </div>
        </div>
      </div>
    </div>
  );
}
