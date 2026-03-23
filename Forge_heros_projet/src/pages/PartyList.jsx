// src/pages/PartyList.jsx
// Liste des groupes d'aventure avec filtre places disponibles

import { useState, useEffect } from 'react';
import { getParties } from '../api';

// Affiche les petits points de slots
function SlotsPips({ current, max }) {
  const pips = [];
  for (let i = 0; i < max; i++) {
    pips.push(
      <div key={i} className={`slot-pip ${i < current ? 'filled' : ''}`} />
    );
  }
  return <div className="slots-bar">{pips}</div>;
}

function PartyList({ onSelectParty }) {
  const [parties, setParties]           = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [showAvailable, setShowAvailable] = useState(false);

  useEffect(() => {
    getParties()
      .then((data) => {
        setParties(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="state-container">
      <div className="loading-spinner" />
      <div className="state-title">Consultation des guildes…</div>
    </div>
  );

  if (error) return (
    <div className="state-container">
      <div className="state-icon">⚠️</div>
      <div className="state-title">Erreur de connexion</div>
      <div className="state-msg">{error}</div>
    </div>
  );

  // Filtre côté client
  const filtered = showAvailable
    ? parties.filter((p) => (p.memberCount ?? p.characters?.length ?? 0) < p.maxSize)
    : parties;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          Groupes d'aventure
          <span>{filtered.length} groupe{filtered.length > 1 ? 's' : ''}</span>
        </h1>
      </div>

      {/* Filtre */}
      <div className="filters-bar">
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', color: 'var(--text-main)' }}>
          <input
            type="checkbox"
            checked={showAvailable}
            onChange={(e) => setShowAvailable(e.target.checked)}
            style={{ accentColor: 'var(--gold)', width: 16, height: 16 }}
          />
          Afficher uniquement les groupes avec des places disponibles
        </label>
      </div>

      {/* Grille */}
      {filtered.length === 0 ? (
        <div className="state-container">
          <div className="state-icon">🛡️</div>
          <div className="state-title">Aucun groupe trouvé</div>
          <div className="state-msg">Tous les groupes sont complets ou aucun n'existe encore.</div>
        </div>
      ) : (
        <div className="cards-grid">
          {filtered.map((party) => {
            const memberCount = party.memberCount ?? party.characters?.length ?? 0;
            const isFull      = memberCount >= party.maxSize;

            return (
              <div
                key={party.id}
                className="party-card"
                onClick={() => onSelectParty(party.id)}
              >
                <div className="party-card-name">{party.name}</div>
                {party.description && (
                  <div className="party-card-desc">{party.description}</div>
                )}
                <div className="party-card-footer">
                  <div className="party-slots">
                    <SlotsPips current={memberCount} max={party.maxSize} />
                    <span style={{ marginLeft: '0.3rem' }}>
                      {memberCount}/{party.maxSize}
                    </span>
                  </div>
                  {isFull
                    ? <span className="badge badge-red">Complet</span>
                    : <span className="badge badge-green">{party.maxSize - memberCount} place{party.maxSize - memberCount > 1 ? 's' : ''}</span>
                  }
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default PartyList;
