import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEpisodesById} from "../../api/episodes";
import "../../styles/EpisodeDetails.css";

const EpisodeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [episode, setEpisode] = useState(null);

  useEffect(() => {
    getEpisodesById(id)
      .then((res) => {
        console.log("EPISODE DETAIL RESPONSE:", res.data);
        setEpisode(res.data);
      })
      .catch((err) => {
        console.error("Error fetching episode:", err);
      });
  }, [id]);

  if (!episode) return <p>Loading…</p>;

  const imgUrl = episode.image_path
    ? "https://cdn.thesimpsonsapi.com/500" + episode.image_path
    : "";

  return (
    <div className="details-card">
      {imgUrl && <img src={imgUrl} alt={episode.title} className="details-image" />}
      <h2>{episode.title || episode.episode}</h2>

      {episode.season && <p><strong>Season:</strong> {episode.season}</p>}
      {episode.airdate && <p><strong>Air Date:</strong> {episode.airdate}</p>}
      {episode.description && <p><strong>Description:</strong> {episode.description}</p>}

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Back
      </button>
    </div>
  );
};

export default EpisodeDetails;
