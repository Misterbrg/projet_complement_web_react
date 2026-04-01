import { useState } from "react";
import CharacterList from "./pages/CharacterList";
import CharacterDetail from "./pages/CharacterDetail";
import PartyList from "./pages/PartyList";
import PartyDetail from "./pages/PartyDetail";
import "./App.css";

function App() {
  // Page courante : 'characters' | 'character-detail' | 'parties' | 'party-detail'
  const [page, setPage] = useState("characters");
  const [selectedId, setSelectedId] = useState(null);

  function navigateTo(pageName, id = null) {
    setPage(pageName);
    setSelectedId(id);
  }

  return (
      <div className="app">
        {/* Navigation */}
        <nav className="navbar">
          <span className="nav-brand">⚔️ Forge de Héros</span>
          <div className="nav-links">
            <button
                className={page === "characters" || page === "character-detail" ? "active" : ""}
                onClick={() => navigateTo("characters")}
            >
              Personages
            </button>
            <button
                className={page === "parties" || page === "party-detail" ? "active" : ""}
                onClick={() => navigateTo("parties")}
            >
              Groups
            </button>
          </div>
        </nav>

        {/* Content principal */}
        <main className="main-content">
          {page === "characters" && (
              <CharacterList
                  onSelectCharacter={(id) => navigateTo("character-detail", id)}
              />
          )}

          {page === "character-detail" && (
              <CharacterDetail
                  id={selectedId}
                  onBack={() => navigateTo("characters")}
                  onSelectParty={(id) => navigateTo("party-detail", id)}
              />
          )}

          {page === "parties" && (
              <PartyList
                  onSelectParty={(id) => navigateTo("party-detail", id)}
              />
          )}

          {page === "party-detail" && (
              <PartyDetail
                  id={selectedId}
                  onBack={() => navigateTo("parties")}
                  onSelectCharacter={(id) => navigateTo("character-detail", id)}
              />
          )}
        </main>
      </div>
  );
}

export default App;