import React, { useState } from "react";
import { Pencil, Trash } from "lucide-react";
import AddCartela from "./AddCartela";
import "../styles/Cartelas.css";

const generateCartela = (id) => ({
  id,
  numbers: Array.from({ length: 25 }, (_, j) =>
    j === 12 ? "∞" : Math.floor(Math.random() * 75) + 1
  ),
});

const initialCartelas = Array.from({ length: 10 }, (_, i) =>
  generateCartela(i + 1)
);

export default function Cartelas() {
  const [cartelas, setCartelas] = useState(initialCartelas);
  const [editingCartela, setEditingCartela] = useState(null);

  // Open popup to add new cartela
  const handleAddCartela = () => {
    const newId = cartelas.length ? Math.max(...cartelas.map(c => c.id)) + 1 : 1;
    const emptyCartela = {
      id: newId,
      numbers: Array(25).fill(null).map((_, i) => (i === 12 ? "∞" : "")),
    };
    setEditingCartela(emptyCartela);
  };

  // Open popup to edit existing cartela
  const handleEdit = (id) => {
    const cartela = cartelas.find(c => c.id === id);
    setEditingCartela(cartela);
  };

  // Delete cartela after confirmation
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this cartela?")) {
      setCartelas(cartelas.filter(c => c.id !== id));
    }
  };

  // Close popup
  const handleClosePopup = () => {
    setEditingCartela(null);
  };

  // Save changes or add new cartela
  const handleSaveCartela = (updatedCartela) => {
    setCartelas(prev => {
      const exists = prev.find(c => c.id === updatedCartela.id);
      if (exists) {
        // Update existing cartela
        return prev.map(c => (c.id === updatedCartela.id ? updatedCartela : c));
      } else {
        // Add new cartela
        return [...prev, updatedCartela];
      }
    });
    setEditingCartela(null);
  };

  return (
    <div className="cartelas-container">
      <h1 className="cartelas-title">Cartelas</h1>
      <button className="add-button" onClick={handleAddCartela}>
        + Add Cartela
      </button>

      <div className="cartelas-grid">
        {cartelas.map(cartela => (
          <div key={cartela.id} className="cartela-card">
            <div className="cartela-header">
              <button onClick={() => handleEdit(cartela.id)} className="icon edit">
                <Pencil size={16} />
              </button>
              <span className="cartela-id">{cartela.id}</span>
              <button onClick={() => handleDelete(cartela.id)} className="icon delete">
                <Trash size={16} />
              </button>
            </div>
            <div className="cartela-body">
              {cartela.numbers.map((num, idx) => (
                <div key={idx} className={`cell ${num === "∞" ? "free" : ""}`}>
                  {num === "∞" ? "Free" : num}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {editingCartela && (
        <AddCartela
          cartela={editingCartela}
          onClose={handleClosePopup}
          onSave={handleSaveCartela}
        />
      )}
    </div>
  );
}
