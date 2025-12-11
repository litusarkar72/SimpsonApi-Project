
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLocations } from "../../api/locations";
import "../../styles/LocationList.css";

const LocationList = () => {
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getLocations()
      .then((res) => {
        console.log("LOCATION DATA:", res.data);
        setLocations(res.data.results || []); 
      })
      .catch((err) => console.error("Error fetching locations:", err));
  }, []);

  const filteredLocations = locations.filter((loc) =>
    (loc.use|| "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="list-container">
      <h1 className="list-title">Simpsons Locations</h1>

      <input
        type="text"
        placeholder="Search Location..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card-grid">
        {filteredLocations.length > 0 ? (
          filteredLocations.map((loc) => (
            <div className="location-card" key={loc.id}>
              {loc.image_path && (
                <img
                  src={"https://cdn.thesimpsonsapi.com/500" + loc.image_path}
                  alt={loc.name}
                  className="char-img"
                />
              )}
              <h3 className="location-name">{loc.use}</h3>
              {loc.type && <p><strong>Type:</strong> {loc.type}</p>}

              <button
                className="details-btn"
                onClick={() => navigate(`/locations/${loc.id}`)}
              >
                View Details
              </button>
            </div>
          ))
        ) : (
          <p>No locations found</p>
        )}
      </div>
    </div>
  );
};

export default LocationList;
