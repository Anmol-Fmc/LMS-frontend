import React from "react";
import "../components/TraineeReports/TraineeReports.css";

export default function Reports() {
  return (
    <div className="reports-container">
      {/* Header */}
      <div className="reports-header">
        <div>
          <h1>Trainee Reports</h1>
          <p>Detailed training progress and analytics for all trainees</p>
        </div>

        <div className="reports-header-buttons">
          <button className="btn-filter">Filter</button>
          <button className="btn-export">Export Reports</button>
        </div>
      </div>

      {/* Body Layout */}
      <div className="reports-body">
        {/* Left Section */}
        <div className="trainee-list">
          <h2>All Trainees</h2>
          <p className="subtext">Select a trainee to view detailed reports</p>
        </div>

        {/* Right Section */}
        <div className="trainee-details">
          <p className="placeholder-text">
            Select a trainee to view details.
          </p>
        </div>
      </div>
    </div>
  );
}
