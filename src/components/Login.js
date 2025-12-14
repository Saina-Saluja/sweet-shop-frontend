import { useState } from "react";
import api from "../api/api";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await api.post("/api/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
      if (onLogin) onLogin(res.data.token);
      alert("Login successful! 🎉");
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed - Check username/password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", color: "#ff6b35" }}>Admin Login 🔐</h1>
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input 
          placeholder="Username" 
          value={username} 
          onChange={e => setUsername(e.target.value)}
          required 
          style={{ padding: "12px", fontSize: "16px" }}
        />
        <input 
          placeholder="Password" 
          type="password" 
          value={password} 
          onChange={e => setPassword(e.target.value)}
          required 
          style={{ padding: "12px", fontSize: "16px" }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ 
            padding: "12px", 
            background: "#ff6b35", 
            color: "white", 
            border: "none", 
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
// Login.js ke form ke niche ye add karo:
<button 
  type="button" 
  onClick={async () => {
    try {
      await api.post("/api/auth/register", { username: "admin", password: "admin", role: "admin" });
      alert("✅ Admin registered! Ab login karo");
    } catch {
      alert("Admin already exists!");
    }
  }}
  style={{ padding: "12px", background: "green", color: "white", border: "none", marginTop: "10px" }}
>
  Create Admin (One Time)
</button>
