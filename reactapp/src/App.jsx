// src/App.js
import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import PlayerForm from "./components/PlayerForm";
import PlayerList from "./components/PlayerList";
import {
  getAllPlayers,
  getPlayersByPosition,
  getPlayersSortedByCountry
} from "./services/api";

const App = () => {
  const [players, setPlayers] = useState([]);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch all players
  const fetchPlayers = () => {
    getAllPlayers()
      .then(res => setPlayers(res.data))
      .catch(() => setError("Failed to fetch players"));
  };

  // Filter by position
  const handleFilter = (position) => {
    if (!position || position === "All") {
      fetchPlayers();
      return;
    }
    getPlayersByPosition(position)
      .then(res => setPlayers(res.data))
      .catch(() => setError("Failed to filter players"));
  };

  // Sort by country
  const handleSortByCountry = () => {
    getPlayersSortedByCountry()
      .then(res => setPlayers(res.data))
      .catch(() => setError("Failed to sort players"));
  };

  // Handle edit button click
  const handleEdit = (id) => {
    setEditId(id); // pass this id to PlayerForm
  };

  // After add/update/delete, refresh list & reset editId
  const handleRefresh = () => {
    fetchPlayers();
    setEditId(null);
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  return (
    <div className="container">
      <Header />
      {error && <div className="error">{error}</div>}

      <div className="controls">
        <label>
          Filter by Position:
          <select onChange={(e) => handleFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Forward">Forward</option>
            <option value="Midfielder">Midfielder</option>
            <option value="Defender">Defender</option>
            <option value="Goalkeeper">Goalkeeper</option>
          </select>
        </label>

        <button onClick={handleSortByCountry}>Sort by Country</button>
      </div>

      <PlayerForm
        onAdd={handleRefresh}
        setError={setError}
        editId={editId}
      />

      <PlayerList
        players={players}
        onEdit={handleEdit}
        onRefresh={handleRefresh}
      />
    </div>
  );
};

export default App;

// import React, { useEffect, useState } from "react";
// import Header from "./components/Header";
// import PlayerForm from "./components/PlayerForm";
// import PlayerList from "./components/PlayerList";
// import axios from "axios";

// const App = () => {
//   const [players, setPlayers] = useState([]);
//   const [error, setError] = useState("");

//   const fetchPlayers = () => {
//     axios.get("https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players/allPlayers")
//       .then(res => setPlayers(res.data))
//       .catch(err => setError("Failed to fetch players"));
//   };

//   useEffect(() => fetchPlayers(), []);

//   const handleAddOrUpdate = () => fetchPlayers();

//   const handleEdit = (id) => {
//     console.log("Edit player", id);
//   };

//   return (
//     <div className="container">
//       <Header />
//       {error && <div className="error">{error}</div>}
//       <PlayerForm onAdd={handleAddOrUpdate} setError={setError} />
//       <PlayerList players={players} onEdit={handleEdit} onRefresh={fetchPlayers} />
//     </div>
//   );
// };

// export default App;
