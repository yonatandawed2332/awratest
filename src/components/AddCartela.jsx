import React, { useState, useEffect } from "react";
import "../styles/AddCartela.css";

export default function AddCartela({ cartela, onClose, onSave }) {
  const [id, setId] = useState(cartela.id);
  const [numbers, setNumbers] = useState(cartela.numbers);

  useEffect(() => {
    setId(cartela.id);
    setNumbers(cartela.numbers);
  }, [cartela]);

  const handleNumberChange = (index, value) => {
    if (index === 12) return;
    if (/^\d*$/.test(value)) {
      const newNumbers = [...numbers];
      newNumbers[index] = value;
      setNumbers(newNumbers);
    }
  };

  const incrementId = () => setId((prev) => prev + 1);
  const decrementId = () => setId((prev) => (prev > 1 ? prev - 1 : 1));

  const handleSave = () => {
    const cleanedNumbers = numbers.map((num, i) =>
      i === 12 ? "∞" : num === "" ? null : num
    );
    onSave({ id, numbers: cleanedNumbers });
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <div className="popup-header">
          <h2>{cartela.id ? "Edit Cartela" : "Add Cartela"}</h2>
          <div className="popup-actions">
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>
            <button className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>

        <div className="number-control">
          <button className="control-btn" onClick={decrementId}>
            −
          </button>
          <span>{id}</span>
          <button className="control-btn" onClick={incrementId}>
            +
          </button>
        </div>

        <div className="grid">
          {numbers.map((num, i) => (
            <input
              key={i}
              type="text"
              maxLength={2}
              className={`grid-cell-input ${i === 12 ? "free" : ""}`}
              value={i === 12 ? "Free" : num || ""}
              disabled={i === 12}
              onChange={(e) => handleNumberChange(i, e.target.value)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
