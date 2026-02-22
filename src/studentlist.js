import React, { useContext } from "react";
import { StudentContext } from "./App"; 

function Studentlist() {
  const { students, addToFavourite, favourites } = useContext(StudentContext);

  return (
    <div>
      <h2>Student List</h2>
      {students.map((student) => (
        <div key={student.id} style={cardStyle}>
          <p>Name: {student.name}</p>
          <p>Roll: {student.roll}</p>
          <button
            onClick={() => addToFavourite(student)}
            disabled={favourites.find((s) => s.id === student.id)}
          >
            {favourites.find((s) => s.id === student.id) ? "Added" : "Add to Favourite"}
          </button>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  border: "1px solid gray",
  padding: "10px",
  margin: "10px 0",
};

export default Studentlist;
