import React, { useState } from "react";
import "./../components/CoreCompetency/CoreCompetency.css";

export default function CoreCompetency() {
  const [activeTab, setActiveTab] = useState("overview");

  const competencies = [
    {
      title: "Maritime Leadership",
      desc: "Leadership skills and crew management capabilities",
      status: "Proficient",
      date: "",
      progress: 0,
    },
    {
      title: "Safety Management",
      desc: "Safety culture and risk management expertise",
      status: "Proficient",
      date: "",
      progress: 0,
    },
    {
      title: "Technical Competency",
      desc: "Technical knowledge and operational skills",
      status: "Proficient",
      date: "",
      progress: 0,
    },
  ];

  return (
    <div className="core-container">
      <h2 className="core-title">Core Competency Tracking</h2>
      <p className="core-subtitle">
        Performance Influencing Factors (PIFs) and competency assessment system
      </p>

      {/* Tabs */}
      <div className="core-tabs">
        {["overview", "performance", "assessments", "plans"].map((tab) => (
          <button
            key={tab}
            className={`core-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "overview" && "Overview"}
            {tab === "performance" && "Performance Factors"}
            {tab === "assessments" && "Assessments"}
            {tab === "plans" && "Development Plans"}
          </button>
        ))}
      </div>

      {/* Competency Cards */}
      <div className="competency-grid">
        {competencies.map((c, i) => (
          <div className="competency-card" key={i}>
            <h4>{c.title}</h4>
            <p className="comp-desc">{c.desc}</p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${c.progress}%` }}
              ></div>
            </div>

            <p className="last-assessed">Last assessed: {c.date}</p>
            <span className="status-tag">{c.status}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="assessment-summary">
        <h3>Latest Assessment Summary</h3>
        <p>Most recent competency evaluation results</p>

        <div className="summary-stats">
          <div className="stat-item">
            <h2 className="blue"></h2>
            <p>Overall Score</p>
            <span className="green">Proficient</span>
          </div>

          <div className="stat-item">
            <h2 className="blue"></h2>
            <p>PIFs Assessed</p>
          </div>

          <div className="stat-item">
            <h2 className="blue"></h2>
            <p>Action Items</p>
          </div>

          <div className="stat-item">
            <h2 className="purple">0 months</h2>
            <p>Next Review</p>
          </div>
        </div>

        <h4>Recommended Development Actions:</h4>
        <ul>
          <li>Continue developing fatigue management strategies</li>
          <li>Mentor junior officers in leadership techniques</li>
          <li>Attend advanced bridge resource management course</li>
        </ul>
      </div>
    </div>
  );
}
