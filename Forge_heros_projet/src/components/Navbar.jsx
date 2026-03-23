// src/components/Navbar.jsx
// Barre de navigation principale — navigation par state (pas de react-router)

function Navbar({ currentPage, navigateTo }) {
  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* Logo / Titre */}
        <div
          className="navbar-brand"
          onClick={() => navigateTo('characters')}
        >
          <span className="navbar-brand-icon">⚔️</span>
          Forge de Héros
        </div>

        {/* Liens de navigation */}
        <div className="navbar-links">
          <button
            className={`nav-btn ${currentPage === 'characters' || currentPage === 'character-detail' ? 'active' : ''}`}
            onClick={() => navigateTo('characters')}
          >
            Personnages
          </button>

          <div className="nav-divider" />

          <button
            className={`nav-btn ${currentPage === 'parties' || currentPage === 'party-detail' ? 'active' : ''}`}
            onClick={() => navigateTo('parties')}
          >
            Groupes
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
