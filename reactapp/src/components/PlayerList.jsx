// src/components/PlayerList.jsx
import React from "react";
import axios from "axios";

const PlayerList = ({ players, onEdit, onRefresh }) => {
  const handleDelete = (id) => {
    axios
      .delete(`https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players/${id}`)
      .then(() => onRefresh && onRefresh())
      .catch((err) => console.log(err));
  };

  return (
    <table className="player-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Country</th>
          <th>Position</th>
          <th>Age</th>
          <th>Goals</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {players.length > 0 ? (
          players.map((player) => (
            <tr key={player.id}>
              <td>{player.id}</td>
              <td>{player.playerName}</td>
              <td>{player.country}</td>
              <td>{player.position}</td>
              <td>{player.age}</td>
              <td>{player.goals}</td>
              <td>
                <button onClick={() => onEdit && onEdit(player.id)}>Edit</button>
                <button onClick={() => handleDelete(player.id)}>Delete</button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="no-data">
              No players found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default PlayerList;

// // src/components/PlayerList.jsx
// import React from "react";
// import axios from "axios";

// const PlayerList = ({ players, onEdit, onRefresh }) => {
//   const handleDelete = (id) => {
//     axios.delete(`https://8080-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io/api/players/${id}`)
//       .then(() => onRefresh && onRefresh())
//       .catch(err => console.log(err));
//   };

//   return (
//     <table>
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Country</th>
//           <th>Position</th>
//           <th>Age</th>
//           <th>Goals</th>
//           <th>Actions</th>
//         </tr>
//       </thead>
//       <tbody>
//         {players.map(player => (
//           <tr key={player.id}>
//             <td>{player.playerName}</td>
//             <td>{player.country}</td>
//             <td>{player.position}</td>
//             <td>{player.age}</td>
//             <td>{player.goals}</td>
//             <td>
//               <button onClick={() => onEdit && onEdit(player.id)}>Edit</button>
//               <button onClick={() => handleDelete(player.id)}>Delete</button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default PlayerList;
