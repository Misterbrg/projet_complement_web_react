// src/App.jsx
// Composant racine — gestion de la navigation par state (pas de react-router)
// Pages : 'characters' | 'character-detail' | 'parties' | 'party-detail'

import { useState } from 'react';

import Navbar          from './components/Navbar';
import CharacterList   from './pages/CharacterList';
import CharacterDetail from './pages/CharacterDetail';
import PartyList       from './pages/PartyList';
import PartyDetail     from './pages/PartyDetail';

function App() {
  // ── Navigation : page courante + id sélectionné
  const [page, setPage]           = useState('characters');
  const [selectedId, setSelectedId] = useState(null);

  /**
   * Navigue vers une page.
   * @param {string} pageName - 'characters' | 'character-detail' | 'parties' | 'party-detail'
   * @param {number|null} id  - identifiant pour les pages de détail
   */
  function navigateTo(pageName, id = null) {
    setPage(pageName);
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app-wrapper">

      {/* ── Barre de navigation */}
      <Navbar currentPage={page} navigateTo={navigateTo} />

      {/* ── Contenu de la page */}
      <main className="page-content">

        {/* Liste des personnages */}
        {page === 'characters' && (
          <CharacterList
            onSelectCharacter={(id) => navigateTo('character-detail', id)}
          />
        )}

        {/* Détail d'un personnage */}
        {page === 'character-detail' && (
          <CharacterDetail
            id={selectedId}
            onBack={() => navigateTo('characters')}
            onSelectParty={(id) => navigateTo('party-detail', id)}
          />
        )}

        {/* Liste des groupes */}
        {page === 'parties' && (
          <PartyList
            onSelectParty={(id) => navigateTo('party-detail', id)}
          />
        )}

        {/* Détail d'un groupe */}
        {page === 'party-detail' && (
          <PartyDetail
            id={selectedId}
            onBack={() => navigateTo('parties')}
            onSelectCharacter={(id) => navigateTo('character-detail', id)}
          />
        )}

      </main>

      {/* ── Footer */}
      <footer className="footer">
        ⚔️ Forge de Héros — Projet Symfony + React
      </footer>

    </div>
  );
}

export default App;
