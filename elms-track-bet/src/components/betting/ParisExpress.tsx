// ============================================================
// COMPOSANT — Paris Express en direct
// Affiche des marchés de paris rapides : Safety Car et
// Vainqueur LMP2, avec leurs cotes en temps réel.
// ============================================================

import { MOCK_MARKETS } from '../../data/mockMarkets';

export default function ParisExpress() {
  // Recherche des marchés Safety Car et Vainqueur dans les données
  const scMarket = MOCK_MARKETS.find((m) => m.id === 'sc');
  const winnerMarket = MOCK_MARKETS.find((m) => m.id === 'winner');

  return (
    <div className="flex flex-col gap-3">
      {/* Titre de la section */}
      <h3 className="font-hud text-xs font-bold text-gold uppercase tracking-wider">
        Paris Express en Direct
      </h3>

      {/* Carte du marché Safety Car */}
      {scMarket && (
        <div className="bg-surface border border-dim/30 rounded-xl p-3">
          <p className="font-ui text-sm font-bold text-white mb-1">Prochain Safety Car?</p>
          <p className="font-ui text-xs text-muted mb-2">
            {scMarket.options.map((o) => (
              <span key={o.id}>
                ({o.label} x{o.odds.toFixed(1)}){' '}
              </span>
            ))}
          </p>
        </div>
      )}

      {/* Carte Vainqueur LMP2 avec boutons de cotes */}
      {winnerMarket && (
        <div className="bg-surface border border-dim/30 rounded-xl p-3">
          <p className="font-ui text-sm font-bold text-white mb-1">Vainqueur LMP2</p>
          <p className="font-ui text-xs text-muted mb-2">(Cotes)</p>
          <div className="flex gap-2">
            {/* Affiche les 3 premières cotes sous forme de boutons */}
            {winnerMarket.options.slice(0, 3).map((o) => (
              <div
                key={o.id}
                className="flex-1 text-center py-1.5 rounded-lg bg-s2 border border-dim/20 font-hud text-xs text-white"
              >
                x{o.odds.toFixed(1)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Carte Vainqueur LMP2 avec toutes les cotes en texte */}
      {winnerMarket && (
        <div className="bg-surface border border-dim/30 rounded-xl p-3">
          <p className="font-ui text-sm font-bold text-white mb-1">Vainqueur LMP2</p>
          <p className="font-ui text-xs text-muted mb-2">
            {winnerMarket.options.map((o) => (
              <span key={o.id}>
                ({o.label.split(' ')[0]} x{o.odds.toFixed(1)}){' '}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}
