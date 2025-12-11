import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCharacterById } from "../../api/characters";
import "../../styles/CharacterDetails.css"
const CharacterDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    getCharacterById(id)
      .then((res) => {
        console.log("DETAIL RESPONSE:", res.data);
        setCharacter(res.data);
      })
      .catch((err) => {
        console.error("Error fetching character:", err);
      });
  }, [id]);

  if (!character) return <p>Loading…</p>;

  const imgUrl = "https://cdn.thesimpsonsapi.com/500" + character.portrait_path;

  return (
  <div className="details-card">
    <img src={imgUrl} alt={character.name} className="details-image" />
    <h2>{character.name}</h2>

    {character.occupation && <p><strong>Occupation:</strong> {character.occupation}</p>}
    {character.gender && <p><strong>Gender:</strong> {character.gender}</p>}
    {character.age && <p><strong>Age:</strong> {character.age}</p>}
    {character.status && <p><strong>Status:</strong> {character.status}</p>}
    {character.phrases && character.phrases.length > 0 && (
      <>
        <h3>Famous Phrases:</h3>
        <ul>
          {character.phrases.map((phrase, idx) => <li key={idx}>{phrase}</li>)}
        </ul>
      </>
    )}

    <button onClick={() => navigate(-1)}>⬅ Back</button>
  </div>
);


};

export default CharacterDetails;
