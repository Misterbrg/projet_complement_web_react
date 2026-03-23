// src/components/CharacterCard.jsx
// Carte réutilisable pour afficher un personnage dans la liste

// Emoji par classe (fallback si pas d'avatar)
const CLASS_ICONS = {
  'Barbare': '🪓', 'Barde': '🎵', 'Clerc': '✝️', 'Druide': '🌿',
  'Guerrier': '⚔️', 'Mage': '🔮', 'Paladin': '🛡️', 'Ranger': '🏹',
  'Sorcier': '🌟', 'Voleur': '🗡️',
};

function CharacterCard({ character, onSelect }) {
  const icon = CLASS_ICONS[character.characterClass?.name] || '⚔️';
  const imageUrl = character.image
    ? `http://localhost:8000/uploads/characters/${character.image}`
    : null;

  return (
    <div className="character-card" onClick={() => onSelect(character.id)}>

      {/* Avatar ou placeholder */}
      {imageUrl ? (
        <img
          className="character-card-avatar"
          src={imageUrl}
          alt={character.name}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      ) : (
        <div className="character-card-avatar-placeholder">
          {icon}
        </div>
      )}

      {/* Infos */}
      <div className="character-card-body">
        <div className="character-card-name">{character.name}</div>

        <div className="character-card-meta">
          <span>{character.characterClass?.name ?? '—'}</span>
          <span className="sep">·</span>
          <span>{character.race?.name ?? '—'}</span>
        </div>

        <div className="character-card-level">
          <span className="badge badge-gold">Niv. {character.level}</span>
          {character.healthPoints && (
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              ❤️ {character.healthPoints} PV
            </span>
          )}
        </div>
      </div>

    </div>
  );
}

export default CharacterCard;
