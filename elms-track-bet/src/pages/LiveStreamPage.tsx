// ============================================================
// PAGE — Live Stream (iframe YouTube)
// ============================================================
// Récupère l'ID YouTube depuis le backend, affiche le stream.

import { useEffect, useState } from 'react';
import SidebarRight from '../components/layout/SidebarRight';
import FCYBanner from '../components/tracking/FCYBanner';
import TimingStrip from '../components/tracking/TimingStrip';
import LiveDot from '../components/ui/LiveDot';
import { api } from '../services/api';

export default function LiveStreamPage() {
  const [streamUrl, setStreamUrl] = useState<string | null>(null);

  // Récupérer l'URL du stream
  useEffect(() => {
    async function fetchStream() {
      try {
        const data = await api.get<{ youtube_id: string }>('/api/stream');
        setStreamUrl(`https://www.youtube.com/embed/${data.youtube_id}?autoplay=1`);
      } catch {
        // Fallback si le backend n'est pas dispo
        setStreamUrl('https://www.youtube.com/embed/live_stream?channel=UCsGXFb0tZCes7MxDj5FS7cw&autoplay=1');
      }
    }
    fetchStream();
  }, []);

  return (
    <div className="flex flex-1 overflow-hidden">
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* En-tête */}
        <div className="px-4 pt-4 pb-2 flex items-center gap-3">
          <LiveDot />
          <h2 className="font-hud text-base font-bold text-white uppercase tracking-wider">Live Stream</h2>
          <span className="text-xs text-muted font-ui">4H de Spa-Francorchamps</span>
        </div>

        <div className="px-4 pb-3"><FCYBanner /></div>

        {/* Iframe YouTube */}
        <div className="px-4 flex-1 min-h-0">
          <div className="w-full h-full min-h-[300px] rounded-xl overflow-hidden border border-dim/30 bg-black">
            {streamUrl ? (
              <iframe
                className="w-full h-full"
                src={streamUrl}
                title="Piston Cup Live Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 0, minHeight: 300 }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-hud text-muted animate-pulse">Chargement du stream...</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-auto"><TimingStrip /></div>
      </main>

      {/* Sidebar paris (desktop) */}
      <div className="hidden md:flex"><SidebarRight /></div>
      <div className="md:hidden"><SidebarRight /></div>
    </div>
  );
}
