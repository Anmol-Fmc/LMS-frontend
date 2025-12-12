import React from "react";

export default function DashboardHeader({ stats }) {
  const { totalClients, activeSeafarers, trainingCompletions, complianceRate } = stats;

  const headerCards = [
    {
      title: "Total Clients (Companies)",
      value: totalClients,
      change: "+0% from last month",
    },
    {
      title: "Active Seafarers",
      value: activeSeafarers,
      change: "+0% from last month",
    },
    {
      title: "Training Completions",
      value: trainingCompletions,
      change: "+0% from last month",
    },
    {
      title: "Compliance Rate",
      value: `${complianceRate}%`,
      change: "+0% from last month",
    },
  ];

  return (
    <div className="dashboard-header">
      {headerCards.map((card, idx) => (
        <div className="stat-card" key={idx}>
          <div className="stat-title">{card.title}</div>
          <div className="stat-value">{card.value}</div>
          <div className="stat-change">{card.change}</div>
        </div>
      ))}
    </div>
  );
}
