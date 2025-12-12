import React from "react";

export default function PendingAssessments({ count }) {
  return (
    <div className="pending-card">
      <h3>Pending Assessments</h3>
      <div className="pending-count">{count}</div>
      <p>Across all companies</p>
      <button className="view-btn">View Details</button>
    </div>
  );
}
