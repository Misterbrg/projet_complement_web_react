// src/pages/PartyDetail.jsx
// Détail d'un groupe avec ses membres cliquables

import { useState, useEffect } from 'react';
import { getParty } from '../api';

function PartyDetail({ id, onBack, onSelectCharacter }) {
  const [party, setParty]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getParty(id)
      .then((data) => {
        setParty(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="state-container">
      <div className="loading-spinner" />
      <div className="state-title">Consultation du registre…</div>
    </div>
  );

  if (error) return (
    <div className="state-container">
      <div className="state-icon">⚠️</div>
      <div className="state-title">Groupe introuvable</div>
      <div className="state-msg">{error}</div>
      <button className="btn-back" onClick={onBack}>← Retour</button>
    </div>
  );

  if (!party) return null;

  const memberCount = party.characters?.length ?? 0;
  const isFull      = memberCount >= party.maxSize;

  return (
    <div>
      <button className="btn-back" onClick={onBack}>
        ← Retour aux groupes
      </button>

      {/* En-tête */}
      <div className="page-header">
        <div>
          <h1 className="page-title">{party.name}</h1>
          {party.description && (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '0.25rem' }}>
              {party.description}
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span className="badge badge-gold">
            {memberCount} / {party.maxSize} membres
          </span>
          {isFull
            ? <span className="badge badge-red">Complet</span>
            : <span className="badge badge-green">{party.maxSize - memberCount} place{party.maxSize - memberCount > 1 ? 's' : ''} libre{party.maxSize - memberCount > 1 ? 's' : ''}</span>
          }
        </div>
      </div>

      {/* Membres */}
      <div className="stats-panel">
        <div className="stats-panel-title">
          Membres du groupe ({memberCount})
        </div>

        {memberCount === 0 ? (
          <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', padding: '0.5rem 0' }}>
            Ce groupe n'a pas encore de membres.
          </div>
        ) : (
          <div className="members-list">
            {party.characters.map((character) => {
              const imageUrl = character.image
                ? `http://localhost:8000/uploads/characters/${character.image}`
                : null;

              return (
                <div
                  key={character.id}
                  className="member-row"
                  onClick={() => onSelectCharacter(character.id)}
                >
                  {imageUrl ? (
                    <img className="member-avatar" src={imageUrl} alt={character.name} />
                  ) : (
                    <div className="member-avatar-placeholder">⚔️</div>
                  )}

                  <div className="member-info">
                    <div className="member-name">{character.name}</div>
                    <div className="member-meta">
                      {character.characterClass?.name ?? '—'}
                      {' · '}
                      {character.race?.name ?? '—'}
                    </div>
                  </div>

                  <span className="badge badge-gold">Niv. {character.level}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default PartyDetail;
