import React, { useState } from "react";
import "../components/IncidentReporting/IncidentReporting.css";

export default function IncidentReporting() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    type: "",
    severity: "",
    priority: "Medium",
    location: "",
    date: "",
    description: "",
    actionsTaken: "",
    rootCause: "",
    lesson: "",
    corrective: "",
    preventive: "",
  });

  const [errors, setErrors] = useState({});

  const stats = [
    { title: "Total Incidents", value: 0 },
    { title: "Open Incidents", value: 0},
    { title: "Converted to Training", value: 0 },
    { title: "High Priority", value: 0 },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Incident title is required.";
    if (!form.type) newErrors.type = "Please select incident type.";
    if (!form.severity) newErrors.severity = "Please select severity.";
    if (!form.location) newErrors.location = "Please select location.";
    if (!form.date) newErrors.date = "Please select a date.";
    if (form.description.trim().length < 10)
      newErrors.description = "Description must be at least 10 characters.";
    if (!form.actionsTaken.trim())
      newErrors.actionsTaken = "Please describe actions taken.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("✅ Incident Report Submitted:", form);
      alert("Incident Report Created Successfully!");
      setShowModal(false);
      setForm({
        title: "",
        type: "",
        severity: "",
        priority: "Medium",
        location: "",
        date: "",
        description: "",
        actionsTaken: "",
        rootCause: "",
        lesson: "",
        corrective: "",
        preventive: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="incident-page">
      <div className="incident-header">
        <div>
          <h2>Incident Reporting</h2>
          <p>
            Report incidents and convert them into learning modules and training programs
          </p>
        </div>
        <button className="report-btn" onClick={() => setShowModal(true)}>
          + Report Incident
        </button>
      </div>

      <div className="incident-cards">
        {stats.map((s, i) => (
          <div key={i} className="incident-card">
            <div className="details">
              <p className="title">{s.title}</p>
              <h3>{s.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-section">
        <h3>Recent Incidents</h3>
        <p className="empty-text">No incidents reported recently.</p>
      </div>

      {/* --- Modal --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Create Incident Report</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>
            <p className="modal-subtext">
              Fill out the details of the incident. This can later be converted into a training program.
            </p>

            <form className="incident-form" onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div className="form-row">
                <div className="form-group">
                  <label>Incident Title</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Brief description of the incident"
                    value={form.title}
                    onChange={handleChange}
                  />
                  {errors.title && <span className="error-text">{errors.title}</span>}
                </div>

                <div className="form-group">
                  <label>Incident Type</label>
                  <select name="type" value={form.type} onChange={handleChange}>
                    <option value="">Select incident type</option>
                    <option>Equipment Failure</option>
                    <option>Near Miss</option>
                    <option>Injury</option>
                  </select>
                  {errors.type && <span className="error-text">{errors.type}</span>}
                </div>
              </div>

              {/* Row 2 */}
              <div className="form-row">
                <div className="form-group">
                  <label>Severity</label>
                  <select name="severity" value={form.severity} onChange={handleChange}>
                    <option value="">Select severity level</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                  {errors.severity && <span className="error-text">{errors.severity}</span>}
                </div>

                <div className="form-group">
                  <label>Priority</label>
                  <select name="priority" value={form.priority} onChange={handleChange}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <select name="location" value={form.location} onChange={handleChange}>
                    <option value="">Select location</option>
                    <option>Engine Room</option>
                    <option>Cargo Hold</option>
                    <option>Accommodation</option>
                    <option>Deck</option>
                  </select>
                  {errors.location && <span className="error-text">{errors.location}</span>}
                </div>

                <div className="form-group">
                  <label>Date Occurred</label>
                  <input
                    type="datetime-local"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                  {errors.date && <span className="error-text">{errors.date}</span>}
                </div>
              </div>

              {/* Description */}
              <div className="form-group">
                <label>Incident Description</label>
                <textarea
                  name="description"
                  placeholder="Detailed description of what happened..."
                  value={form.description}
                  onChange={handleChange}
                ></textarea>
                {errors.description && (
                  <span className="error-text">{errors.description}</span>
                )}
              </div>

              {/* Actions Taken */}
              <div className="form-group">
                <label>Immediate Actions Taken</label>
                <textarea
                  name="actionsTaken"
                  placeholder="What immediate actions were taken to address the incident?"
                  value={form.actionsTaken}
                  onChange={handleChange}
                ></textarea>
                {errors.actionsTaken && (
                  <span className="error-text">{errors.actionsTaken}</span>
                )}
              </div>

              {/* Root Cause / Lesson Learned */}
              <div className="form-row">
                <div className="form-group">
                  <label>Root Cause</label>
                  <textarea
                    name="rootCause"
                    placeholder="Analysis of the root cause..."
                    value={form.rootCause}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Lesson Learned</label>
                  <textarea
                    name="lesson"
                    placeholder="Key lessons learned from this incident..."
                    value={form.lesson}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>

              {/* Corrective / Preventive */}
              <div className="form-row">
                <div className="form-group">
                  <label>Corrective Actions</label>
                  <textarea
                    name="corrective"
                    placeholder="Actions taken to correct the issue..."
                    value={form.corrective}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Preventive Actions</label>
                  <textarea
                    name="preventive"
                    placeholder="Actions to prevent similar incidents..."
                    value={form.preventive}
                    onChange={handleChange}
                  ></textarea>
                </div>
              </div>

              {/* Buttons */}
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="create-btn">
                  Create Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
