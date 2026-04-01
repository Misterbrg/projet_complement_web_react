function CharacterCard({ character, onSelect }) {
  return (
    <div className="card" onClick={() => onSelect(character.id)}>
      <img
        src={character.image ? `http://127.0.0.1:8000/uploads/characters/${character.image}` : "/placeholder.png"}
        alt={character.name}
        className="card-avatar"
      />
      <div className="card-body">
        <h3 className="card-name">{character.name}</h3>
        <p className="card-info">🗡️ {character.characterClass?.name ?? "Inconnue"}</p>
        <p className="card-info">🧬 {character.race?.name ?? "Inconnue"}</p>
        <p className="card-level">Niveau {character.level}</p>
      </div>
    </div>
  );
}

export default CharacterCard;
