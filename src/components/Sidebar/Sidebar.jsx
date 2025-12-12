import React from "react";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import {
  FiHome, FiBookOpen, FiFileText, FiSettings,
  FiBell, FiMessageSquare
} from "react-icons/fi";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo / Brand */}
      <div className="sb-top">
        <div className="sb-brand">
          <div className="sb-brand-icon">⚓</div>
          <div className="sb-brand-text">
            <div className="sb-brand-name">Maritime</div>
            <div className="sb-brand-sub">LMS</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      {/* Scrollable Sidebar Content */}
    <div className="sb-scroll-area">
     <nav className="sb-nav">

        <div className="sb-section">
          <div className="sb-section-head">
            <div className="sb-section-title">MAIN</div>
          </div>
          {/* Top Logo Section */}
  

          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiHome className="sb-icon" />
              <span className="sb-label">Dashboard</span>
            </div>
          </NavLink>

          <NavLink
            to="/training-programs"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiBookOpen className="sb-icon" />
              <span className="sb-label">Training Programs</span>
            </div>
          </NavLink>

          <NavLink
            to="/trainee-reports"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Trainee Reports</span>
            </div>
          </NavLink>

          <NavLink
            to="/Assessments"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Assessments</span>
            </div>
          </NavLink>

          <NavLink
            to="/CoreCompetency"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Core Competency</span>
            </div>
          </NavLink>

          <NavLink
            to="/ImmersiveTraining"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Immersive Training</span>
            </div>
          </NavLink>

          <NavLink
            to="/IncidentReporting"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Incident Reporting</span>
            </div>
          </NavLink>

          <NavLink
            to="/Certificates"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Certificates</span>
            </div>
          </NavLink>

          <NavLink
            to="/LearningPath"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Learning Path</span>
            </div>
          </NavLink>
        </div>
         <div className="sb-section">
          <div className="sb-section-head">
            <div className="sb-section-title">MANAGEMENT</div>
          </div>

          <NavLink
            to="/CrewManagement"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Crew Management</span>
            </div>
          </NavLink>

          <NavLink
            to="/CompaniesShips"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Companies & Ships</span>
            </div>
          </NavLink>

          <NavLink
            to="/Analytics"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiFileText className="sb-icon" />
              <span className="sb-label">Analytics</span>
            </div>
          </NavLink>
          </div>
           <div className="sb-section">
          <div className="sb-section-head">
            <div className="sb-section-title">COMMUNICATION</div>
          </div>
          <NavLink
            to="/TeamChat"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiBell className="sb-icon" />
              <span className="sb-label">Team Chat</span>
            </div>
            <span className="sb-badge"></span>
          </NavLink>

          <NavLink
            to="/AIAssistant"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiBell className="sb-icon" />
              <span className="sb-label">AI Assistant</span>
            </div>
            <span className="sb-badge"></span>
          </NavLink>
          </div>

        <div className="sb-section">
          <div className="sb-section-head">
            <div className="sb-section-title">SYSTEM</div>
          </div>

          <NavLink
            to="/notifications"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiBell className="sb-icon" />
              <span className="sb-label">Notifications</span>
            </div>
            <span className="sb-badge"></span>
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) => `sb-item ${isActive ? "active" : ""}`}
          >
            <div className="sb-item-left">
              <FiSettings className="sb-icon" />
              <span className="sb-label">Settings</span>
            </div>
          </NavLink>
        </div>
      
        
      </nav>


      {/* Footer */}
      {/* <div className="sb-footer">
        <div className="sb-credits">Logged in as <strong>Nipun</strong></div>
        <div className="sb-logout">Logout</div>
      </div> */}
        
</div>

    </aside>
  );
}
