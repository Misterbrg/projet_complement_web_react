import { useState, useEffect } from "react";
import { getCharacter } from "../api";

// Barre de progression pour une stat
function StatBar({ label, value }) {
  const max = 20;
  const percent = (value / max) * 100;

  return (
    <div className="stat-bar">
      <div className="stat-bar-label">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="stat-bar-track">
        <div className="stat-bar-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function CharacterDetail({ id, onBack, onSelectParty }) {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (loading) return <p className="loading">Chargement du personnage...</p>;
  if (error) return <p className="error">Erreur : {error}</p>;
  if (!character) return null;

  const stats = [
    { label: "Force", value: character.strength },
    { label: "Dextérité", value: character.dexterity },
    { label: "Constitution", value: character.constitution },
    { label: "Intelligence", value: character.intelligence },
    { label: "Sagesse", value: character.wisdom },
    { label: "Charisme", value: character.charisma },
  ];

  return (
    <div className="detail-page">

      {/* Bouton retour */}
      <button className="btn-back" onClick={onBack}>
        ← Retour aux personnages
      </button>

      {/* En-tête du personnage */}
      <div className="detail-header">
        <img
          src={
            character.image
              ? `http://127.0.0.1:8000/uploads/characters/${character.image}`
              : "/placeholder.png"
          }
          alt={character.name}
          className="detail-avatar"
        />
        <div className="detail-info">
          <h1>{character.name}</h1>
          <p>🗡️ <strong>Classe :</strong> {character.characterClass?.name ?? "Inconnue"}</p>
          <p>🧬 <strong>Race :</strong> {character.race?.name ?? "Inconnue"}</p>
          <p>⭐ <strong>Niveau :</strong> {character.level}</p>
          <p>❤️ <strong>Points de vie :</strong> {character.healthPoints}</p>
        </div>
      </div>

      {/* Stats avec barres de progression */}
      <section className="detail-section">
        <h2>Caractéristiques</h2>
        <div className="stats-container">
          {stats.map((stat) => (
            <StatBar key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>
      </section>

      {/* Compétences */}
      {character.characterClass?.skills?.length > 0 && (
        <section className="detail-section">
          <h2>Compétences</h2>
          <div className="skills-list">
            {character.characterClass.skills.map((skill) => (
              <span key={skill.id} className="skill-badge">
                {skill.name} <small>({skill.ability})</small>
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Groupes */}
      {character.parties?.length > 0 && (
        <section className="detail-section">
          <h2>Groupes d'aventure</h2>
          <div className="parties-list">
            {character.parties.map((party) => (
              <div
                key={party.id}
                className="party-chip"
                onClick={() => onSelectParty(party.id)}
              >
                ⚔️ {party.name}
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

export default CharacterDetail;
