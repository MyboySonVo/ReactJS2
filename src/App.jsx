import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

function App() {
  const [users, setUsers] = useState({});
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <Routes>
        {/* Route Home - chỉ vào được khi đã login */}
        <Route
          path="/"
          element={
            currentUser ? (
              <Home
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
                users={users}
                setUsers={setUsers}
              />
            ) : (
              <Navigate to="/Login" />
            )
          }
        />

        {/* Route Login */}
        <Route
          path="/Login"
          element={<Login users={users} setCurrentUser={setCurrentUser} />}
        />

        {/* Route Register */}
        <Route
          path="/Register"
          element={<Register users={users} setUsers={setUsers} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
