// src/pages/CharacterDetail.jsx
// Détail complet d'un personnage : stats, barres de progression, compétences, groupes

import { useState, useEffect } from 'react';
import { getCharacter } from '../api';
console.log("Ma fonction getCharacter est-elle chargée ?", getCharacter);

// Calcul du modificateur D&D
function getMod(value) {
  const mod = Math.floor((value - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

// Barre de statistique (valeur entre 8 et 20 max affiché)
function StatBar({ label, value }) {
  const pct = Math.min(100, ((value - 8) / (20 - 8)) * 100);
  return (
    <div className="stat-bar-row">
      <span className="stat-bar-label">{label}</span>
      <div className="stat-bar-track">
        <div className="stat-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="stat-bar-val">{value}</span>
    </div>
  );
}

const ABILITY_LABELS = {
  STR: 'Force', DEX: 'Dextérité', CON: 'Constitution',
  INT: 'Intelligence', WIS: 'Sagesse', CHA: 'Charisme',
};

function CharacterDetail({ id, onBack, onSelectParty }) {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  // Rechargement si l'id change (important : dépendance [id])
  useEffect(() => {
    setLoading(true);
    setError(null);
    getCharacter(id)
      .then((data) => {
        setCharacter(data);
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
      <div className="state-title">Lecture du parchemin…</div>
    </div>
  );

  if (error) return (
    <div className="state-container">
      <div className="state-icon">⚠️</div>
      <div className="state-title">Personnage introuvable</div>
      <div className="state-msg">{error}</div>
      <button className="btn-back" onClick={onBack}>← Retour</button>
    </div>
  );

  if (!character) return null;

  const imageUrl = character.image
    ? `http://localhost:8000/uploads/characters/${character.image}`
    : null;

  const stats = [
    { key: 'strength',     label: 'FOR', value: character.strength },
    { key: 'dexterity',    label: 'DEX', value: character.dexterity },
    { key: 'constitution', label: 'CON', value: character.constitution },
    { key: 'intelligence', label: 'INT', value: character.intelligence },
    { key: 'wisdom',       label: 'SAG', value: character.wisdom },
    { key: 'charisma',     label: 'CHA', value: character.charisma },
  ];

  return (
    <div>
      {/* Bouton retour */}
      <button className="btn-back" onClick={onBack}>
        ← Retour aux personnages
      </button>

      <div className="detail-layout">
        {/* ── Colonne gauche : avatar + tags */}
        <div className="detail-sidebar">
          {imageUrl ? (
            <img className="detail-avatar" src={imageUrl} alt={character.name} />
          ) : (
            <div className="detail-avatar-placeholder">⚔️</div>
          )}

          <div className="detail-tags">
            <span className="badge badge-gold">Niv. {character.level}</span>
            {character.characterClass && (
              <span className="badge badge-blue">{character.characterClass.name}</span>
            )}
            {character.race && (
              <span className="badge badge-gray">{character.race.name}</span>
            )}
            {character.healthPoints && (
              <span className="badge badge-red">❤️ {character.healthPoints} PV</span>
            )}
          </div>

          {/* Compétences de la classe */}
          {character.characterClass?.skills?.length > 0 && (
            <div className="stats-panel" style={{ marginTop: '1rem' }}>
              <div className="stats-panel-title">Compétences</div>
              <div className="skills-list">
                {character.characterClass.skills.map((skill) => (
                  <span key={skill.id} className="badge badge-gold" style={{ fontSize: '0.72rem' }}>
                    {skill.name}
                    <span style={{ marginLeft: '0.3rem', opacity: 0.6 }}>
                      {skill.ability}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Colonne droite : infos + stats */}
        <div className="detail-main">
          <h1 className="detail-name">{character.name}</h1>
          <p className="detail-subtitle">
            {character.characterClass?.name} · {character.race?.name}
            {character.race?.description && ` — ${character.race.description}`}
          </p>

          {/* Stats sous forme de grille (modificateurs) */}
          <div className="stats-panel">
            <div className="stats-panel-title">Caractéristiques</div>
            <div className="stats-grid">
              {stats.map(({ key, label, value }) => (
                <div className="stat-item" key={key}>
                  <span className="stat-label">{label}</span>
                  <span className="stat-value">{value}</span>
                  <span className="stat-mod">{getMod(value)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Barres de progression */}
          <div className="stats-panel">
            <div className="stats-panel-title">Répartition des stats</div>
            <StatBar label="Force"        value={character.strength} />
            <StatBar label="Dextérité"    value={character.dexterity} />
            <StatBar label="Constitution" value={character.constitution} />
            <StatBar label="Intelligence" value={character.intelligence} />
            <StatBar label="Sagesse"      value={character.wisdom} />
            <StatBar label="Charisme"     value={character.charisma} />
          </div>

          {/* Description de la classe */}
          {character.characterClass?.description && (
            <div className="stats-panel">
              <div className="stats-panel-title">Classe — {character.characterClass.name}</div>
              <p style={{ color: 'var(--text-main)', fontStyle: 'italic' }}>
                {character.characterClass.description}
              </p>
              {character.characterClass.healthDice && (
                <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  Dé de vie : d{character.characterClass.healthDice}
                </p>
              )}
            </div>
          )}

          {/* Groupes du personnage */}
          {character.parties?.length > 0 && (
            <div className="stats-panel">
              <div className="stats-panel-title">Groupes d'aventure</div>
              <div className="members-list">
                {character.parties.map((party) => (
                  <div
                    key={party.id}
                    className="member-row"
                    onClick={() => onSelectParty(party.id)}
                  >
                    <div className="member-avatar-placeholder">⚔️</div>
                    <div className="member-info">
                      <div className="member-name">{party.name}</div>
                      <div className="member-meta">{party.description}</div>
                    </div>
                    <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>Voir →</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default CharacterDetail;
