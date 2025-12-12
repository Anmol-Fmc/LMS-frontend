import React, { useState, useEffect } from "react";
import "./../components/Dashboard/Dashboard.css";

import DashboardHeader from "../components/Dashboard/DashboardHeader";
import ProgressOverview from "../components/Dashboard/ProgressOverview";
import PendingAssessments from "../components/Dashboard/PendingAssessments";
import AIRecommendations from "../components/Dashboard/AIRecommendations";

import { FiBell } from "react-icons/fi";

export default function Dashboard() {
  // Replace later with actual backend user data
  const [user, setUser] = useState({
    name: "Nipun Chatrath",
    role: "CEO",
  });

  // Greeting based on Indian Standard Time
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const getISTGreeting = () => {
      const now = new Date();
      const istTime = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
      const hour = istTime.getUTCHours();
      if (hour >= 5 && hour < 12) return "Good Morning";
      else if (hour >= 12 && hour < 17) return "Good Afternoon";
      else return "Good Evening";
    };
    setGreeting(getISTGreeting());
  }, []);

  const [stats] = useState({
    totalClients: 0,
    activeSeafarers: 0,
    trainingCompletions: 0,
    complianceRate: 0,
  });

  const [pendingAssessments] = useState(0);

  const [recommendations] = useState([
    {
      id: 1,
      title: "LNG Training Focus",
      description: "15 crew members need IGF Code training",
      tag: "High Priority",
      color: "#fce7f3",
    },
    {
      id: 2,
      title: "Performance Alert",
      description: "3rd Officers showing 23% improvement",
      tag: "Trending Up",
      color: "#e0f2fe",
    },
    {
      id: 3,
      title: "Top Performers",
      description: "Maersk Line leads with 96% completion",
      tag: "Excellence",
      color: "#dcfce7",
    },
  ]);

  return (
    <div className="dashboard-page">
      {/* 🔝 Top Bar */}
      <div className="dashboard-topbar">
        <div className="topbar-left">
          <h1 className="greeting-sub">Maritime Training Dashboard</h1>
          <h2 className="greeting-text">
            {greeting}, <span className="username-highlight">{user.name}</span>
          </h2>
        </div>

        <div className="topbar-right">
          <div className="topbar-points">0 Points</div>

          <div className="topbar-notification">
            <FiBell size={20} />
            <span className="notify-badge">3</span>
          </div>

          <div className="topbar-user">
            <span className="user-name">{user.name}</span>
            <span className="user-role">{user.role}</span>
          </div>

          <button className="topbar-logout" >Logout</button>
        </div>
      </div>

      {/* Dashboard Body */}
      <div className="dashboard-body">
        <DashboardHeader stats={stats} />
        <div className="dashboard-content">
          <ProgressOverview />
          <div className="dashboard-right">
            <PendingAssessments count={pendingAssessments} />
            <AIRecommendations data={recommendations} />
          </div>
        </div>
      </div>
    </div>
  );
}
