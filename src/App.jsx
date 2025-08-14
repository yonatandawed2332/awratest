import React, { useState } from "react";
import Header from "./components/header";
import Sidebar from "./components/sidebar";
import SettingsContent from "./components/setting";
import Cartelas from "./components/Cartelas";
import Credit from "./components/Credit"; 
import Dashboard from "./components/Dashboard";



function App() {
  const [activeView, setActiveView] = useState("Dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <Dashboard />;
      case "Settings":
        return <SettingsContent />;
      case "Dashboard":
        return <div>Dashboard View</div>;
      case "Cartelas":
        return <Cartelas />; 
      case "Credit":
        return <Credit />;  
      default:
        return <div>Welcome</div>;
    }
  };

  return (
    <div className="d-flex flex-column vh-100">
      <Header />
      <div className="d-flex flex-grow-1 overflow-hidden">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        <main className="flex-grow-1 bg-white dark:bg-neutral-950 p-4 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
