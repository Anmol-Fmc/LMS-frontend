import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard";
import TrainingPrograms from "./pages/TrainingPrograms";
import Reports from "./pages/Reports";
import Assessments from "./pages/Assessments";
import CoreCompetency from "./pages/CoreCompetency";
import ImmersiveTraining from "./pages/ImmersiveTraining";
import IncidentReporting from "./pages/IncidentReporting";
import Certificates from "./pages/Certificates";
import LearningPath from "./pages/LearningPath";
import CrewManagement from "./pages/CrewManagement"
import CompaniesShips from "./pages/CompaniesShips";
import Analytics from "./pages/Analytics";
import TeamChat from "./pages/TeamChat";
import AIAssistant from "./pages/AIAssistant";


export default function App() {
  return (
    <div className="app-root">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/training-programs" element={<TrainingPrograms />} />
          <Route path="/trainee-reports" element={<Reports />} />
          <Route path="/Assessments" element={<Assessments />} />
          <Route path="/CoreCompetency" element={<CoreCompetency />} />
          <Route path="/ImmersiveTraining" element={<ImmersiveTraining />} />
          <Route path="/IncidentReporting" element={<IncidentReporting />} />
          <Route path="/Certificates" element={<Certificates />} />
          <Route path="/LearningPath" element={<LearningPath/>} />

          <Route path="/CrewManagement" element={<CrewManagement/>} />
          <Route path="/CompaniesShips" element={<CompaniesShips/>} />
          <Route path="/Analytics" element={<Analytics/>} />

          <Route path="/TeamChat" element={<TeamChat/>} />
          <Route path="/AIAssistant" element={<AIAssistant/>} />
        </Routes>
      </main>
    </div>
  );
}
