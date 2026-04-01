import { useState, useEffect } from "react";
import { getParties } from "../api";

function PartyList({ onSelectParty }) {
  const [parties, setParties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [onlyAvailable, setOnlyAvailable] = useState(false);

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

  if (loading) return <p className="loading">Chargement des groupes...</p>;
  if (error) return <p className="error">Erreur : {error}</p>;

  // Filtrage côté client
  const filtered = parties.filter((p) => {
    if (onlyAvailable) {
      return p.characters?.length < p.maxSize;
    }
    return true;
  });

  return (
    <div>
      <h1>Groupes d'aventure</h1>

      {/* Filtre */}
      <div className="filters">
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
          />
          Afficher uniquement les groupes avec des places disponibles
        </label>
      </div>

      {/* Liste des groupes */}
      {filtered.length === 0 ? (
        <p>Aucun groupe trouvé.</p>
      ) : (
        <div className="card-grid">
          {filtered.map((party) => {
            const members = party.characters?.length ?? 0;
            const places = party.maxSize - members;

            return (
              <div
                key={party.id}
                className="card party-card"
                onClick={() => onSelectParty(party.id)}
              >
                <div className="card-body">
                  <h3 className="card-name">⚔️ {party.name}</h3>
                  <p className="card-info">{party.description}</p>
                  <div className="party-slots">
                    <span>👥 {members} / {party.maxSize} membres</span>
                    <span className={places > 0 ? "badge-available" : "badge-full"}>
                      {places > 0 ? `${places} place(s) libre(s)` : "Complet"}
                    </span>
                  </div>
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
