import React, { createContext, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Studentlist from "./studentlist";
import Favourite from "./favourite";

export const StudentContext = createContext();

const students = [
  { id: 1, name: "Arun", roll: "101" },
  { id: 2, name: "Kamal", roll: "102" },
  { id: 3, name: "Saman", roll: "103" },
  { id: 4, name: "Nimal", roll: "104" },
];

function App() {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (student) => {
    if (!favourites.find((item) => item.id === student.id)) {
      setFavourites([...favourites, student]);
    }
  };

  
  const removeFromFavourite = (id) => {
    setFavourites(favourites.filter((student) => student.id !== id));
  };

  return (
    <StudentContext.Provider value={{ favourites, addToFavourite, removeFromFavourite, students }}>
      <BrowserRouter>
        <div style={{ padding: "20px" }}>
          <nav style={{ marginBottom: "20px" }}>
            <Link to="/">Student List</Link> |{" "}
            <Link to="/favourite">Favourite Students</Link>
          </nav>

          <Routes>
            <Route path="/" element={<Studentlist />} />
            <Route path="/favourite" element={<Favourite />} />
          </Routes>
        </div>
      </BrowserRouter>
    </StudentContext.Provider>
  );
}

export default App;
