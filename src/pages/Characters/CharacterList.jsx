
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCharacter } from "../../api/characters";
import "../../styles/CharacterList.css";

const CharacterList = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");   
  const navigate = useNavigate();

  useEffect(() => {
    getCharacter(1).then((res) => {
      const characters = res.data.results;
      setData(characters);
    });
  }, []);


  const filteredCharacters = data.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="list-container">
      <h1 className="list-title">Simpsons Characters</h1>

      <input
        type="text"
        placeholder="Search characters..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card-grid">
        {filteredCharacters.length > 0 ? (
          filteredCharacters.map((char) => (
            <div className="char-card" key={char.id}>
             <img 
  src={"https://cdn.thesimpsonsapi.com/500" + char.portrait_path} 
  alt={char.name} 
  className="char-img" 
/>
              <h3 className="char-name">{char.name}</h3>

              <button
                className="details-btn"
                onClick={() => navigate(`/characters/${char.id}`)}
              >
                View Details
              </button>
            </div>
          ))
        ) : (
          <p>No characters found</p>
        )}
      </div>
    </div>
  );
};

export default CharacterList;

