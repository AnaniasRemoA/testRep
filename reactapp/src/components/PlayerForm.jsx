// src/components/PlayerForm.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const PlayerForm = ({ onAdd, setError, editId }) => {
  const [playerName, setPlayerName] = useState("");
  const [country, setCountry] = useState("");
  const [position, setPosition] = useState("Forward");
  const [age, setAge] = useState("");
  const [goals, setGoals] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (editId) {
      axios.get(`https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players/${editId}`)
        .then(res => {
          const player = res.data;
          setPlayerName(player.playerName);
          setCountry(player.country);
          setPosition(player.position);
          setAge(player.age);
          setGoals(player.goals);
        })
        .catch(err => setError && setError("Failed to load player data"));
    }
  }, [editId, setError]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playerName) return setError && setError("Player name is required");
    if (!country) return setError && setError("Country is required");

    const playerData = { playerName, country, position, age: Number(age), goals: Number(goals) };

    if (editId) {
      axios.put(`https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players/${editId}`, playerData)
        .then(() => {
          setSuccessMessage("Player updated successfully");
          onAdd && onAdd();
        })
        .catch(() => setError && setError("Update failed"));
    } else {
      axios.post("https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players/addPlayer", playerData)
        .then(() => {
          setSuccessMessage("Player added successfully");
          onAdd && onAdd();
          setPlayerName(""); setCountry(""); setPosition("Forward"); setAge(""); setGoals("");
        })
        .catch(() => setError && setError("Failed to add player"));
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input placeholder="Player name" value={playerName} onChange={e => setPlayerName(e.target.value)} />
      <input placeholder="Country" value={country} onChange={e => setCountry(e.target.value)} />
      <select value={position} onChange={e => setPosition(e.target.value)}>
        <option value="Forward">Forward</option>
        <option value="Midfielder">Midfielder</option>
        <option value="Defender">Defender</option>
        <option value="Goalkeeper">Goalkeeper</option>
      </select>
      <input placeholder="Age" type="number" value={age} onChange={e => setAge(e.target.value)} />
      <input placeholder="Goals" type="number" value={goals} onChange={e => setGoals(e.target.value)} />
      <button type="submit">{editId ? "Update Player" : "Add Player"}</button>
      {successMessage && <div className="success">{successMessage}</div>}
    </form>
  );
};

export default PlayerForm;
