// ============================================================
// COMPOSANT — Ticket de pari
// Permet à l'utilisateur de voir sa sélection, saisir une mise,
// consulter le gain potentiel et valider son pari.
// ============================================================

import { X, Ticket, Info } from 'lucide-react';
import { useBetting } from '../../hooks/useBetting';
import { formatOdds } from '../../utils/odds';
import { calcPotentialGain } from '../../utils/odds';
import { MOCK_TEAM_MARKETS } from '../../data/mockTeamMarkets';

export default function BetSlip() {
  // Récupération de l'état et des actions du hook de paris
  const {
    selectedOption,
    stakeAmount,
    isSubmitting,
    canPlaceBet,
    setStake,
    handlePlaceBet,
    clearSelection,
  } = useBetting();

  return (
    <div className="bg-surface border border-dim/30 rounded-xl overflow-hidden flex flex-col">
      {/* En-tête du ticket */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-dim/20">
        <div className="flex items-center gap-2">
          <Ticket size={16} className="text-gold" />
          <span className="font-hud text-sm font-bold text-white uppercase tracking-wider">
            Ticket de Pari
          </span>
        </div>
        {/* Bouton pour supprimer la sélection */}
        {selectedOption && (
          <button
            onClick={clearSelection}
            className="text-muted hover:text-white p-1"
            aria-label="Supprimer la sélection"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Contenu principal */}
      <div className="p-4 flex flex-col gap-4">
        {!selectedOption ? (
          // Message quand aucune sélection n'est faite
          <p className="text-xs text-muted font-ui text-center py-4">
            Sélectionnez une cote pour parier
          </p>
        ) : (
          <>
            {/* Informations sur le pari sélectionné */}
            <div>
              <p className="text-xs text-muted font-ui mb-1">Bet:</p>
              <div className="flex items-center justify-between">
                <span className="font-ui text-sm font-bold text-white">
                  {selectedOption.option.label}
                </span>
                <span className="font-hud text-sm font-bold text-gold">
                  x{formatOdds(selectedOption.option.odds)}
                </span>
              </div>
              <p className="text-xs text-muted font-ui mt-0.5">Vainqueur</p>
            </div>

            {/* Champ de saisie de la mise */}
            <div>
              <label className="text-xs text-muted font-ui mb-1 block">
                Mise (PC):
              </label>
              <input
                type="number"
                min={1}
                value={stakeAmount}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val)) setStake(val);
                }}
                className="w-full px-3 py-2 rounded-lg bg-s2 border border-dim/30 font-hud text-sm text-white text-center focus:border-gold/50 focus:outline-none transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                aria-label="Montant de la mise en PitCoins"
              />
            </div>

            {/* Affichage du gain potentiel */}
            <div className="flex items-center justify-between bg-success/10 border border-success/20 rounded-lg px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-muted font-ui">Potential gains</span>
                <Info size={12} className="text-muted" />
              </div>
              <span className="font-hud text-base font-bold text-success">
                {calcPotentialGain(stakeAmount, selectedOption.option.odds).toLocaleString('fr-FR')} PC
              </span>
            </div>
          </>
        )}

        {/* Liste des équipes */}
        <div className="flex flex-col gap-1.5">
          {MOCK_TEAM_MARKETS.map((team) => (
            <div key={team.teamId} className="flex items-center justify-between text-xs">
              <span className="font-ui text-white">
                #{team.number} {team.team}
              </span>
              <span className="font-ui text-muted">(Driver)</span>
            </div>
          ))}
        </div>

        {/* Bouton de validation du pari */}
        <button
          onClick={handlePlaceBet}
          disabled={!canPlaceBet}
          className="w-full py-3 rounded-lg font-ui font-bold text-sm uppercase tracking-wider transition-colors bg-danger text-white hover:bg-danger/90 disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Valider le pari"
        >
          {isSubmitting ? 'VALIDATION…' : 'VALIDER LE PARI'}
        </button>
      </div>
    </div>
  );
}
