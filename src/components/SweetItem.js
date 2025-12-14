import React from "react";

function SweetItem({ sweet, onPurchase, onDelete, onEdit, onRestock, isAdmin }) {
  return (
    <div style={{ 
      border: "1px solid gray", 
      margin: "5px", 
      padding: "10px", 
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ margin: "5px 0" }}>{sweet.name}</h3>
      <p style={{ margin: "3px 0" }}>Category: {sweet.category}</p>
      <p style={{ margin: "3px 0" }}>Price: ₹{sweet.price}</p>
      <p style={{ margin: "3px 0" }}>Quantity: {sweet.quantity}</p>

      {/* Purchase Button */}
      <button 
        onClick={() => onPurchase(sweet.id)} 
        disabled={sweet.quantity === 0}
        style={{ marginRight: "5px", padding: "5px 10px", cursor: sweet.quantity === 0 ? "not-allowed" : "pointer" }}
      >
        Purchase
      </button>

      {/* Admin Buttons */}
      {isAdmin && (
        <>
          <button 
            onClick={() => onEdit(sweet)} 
            style={{ marginRight: "5px", padding: "5px 10px" }}
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(sweet.id)} 
            style={{ marginRight: "5px", padding: "5px 10px" }}
          >
            Delete
          </button>
          <button 
            onClick={() => onRestock(sweet.id)} 
            style={{ padding: "5px 10px", background: "#4CAF50", color: "white", border: "none", borderRadius: "4px" }}
          >
            Restock
          </button>
        </>
      )}
    </div>
  );
}

export default SweetItem;
