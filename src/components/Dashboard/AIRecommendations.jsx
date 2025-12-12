import React from "react";

export default function AIRecommendations({ data }) {
  return (
    <div className="ai-card">
      <h3>AI Recommendations</h3>

      {data.map((item) => (
        <div
          key={item.id}
          className="ai-item"
          style={{ backgroundColor: item.color }}
        >
          <div className="ai-title">{item.title}</div>
          <div className="ai-desc">{item.description}</div>
          <span className="ai-tag">{item.tag}</span>
        </div>
      ))}

      <button className="insights-btn">Get More AI Insights</button>
    </div>
  );
}
