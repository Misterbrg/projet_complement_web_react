// src/pages/CharacterList.jsx
// Liste des personnages avec filtres par nom/classe/race et tri

import { useState, useEffect } from 'react';
import { getCharacters, getRaces, getClasses } from '../api';
import CharacterCard from '../components/CharacterCard';

function CharacterList({ onSelectCharacter }) {
  // ── State des données
  const [characters, setCharacters] = useState([]);
  const [races, setRaces]           = useState([]);
  const [classes, setClasses]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  // ── State des filtres (côté client)
  const [search, setSearch]       = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [filterRace, setFilterRace]   = useState('');
  const [sortBy, setSortBy]           = useState('name'); // 'name' | 'level-asc' | 'level-desc'

  // ── Chargement initial
  useEffect(() => {
    Promise.all([getCharacters(), getRaces(), getClasses()])
      .then(([chars, raceList, classList]) => {
        setCharacters(chars);
        setRaces(raceList);
        setClasses(classList);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // ── Filtrage + tri côté client
  const filtered = characters
    .filter((c) => {
      const matchName  = c.name.toLowerCase().includes(search.toLowerCase());
      const matchClass = filterClass ? c.characterClass?.id === Number(filterClass) : true;
      const matchRace  = filterRace  ? c.race?.id === Number(filterRace)            : true;
      return matchName && matchClass && matchRace;
    })
    .sort((a, b) => {
      if (sortBy === 'name')       return a.name.localeCompare(b.name);
      if (sortBy === 'level-desc') return b.level - a.level;
      if (sortBy === 'level-asc')  return a.level - b.level;
      return 0;
    });

  // ── États de chargement / erreur
  if (loading) return (
    <div className="state-container">
      <div className="loading-spinner" />
      <div className="state-title">Invocation des héros…</div>
    </div>
  );

  if (error) return (
    <div className="state-container">
      <div className="state-icon">⚠️</div>
      <div className="state-title">Erreur de connexion</div>
      <div className="state-msg">{error}</div>
      <div className="state-msg" style={{ fontSize: '0.82rem', marginTop: '0.5rem' }}>
        Vérifiez que l'API Symfony tourne sur <code>localhost:8000</code>
      </div>
    </div>
  );

  return (
    <div>
      {/* En-tête */}
      <div className="page-header">
        <h1 className="page-title">
          Personnages
          <span>{filtered.length} héros trouvé{filtered.length > 1 ? 's' : ''}</span>
        </h1>
      </div>

      {/* Filtres */}
      <div className="filters-bar">
        <input
          className="filter-input"
          type="text"
          placeholder="🔍 Rechercher par nom…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={filterClass}
          onChange={(e) => setFilterClass(e.target.value)}
        >
          <option value="">Toutes les classes</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select
          className="filter-select"
          value={filterRace}
          onChange={(e) => setFilterRace(e.target.value)}
        >
          <option value="">Toutes les races</option>
          {races.map((r) => (
            <option key={r.id} value={r.id}>{r.name}</option>
          ))}
        </select>

        <div style={{ display: 'flex', gap: '0.4rem', marginLeft: 'auto' }}>
          <button
            className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
            onClick={() => setSortBy('name')}
          >
            A → Z
          </button>
          <button
            className={`sort-btn ${sortBy === 'level-desc' ? 'active' : ''}`}
            onClick={() => setSortBy('level-desc')}
          >
            Niveau ↓
          </button>
          <button
            className={`sort-btn ${sortBy === 'level-asc' ? 'active' : ''}`}
            onClick={() => setSortBy('level-asc')}
          >
            Niveau ↑
          </button>
        </div>
      </div>

      {/* Grille de cartes */}
      {filtered.length === 0 ? (
        <div className="state-container">
          <div className="state-icon">🗡️</div>
          <div className="state-title">Aucun héros trouvé</div>
          <div className="state-msg">Modifiez vos filtres pour en trouver.</div>
        </div>
      ) : (
        <div className="cards-grid">
          {filtered.map((character) => (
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
