import React from "react";

function Header({ onLogout }) {
  const handleLogout = () => {
    if (window.confirm("Logout?")) {
      localStorage.removeItem("token");
      if (onLogout) onLogout();
      window.location.reload();
    }
  };

  return (
    <header style={{ 
      padding: "15px 20px", 
      background: "linear-gradient(135deg, #ff6b35, #f7931e)", 
      color: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ margin: 0, fontSize: "28px" }}>🍭 Sweet Shop</h1>
        <button 
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            background: "rgba(255,255,255,0.2)",
            border: "1px solid white",
            color: "white",
            borderRadius: "20px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
