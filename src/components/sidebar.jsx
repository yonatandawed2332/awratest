import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { LayoutDashboard, QrCode, DollarSign, Settings } from "lucide-react";
import "../styles/sidebar.css";

const Sidebar = ({ activeView, onViewChange, bgColor }) => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(!collapsed);

  const items = [
    { icon: <LayoutDashboard size={18} />, label: "Dashboard" },
    { icon: <QrCode size={18} />, label: "Cartelas" },
    { icon: <DollarSign size={18} />, label: "Credit" },
    { icon: <Settings size={18} />, label: "Settings" },
  ];

  return (
    <aside
      className={`sidebar ${collapsed ? "collapsed" : "expanded"}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="nav-items">
        {items.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={activeView === item.label}
            collapsed={collapsed}
            onClick={() => onViewChange(item.label)}
          />
        ))}
      </div>

      <div className="sidebar-collapse" onClick={toggleSidebar}>
        {collapsed ? (
          <i className="bi bi-arrow-bar-right sidebar-collapsed-icon" title="Expand Sidebar" />
        ) : (
          <div className="sidebar-expanded-content">
            <div className="fw-bold">Awra Tech</div>
            <div>v1.1.45</div>
          </div>
        )}
      </div>
    </aside>
  );
};

const SidebarItem = ({ icon, label, active, collapsed, onClick }) => {
  return (
    <div className={`sidebar-item ${active ? "active" : ""}`} onClick={onClick}>
      {icon}
      {!collapsed && <span className="small">{label}</span>}
    </div>
  );
};

export default Sidebar;
