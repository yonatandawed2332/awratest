import React from "react";
import "../styles/EditCartela.css";

export default function EditCartela({ cartela, onClose }) {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>Edit Cartela</h2>
          <div className="popup-actions">
            <button className="save-btn">Save</button>
            <button className="cancel-btn" onClick={onClose}>Cancel</button>
          </div>
        </div>

        <div className="number-control">
          <button className="control-btn">+</button>
          <span>{cartela.id}</span>
          <button className="control-btn">−</button>
        </div>

        <div className="grid">
          {cartela.numbers.map((num, i) => (
            <div key={i} className={`grid-cell ${num === "∞" ? "free" : ""}`}>
              {num === "∞" ? "Free" : num}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
