import { Coins } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';

export default function BalancePill() {
  const user = useAuthStore((s) => s.user);

  if (!user) return null;

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-s2 border border-dim/40">
      <Coins size={14} className="text-gold" />
      <span className="font-hud text-sm text-gold">
        {user.piston_points.toLocaleString('fr-FR')} PC
      </span>
    </div>
  );
}
