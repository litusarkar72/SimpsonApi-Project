import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getLocationById } from "../../api/locations";
import "../../styles/LocationDetails.css";

const LocationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);

  useEffect(() => {
  getLocationById(id)
    .then((res) => {
      console.log("LOCATION DETAIL RESPONSE:", res.data);
      setLocation(res.data);
    })
    .catch((err) => {
      console.error("Error fetching location:", err);
    });
}, [id]);

  if (!location) return <p>Loading…</p>;

  const imgUrl = location.image_path
    ? "https://cdn.thesimpsonsapi.com/500" + location.image_path
    : "";

  return (
    <div className="details-card">
      {imgUrl && <img src={imgUrl} alt={location.name} className="details-image" />}
      <h3><strong>Name:</strong>{location.name}</h3>
      <h3><strong>Town:</strong>{location.town}</h3>
      {location.type && <p><strong>Type:</strong> {location.type}</p>}
      {location.description && <p><strong>Description:</strong> {location.description}</p>}

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
    </div>
  );
};

export default LocationDetails;
