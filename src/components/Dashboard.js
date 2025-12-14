import React, { useState, useEffect, useCallback, useMemo } from "react";
import api from "../api/api";
import SweetItem from "./SweetItem";
import AddUpdateSweet from "./AddUpdateSweet";

function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [editingSweet, setEditingSweet] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check admin status from token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setIsAdmin(payload.role === 'admin');
    } catch (error) {
      console.error("Token decode error:", error);
    }
  }, []);

  // Fetch sweets from backend
  const fetchSweets = useCallback(async () => {
    try {
      const res = await api.get("/api/sweets");
      setSweets(res.data);
    } catch (error) {
      console.error("Fetch sweets error:", error);
      alert("Backend not connected");
    }
  }, []);

  useEffect(() => {
    fetchSweets();
  }, [fetchSweets]);

  // Purchase sweet
  const buySweet = useCallback((id) => {
    api.post(`/api/sweets/${id}/purchase`)
      .then(fetchSweets)
      .catch((error) => {
        console.error("Purchase error:", error);
        alert("Out of stock or login required");
      });
  }, [fetchSweets]);

  // Delete sweet (Admin)
  const deleteSweet = useCallback((id) => {
    if (!window.confirm("Delete this sweet?")) return;

    api.delete(`/api/sweets/${id}`)
      .then(fetchSweets)
      .catch((error) => {
        console.error("Delete error:", error);
        alert("Delete failed");
      });
  }, [fetchSweets]);

  // Edit sweet (Admin)
  const editSweet = useCallback((sweet) => {
    setEditingSweet(sweet);
  }, []);

  // Restock sweet (Admin)
  const restockSweet = useCallback((id) => {
    const quantity = parseInt(prompt("Enter quantity to restock:", "5"));
    if (!quantity || quantity <= 0) return;

    api.post(`/api/sweets/${id}/restock`, { quantity })
      .then(fetchSweets)
      .catch((error) => {
        console.error("Restock error:", error);
        alert("Restock failed");
      });
  }, [fetchSweets]);

  // Filtered and searched sweets
  const displayedSweets = useMemo(() => 
    sweets.filter(s =>
      (!search || s.name.toLowerCase().includes(search.toLowerCase())) &&
      (!filterCategory || s.category === filterCategory)
    ),
    [sweets, search, filterCategory]
  );

  const categories = useMemo(() => 
    [...new Set(sweets.map(s => s.category))], 
    [sweets]
  );

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Dashboard 🍬</h1>

      {/* Search & Filter */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          placeholder="Search by name"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />
        <select
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Sweets List */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "15px" }}>
        {displayedSweets.map(s => (
          <SweetItem
            key={s.id}
            sweet={s}
            onPurchase={buySweet}
            onDelete={deleteSweet}
            onEdit={editSweet}
            onRestock={restockSweet} // Admin Restock
            isAdmin={isAdmin}
          />
        ))}
      </div>

      {/* Admin Add/Update Panel */}
      {isAdmin && (
        <AddUpdateSweet
          editingSweet={editingSweet}
          onSaved={() => {
            fetchSweets();
            setEditingSweet(null);
          }}
        />
      )}
    </div>
  );
}

export default Dashboard;
