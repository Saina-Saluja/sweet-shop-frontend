import React, { useState } from "react";
import Header from "./components/Header";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const handleLogin = (newToken) => {
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <div>
      <Header onLogout={handleLogout} />
      {!token ? <Login onLogin={handleLogin} /> : <Dashboard />}
    </div>
  );
}

export default App;
