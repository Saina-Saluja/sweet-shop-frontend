import React, { useState, useEffect } from "react";
import api from "../api/api";

function AddUpdateSweet({ editingSweet, onSaved }) {  // ✅ onSaved prop
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // ✅ Edit mode populate
  useEffect(() => {
    if (editingSweet) {
      setName(editingSweet.name);
      setCategory(editingSweet.category);
      setPrice(editingSweet.price);
      setQuantity(editingSweet.quantity);
    } else {
      setName(""); setCategory(""); setPrice(""); setQuantity("");
    }
  }, [editingSweet]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSweet) {
        // Update
        await api.put(`/api/sweets/${editingSweet.id}`, {
          name, category, price: parseInt(price), quantity: parseInt(quantity)
        });
      } else {
        // Add new
        await api.post("/api/sweets", {
          name, category, price: parseInt(price), quantity: parseInt(quantity)
        });
      }
      if (onSaved) onSaved();  // ✅ Callback
    } catch (err) {
      alert(err.response?.data?.error || "Operation failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px", padding: "20px", border: "2px solid blue" }}>
      <h2>{editingSweet ? "Update Sweet" : "Add New Sweet"}</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required style={{display:"block",margin:"10px 0",padding:"8px"}} />
      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} required style={{display:"block",margin:"10px 0",padding:"8px"}} />
      <input placeholder="Price" type="number" value={price} onChange={e => setPrice(e.target.value)} required style={{display:"block",margin:"10px 0",padding:"8px"}} />
      <input placeholder="Quantity" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} required style={{display:"block",margin:"10px 0",padding:"8px"}} />
      <button type="submit" style={{padding:"10px 20px", background:"#ff6b35", color:"white", border:"none"}}>Save Sweet</button>
    </form>
  );
}

export default AddUpdateSweet;
