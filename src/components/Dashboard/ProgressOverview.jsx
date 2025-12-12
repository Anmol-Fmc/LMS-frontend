import React from "react";

export default function ProgressOverview() {
  const ranks = [
    { name: "Bosun", progress: 0 },
    { name: "Chief Officer", progress: 0 },
    { name: "Safety Officer", progress: 0 },
    { name: "Chief Engineer", progress: 0 },
    { name: "Master", progress: 0 },
  ];

  return (
    <div className="progress-card">
      <h3>Training Progress Overview</h3>

      <div className="progress-section">
        <div className="progress-item">
          <span>Completed</span>
          <div className="progress-bar empty"></div>
          <span>0%</span>
        </div>
        <div className="progress-item">
          <span>In Progress</span>
          <div className="progress-bar empty"></div>
          <span>0%</span>
        </div>
        <div className="progress-item">
          <span>Not Started</span>
          <div className="progress-bar empty"></div>
          <span>0%</span>
        </div>
      </div>

      <div className="rank-section">
        <h4>Rank-wise Performance</h4>
        <div className="rank-list">
          {ranks.map((r) => (
            <div key={r.name} className="rank-card">
              <div className="rank-name">{r.name}</div>
              <div className="progress-bar small"></div>
              <div className="rank-percent">0%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
