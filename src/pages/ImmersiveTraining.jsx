import React, { useState } from "react";
import "./../components/CoreCompetency/CoreCompetency.css";
export default function ImmersiveTraining() {
  const [activeTab, setActiveTab] = useState("VR Scenarios");

  const tabs = ["VR Scenarios", "Active Session", "Equipment", "Performance"];

  const tabContent = {
    "VR Scenarios": "Explore VR scenarios designed for maritime emergency situations.",
    "Active Session": "View your current active VR training session details.",
    "Equipment": "Check and monitor your assigned VR training equipment.",
    "Performance": "Track and analyze your training performance metrics."
  };

  return (
    <div className="immersive-container">
      <div className="immersive-header">
        <h2 className="immersive-title">Immersive Scenario Simulator</h2>
        <p className="immersive-subtitle">
          Immersive virtual reality training for maritime safety scenarios
        </p>
      </div>

      {/* Tabs */}
      <div className="immersive-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`immersive-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="immersive-content">
        <p>{tabContent[activeTab]}</p>
      </div>
    </div>
  );
}
