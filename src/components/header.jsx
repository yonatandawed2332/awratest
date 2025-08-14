import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/header.css";
import awra from "../awra.png";

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [bgColor, setBgColor] = useState("#DEBAD7");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showColorMenu, setShowColorMenu] = useState(false);

  const colors = [
    { name: "Soft Purple", code: "#FADEFF" },
    { name: "White", code: "#ffffff" },
    { name: "Light Pink", code: "#ffe6e6" },
    { name: "Light Blue", code: "#e6f2ff" },
    { name: "Light Gray", code: "#f2f2f2" },
    { name: "Lavender", code: "#e6e6fa" },
    { name: "Mint", code: "#e6fff2" }
  ];

  // Apply dark mode or custom bg color
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
      document.body.style.backgroundColor = bgColor;
      document.body.style.color = "#9E00DB";
    }
  }, [bgColor, darkMode]);

  return (
    <nav className="navbar custom-navbar navbar-expand-lg shadow-sm px-4 py-3" style={{ backgroundColor: darkMode ? "#000000" : bgColor }}>
      <div className="container-fluid custom-navbar-content">
        <a className="navbar-brand fw-bold fs-4 d-flex align-items-center custom-navbar-brand" href="#">
          <img src={awra} className="navbar-logo" alt="Awra Games" />
          Awra Games
        </a>

        <div className="d-none d-md-block fw-semibold contact-info">
          <i className="bi bi-telephone me-2"></i>
          0923 81 29 30 / 0912 79 43 41
        </div>

        <div className="d-flex align-items-center gap-3 position-relative right-section">
          {/* Menu */}
          <div className="dropdown">
            <button className="btn btn-light btn-sm dropdown-toggle custom-btn" type="button" data-bs-toggle="dropdown">
              <i className="bi bi-list"></i> Menu
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow">
              <li><a className="dropdown-item" href="#"><i className="bi bi-house me-2"></i>Home</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-gear me-2"></i>Settings</a></li>
              <li><a className="dropdown-item" href="#"><i className="bi bi-info-circle me-2"></i>About</a></li>
            </ul>
          </div>

          {/* Theme Toggle */}
          <button className="btn btn-light btn-sm custom-btn" onClick={() => setDarkMode(!darkMode)} title="Toggle Theme">
            <i className={`bi ${darkMode ? "bi-sun-fill text-warning" : "bi-moon-fill"}`}></i>
          </button>

          {/* Color Picker */}
          <div className="dropdown position-relative">
            <button className="btn btn-light btn-sm custom-btn" title="Select Background Color" onClick={() => setShowColorMenu(!showColorMenu)}>
              <i className="bi bi-palette-fill"></i>
            </button>

            {!darkMode && showColorMenu && (
              <div className="dropdown-menu show shadow position-absolute end-0 mt-2 p-2 color-picker-menu">
                <div className="row g-2">
                  {colors.map((color) => (
                    <div className="col-4" key={color.code}>
                      <button
                        className={`btn w-100 border ${bgColor === color.code ? "border-3 border-primary" : ""}`}
                        style={{ backgroundColor: color.code, height: "30px" }}
                        onClick={() => {
                          setBgColor(color.code);
                          setShowColorMenu(false);
                        }}
                        title={color.name}
                      ></button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="dropdown">
            <i
              className="bi bi-person-circle fs-4 profile-icon"
              role="button"
              title="Profile"
              onClick={() => setShowLangMenu(!showLangMenu)}
            ></i>
            {showLangMenu && (
              <ul className="dropdown-menu dropdown-menu-end show shadow position-absolute end-0 mt-2">
                <li><a className="dropdown-item" href="#"><i className="bi bi-translate me-2"></i>English</a></li>
                <li><a className="dropdown-item" href="#"><i className="bi bi-translate me-2"></i>Amharic</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item text-danger" href="#"><i className="bi bi-box-arrow-right me-2"></i>Logout</a></li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
