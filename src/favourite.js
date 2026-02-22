import React, { useContext } from "react";
import { StudentContext } from "./App";

function Favourite() {
  const { favourites, removeFromFavourite } = useContext(StudentContext);

  return (
    <div>
      <h2>Favourite Students</h2>
      {favourites.length === 0 ? (
        <p>No favourite students added yet</p>
      ) : (
        favourites.map((student) => (
          <div key={student.id} style={cardStyle}>
            <p>Name: {student.name}</p>
            <p>Roll: {student.roll}</p>
            <button onClick={() => removeFromFavourite(student.id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}

const cardStyle = {
  border: "1px solid gray",
  padding: "10px",
  margin: "10px 0",
};

export default Favourite;
