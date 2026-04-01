import { useState, useEffect } from "react";
import { getCharacters } from "../api";
import CharacterCard from "../components/CharacterCard";

function CharacterList({ onSelectCharacter }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filtres
  const [searchName, setSearchName] = useState("");
  const [filterClass, setFilterClass] = useState("");
  const [filterRace, setFilterRace] = useState("");

  // Tri
  const [sortBy, setSortBy] = useState("name"); // 'name' | 'level'
  const [sortOrder, setSortOrder] = useState("asc"); // 'asc' | 'desc'

  useEffect(() => {
    getCharacters()
      .then((data) => {
        setCharacters(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading">Chargement des personnages...</p>;
  if (error) return <p className="error">Erreur : {error}</p>;

  // Listes uniques pour les selects
  const classes = [...new Set(characters.map((c) => c.characterClass?.name).filter(Boolean))];
  const races = [...new Set(characters.map((c) => c.race?.name).filter(Boolean))];

  // Filtrage côté client
  const filtered = characters
    .filter((c) => c.name.toLowerCase().includes(searchName.toLowerCase()))
    .filter((c) => (filterClass ? c.characterClass?.name === filterClass : true))
    .filter((c) => (filterRace ? c.race?.name === filterRace : true));

  // Tri
  const sorted = [...filtered].sort((a, b) => {
    let valA = sortBy === "name" ? a.name.toLowerCase() : a.level;
    let valB = sortBy === "name" ? b.name.toLowerCase() : b.level;
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <div>
      <h1>Personnages</h1>

      {/* Filtres */}
      <div className="filters">
        <input
          type="text"
          placeholder="Rechercher par nom..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />

        <select value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
          <option value="">Toutes les classes</option>
          {classes.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={filterRace} onChange={(e) => setFilterRace(e.target.value)}>
          <option value="">Toutes les races</option>
          {races.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        {/* Tri */}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Trier par nom</option>
          <option value="level">Trier par niveau</option>
        </select>

        <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
          {sortOrder === "asc" ? "↑ Croissant" : "↓ Décroissant"}
        </button>
      </div>

      {/* Liste des cartes */}
      {sorted.length === 0 ? (
        <p>Aucun personnage trouvé.</p>
      ) : (
        <div className="card-grid">
          {sorted.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onSelect={onSelectCharacter}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CharacterList;
