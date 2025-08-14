import React, { useState, useRef } from "react";
import "../styles/setting.css";

const SettingsContent = () => {
  const [cut, setCut] = useState("1");
  const [showCartelas, setShowCartelas] = useState(false);
  const [showCut, setShowCut] = useState(false);

  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const files = event.target.files;
    if (files.length > 0) {
      console.log("Selected files:", files);
      alert(`Selected file: ${files[0].name}`);
    }
  };

  return (
    <div className="settings-container container my-4">
      <h2 className="display-6 fw-bold mb-4">Settings</h2>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="fw-semibold m-0">Upload and store audio</p>
        <button
          className="btn btn-outline-danger shadow-sm"
          onClick={handleUploadClick}
        >
          <span className="me-2">📁</span> Upload
        </button>

        <input
          type="file"
          accept="audio/*"
          ref={fileInputRef}
          className="hidden-file-input"
          onChange={handleFileChange}
        />
      </div>

      <div className="d-flex justify-content-between align-items-center">
        <p className="fw-semibold m-0">Cut</p>
        <select
          value={cut}
          onChange={(e) => setCut(e.target.value)}
          className="cut-select d-flex justify-content-between align-items-center mb-3"
        >
          <option value="1">1</option>
          <option value="1.5">1.5</option>
          <option value="2">2</option>
          <option value="2.5">2.5</option>
          <option value="3">3</option>
          <option value="3.5">3.5</option>
          <option value="4">4</option>
          <option value="4.5">4.5</option>
          <option value="5">5</option>
          <option value="5.5">5.5</option>
        </select>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="fw-semibold m-0">Show selected cartelas</p>
        <Toggle value={showCartelas} onChange={() => setShowCartelas(!showCartelas)} />
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <p className="fw-semibold m-0">Show cut amount</p>
        <Toggle value={showCut} onChange={() => setShowCut(!showCut)} />
      </div>
    </div>
  );
};

const Toggle = ({ value, onChange }) => (
  <div
    role="button"
    onClick={onChange}
    className={`toggle-switch ${value ? "active" : ""}`}
  >
    <div className="toggle-circle" style={{ left: value ? "22px" : "2px" }} />
  </div>
);

export default SettingsContent;
