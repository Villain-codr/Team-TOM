import { useState, useEffect } from "react";
import Activity04_rc from "./Activity04_rc";

function Activity04() {
  const [charactersDB, setCharactersDB] = useState([]);
  const [filteredCharacters, setFilteredCharacters] = useState([]);
  const [loader, setLoader] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchCharacters();
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCharacters(charactersDB);
    } else {
      const filtered = charactersDB.filter(
        (char) =>
          char.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (char.biography?.publisher || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      );
      setFilteredCharacters(filtered);
    }
  }, [searchTerm, charactersDB]);

  const fetchCharacters = async () => {
    try {
      setLoader(true);
      setError(null);

      const response = await fetch(
        "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json",
      );

      if (!response.ok) throw new Error("Failed to fetch");

      const result = await response.json();

      setTimeout(() => {
        const sliced = result.slice(0, 20);
        setCharactersDB(sliced);
        setFilteredCharacters(sliced);
        setLoader(false);
      }, 1500);
    } catch (error) {
      console.error("Fetch Error:", error);
      setError(error.message);
      setLoader(false);
    }
  };

  if (error) {
    return (
      <div className="activity4-wrapper">
        <div className="superhero-header">
          <h1>Superhero Characters</h1>
          <p>Powered by Superhero API</p>
        </div>
        <div className="error-container">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p>Failed to load characters</p>
          <button className="retry-btn" onClick={fetchCharacters}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="activity4-wrapper">
      <div className="superhero-header">
        <h1>Superhero Characters</h1>
        <p>Powered by Superhero API</p>
      </div>

      {loader ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading characters...</p>
        </div>
      ) : (
        <>
          <div className="superhero-controls">
            <div className="results-count">
              {filteredCharacters.length}{" "}
              {filteredCharacters.length === 1 ? "character" : "characters"}{" "}
              found
            </div>
            <input
              type="text"
              placeholder="Search by name or publisher..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="superhero-grid">
            {filteredCharacters.length === 0 ? (
              <div
                className="no-results"
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "60px",
                  color: "#8b8b9e",
                }}
              >
                No characters match your search
              </div>
            ) : (
              filteredCharacters.map((item) => (
                <Activity04_rc key={item.id} character={item} />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Activity04;
