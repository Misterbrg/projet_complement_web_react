import { useState, useEffect } from "react";
import { getParty } from "../api";

function PartyDetail({ id, onBack, onSelectCharacter }) {
  const [party, setParty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  if (loading) return <p className="loading">Chargement du groupe...</p>;
  if (error) return <p className="error">Erreur : {error}</p>;
  if (!party) return null;

  const members = party.characters?.length ?? 0;
  const places = party.maxSize - members;

  return (
    <div className="detail-page">

      {/* Bouton retour */}
      <button className="btn-back" onClick={onBack}>
        ← Retour aux groupes
      </button>

      {/* En-tête du groupe */}
      <div className="detail-header">
        <div className="detail-info">
          <h1>⚔️ {party.name}</h1>
          <p>{party.description}</p>
          <div className="party-slots">
            <span>👥 <strong>{members} / {party.maxSize}</strong> membres</span>
            <span className={places > 0 ? "badge-available" : "badge-full"}>
              {places > 0 ? `${places} place(s) libre(s)` : "Complet"}
            </span>
          </div>
        </div>
      </div>

      {/* Liste des membres */}
      <section className="detail-section">
        <h2>Membres du groupe</h2>
        {members === 0 ? (
          <p>Aucun membre dans ce groupe.</p>
        ) : (
          <div className="members-list">
            {party.characters.map((character) => (
              <div
                key={character.id}
                className="member-card"
                onClick={() => onSelectCharacter(character.id)}
              >
                <img
                  src={
                    character.image
                      ? `http://127.0.0.1:8000/uploads/characters/${character.image}`
                      : "/placeholder.png"
                  }
                  alt={character.name}
                  className="member-avatar"
                />
                <div className="member-info">
                  <strong>{character.name}</strong>
                  <span>🗡️ {character.characterClass?.name ?? "Inconnue"}</span>
                  <span>🧬 {character.race?.name ?? "Inconnue"}</span>
                  <span>⭐ Niveau {character.level}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}

export default PartyDetail;
