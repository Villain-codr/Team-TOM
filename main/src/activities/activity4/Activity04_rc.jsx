function Activity04_rc({ character }) {
  const getAlignmentClass = (alignment) => {
    if (!alignment) return "alignment-neutral";
    const lower = alignment.toLowerCase();
    if (lower === "good") return "alignment-good";
    if (lower === "bad") return "alignment-bad";
    return "alignment-neutral";
  };

  return (
    <div className="character-card">
      <div className="card-image-container">
        <img
          src={character.images?.md || "https://via.placeholder.com/250x280"}
          alt={character.name}
          className="card-img"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/250x280/1a1a3e/FFD700?text=No+Image";
          }}
        />
      </div>

      <div className="card-info">
        <h3 className="card-name">{character.name}</h3>

        <div className="card-detail">
          <span className="card-label">Publisher</span>
          <span className="card-value">
            {character.biography?.publisher || "Unknown"}
          </span>
        </div>

        <div className="card-detail">
          <span className="card-label">Race</span>
          <span className="card-value">
            {character.appearance?.race || "Unknown"}
          </span>
        </div>

        <div className="card-detail">
          <span className="card-label">Alignment</span>
          <span
            className={`alignment-badge ${getAlignmentClass(character.biography?.alignment)}`}
          >
            {character.biography?.alignment || "Unknown"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Activity04_rc;
