import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEpisodes } from "../../api/episodes";
import "../../styles/EpisodeList.css";

const EpisodeList = () => {
  const [episodes, setEpisodes] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getEpisodes()
      .then((res) => {
        console.log("EPISODE DATA:", res.data);
        setEpisodes(res.data.results || []);  
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  const filteredEpisodes = episodes.filter((ep) =>
  // ep.name.toLowerCase(ep).includes(search.toLowerCase)
  
    //  const name = ep.name.toLowerCase();
    //  const searchTxt = search.toLowerCase();

    
  ep.name.toLowerCase().indexOf(search.toLowerCase()) > -1

 
  
);


  return (
    <div className="list-container">
      <h1 className="list-title">Simpsons Episodes</h1>

      <input
        type="text"
        placeholder="Search Season..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card-grid">
        {filteredEpisodes.length > 0 ? (
          filteredEpisodes.map((ep) => (
            <div className="episode-card" key={ep.id}>
              {ep.image_path && (
                <img 
  src={"https://cdn.thesimpsonsapi.com/500" + ep.image_path} 
  alt={ep.name} 
  className="char-img" 
/>
              )}
              <h3 className="episode-name">{ep.name}</h3>
              <p><strong>Season:</strong> {ep.episode_number}</p>

              <button
                className="details-btn"
                onClick={() => navigate(`/episodes/${ep.id}`)}
              >
                View Details
              </button>
            </div>
          ))
        ) : (
          <p>No episodes found</p>
        )}
      </div>
    </div>
  );
};

export default EpisodeList;
