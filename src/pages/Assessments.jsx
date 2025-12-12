import React, { useState } from "react";
import "../components/Assessments/Assessments.css";

function Assessments() {
  const [activeTab, setActiveTab] = useState("browse");
  const [selectedType, setSelectedType] = useState("All Types");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [category, setCategory] = useState("MCQ");

  const handleFilter = (type) => setSelectedType(type);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", optionA: "", optionB: "", optionC: "", optionD: "", correct: "" },
    ]);
  };

  const filteredAssessments = [
    { id: 1, type: "MCQ", title: "asd", desc: "Assessment on MCQ - MCQ" },
  ].filter((a) => selectedType === "All Types" || a.type === selectedType);

  return (
    <div className="assessments-page">
      {/* Heading Section */}
      <div className="heading-section">
        <h1>Assessments</h1>
        <button className="btn-primary" onClick={() => setShowCreateForm(true)}>
          + New Assessment
        </button>
      </div>

      <p className="subtitle">
        Comprehensive evaluation system with multiple assessment types
      </p>

      {/* Tabs */}
      <div className="tabs">
        {["browse", "results", "analytics"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "browse"
              ? "Browse Assessments"
              : tab === "results"
              ? "My Results"
              : "Analytics"}
          </button>
        ))}
      </div>

      {/* --- BROWSE TAB --- */}
      {activeTab === "browse" && (
        <>
          {/* Filters */}
          <div className="filter-box">
            <h2>Assessment Types</h2>
            <div className="filter-buttons">
              {[
                "All Types",
                "Multiple Choice",
                "Gamified",
                "Photo-based",
                "Oral Viva",
                "Subjective",
                "PF16 Personality",
              ].map((type) => (
                <button
                  key={type}
                  className={`filter-btn ${selectedType === type ? "active" : ""}`}
                  onClick={() => handleFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Create Assessment Form */}
          {showCreateForm && (
            <div className="form-box">
              <h2>Create New Assessment</h2>
              <form>
                <input placeholder="Assessment Title" required />
                <textarea placeholder="Assessment Description" />
                <input placeholder="Duration (e.g., 30 mins)" required />
                <input placeholder="% to Pass (e.g., 60)" required type="number" />
                <input placeholder="Applicable Rank" required />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option value="MCQ">MCQ</option>
                  <option value="Photo-based">Photo-based</option>
                  <option value="Subjective">Subjective</option>
                </select>

                {category === "Photo-based" && (
                  <div className="photo-fields">
                    <label>
                      Upload Question Photo
                      <input type="file" accept="image/*" />
                    </label>
                    <label>
                      Upload Answer Photo
                      <input type="file" accept="image/*" />
                    </label>
                  </div>
                )}

                <button type="submit" className="btn-primary">
                  Next: Add Questions
                </button>
              </form>
            </div>
          )}
        </>
      )}

      {/*  RESULTS TAB  */}
      {activeTab === "results" && (
        <div className="results-tab">
          <div className="results-box">
            <h2>Assessment Results</h2>
            <p>Your completed assessments and scores</p>
            <div className="result-card">
              <div className="left">
                <div className="icon">✅</div>
                <div>
                  <h3>Navigation Safety Rules - MCQ</h3>
                  <p>Completed: 00/00/0000</p>
                </div>
              </div>
              <div className="right">
                <span className="score">0%</span>
                <span className="status">Not Attempted</span>
                <button className="btn-primary">View Details</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANALYTICS TAB  */}
      {activeTab === "analytics" && (
        <div className="analytics-tab">
          <div className="analytics-grid">
            <div className="analytic-card">
              <h3>Completion Rate</h3>
              <p className="big-value">0%</p>
              <p>0 of 0 assessments</p>
            </div>
            <div className="analytic-card">
              <h3>Average Score</h3>
              <p className="big-value">0%</p>
              <p>Above passing grade</p>
            </div>
            <div className="analytic-card">
              <h3>Strongest Area</h3>
              <p className="highlight">Navigation</p>
              <p className="small-text">0% average</p>
              <span className="tag">Beginner</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Assessments;
