import React, { useState } from "react";
import "./../components/TrainingPrograms/TrainingPrograms.css";

export default function TrainingPrograms() {
  const [activeFilter, setActiveFilter] = useState("All Items");
  const [showForm, setShowForm] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [activeTab, setActiveTab] = useState("single");
  const [errors, setErrors] = useState({});
  const API_KEY = "70e6b67f-a75e-4a06-97ea-39eded99cc45";
  const API_URL = `https://www.manomaxacademy.com/s/store/?key=${API_KEY}`;

  const handleOpenWebsite = () => {
    window.open(API_URL, "_blank");
  };

  const filters = [
    "All Items",
    "Meetings",
    "Trainings",
    "Briefings",
    "Debriefings",
    "Safety Meetings",
    "Planning",
    "Review",
    "Training Sessions",
    "Courses",
    "Uploaded Videos",
  ];

  const departments = [{ items: [] }, { items: [] }];

  // --- Meeting Form ---
  const [form, setForm] = useState({
    title: "",
    description: "",
    department: "",
    course: "",
    datetime: "",
    priority: "Medium Priority",
    type: "Briefing",
    meetingLink: "",
    attendees: [""],
    sendInvites: true,
  });

  // --- Upload Training Form ---
  const [trainingForm, setTrainingForm] = useState({
    title: "",
    description: "",
    department: "",
    courseTitle: "",
    platform: "",
  });

  // --- Create Course Form ---
  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    department: "",
    predefinedTitle: "",
    modules: [],
  });

  const toggleForm = () => {
    setShowForm((prev) => !prev);
    setErrors({});
  };

  const updateField = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const updateAttendee = (i, value) => {
    const attendees = [...form.attendees];
    attendees[i] = value;
    updateField("attendees", attendees);
  };

  const addAttendee = () => updateField("attendees", [...form.attendees, ""]);

  const removeAttendee = (i) => {
    const filtered = form.attendees.filter((_, idx) => idx !== i);
    updateField("attendees", filtered.length ? filtered : [""]);
  };

  // --- Meeting Form Validation ---
  const validateForm = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Meeting title is required";
    if (!form.department) newErrors.department = "Select a department";
    if (!form.datetime) newErrors.datetime = "Date & time are required";
    if (!form.meetingLink.trim())
      newErrors.meetingLink = "Meeting link is required";
    const invalidEmails = form.attendees.filter(
      (e) => e && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
    );
    if (invalidEmails.length)
      newErrors.attendees = "One or more emails are invalid";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateMeeting = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    console.log("✅ Creating meeting with data:", form);
    alert("Meeting created successfully!");
    setShowForm(false);
    setForm({
      title: "",
      description: "",
      department: "",
      course: "",
      datetime: "",
      priority: "Medium Priority",
      type: "Briefing",
      meetingLink: "",
      attendees: [""],
      sendInvites: true,
    });
  };

  // --- Upload Training Validation ---
  const validateTrainingForm = () => {
    const newErrors = {};
    if (!trainingForm.title.trim())
      newErrors.trainingTitle = "Training title is required";
    if (!trainingForm.description.trim())
      newErrors.trainingDescription = "Description is required";
    if (!trainingForm.department)
      newErrors.trainingDepartment = "Select a department";
    if (!trainingForm.platform)
      newErrors.trainingPlatform = "Select a platform";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUploadTraining = (e) => {
    e.preventDefault();
    if (!validateTrainingForm()) return;

    console.log("📤 Uploading training:", trainingForm);
    alert("Training uploaded successfully!");
    setShowUploadForm(false);
    setTrainingForm({
      title: "",
      description: "",
      department: "",
      courseTitle: "",
      platform: "",
    });
    setErrors({});
  };

  // --- Create Course Validation ---
  const validateCourseForm = () => {
    const newErrors = {};
    if (!courseForm.title.trim()) newErrors.courseTitle = "Course title is required";
    if (!courseForm.description.trim())
      newErrors.courseDescription = "Description is required";
    if (!courseForm.department)
      newErrors.courseDepartment = "Select a department";
    if (courseForm.modules.length === 0)
      newErrors.courseModules = "Add at least one module";
    else {
      courseForm.modules.forEach((m, i) => {
        if (!m.title.trim() || !m.type)
          newErrors[`module-${i}`] = `Module ${i + 1} must have title and type`;
      });
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!validateCourseForm()) return;

    console.log("📘 Creating course:", courseForm);
    alert("Course created successfully!");
    setShowUploadForm(false);
    setCourseForm({
      title: "",
      description: "",
      department: "",
      predefinedTitle: "",
      modules: [],
    });
    setErrors({});
  };

  const addModule = () => {
    setCourseForm((prev) => ({
      ...prev,
      modules: [...prev.modules, { title: "", description: "", type: "" }],
    }));
  };

  const updateModule = (i, key, value) => {
    const updated = [...courseForm.modules];
    updated[i][key] = value;
    setCourseForm((prev) => ({ ...prev, modules: updated }));
  };

  return (
    <div className="training-page">
      {/* Header */}
      <div className="training-header">
        <h1>Training Management</h1>
        <div className="training-actions">
          <button className="btn-blue" onClick={toggleForm}>
            + Create Meeting
          </button>
          <button
            className="btn-purple"
            onClick={() => {
              setShowUploadForm(true);
              setErrors({});
            }}
          >
            Upload Training
          </button>
          <button className="btn-api" onClick={handleOpenWebsite}>
            🌐 Manomax Academy
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="training-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* --- Create Meeting Form --- */}
      {showForm && (
        <div className="create-meeting-form card">
          <h2 className="form-title">📅 Create New Meeting</h2>

          <form onSubmit={handleCreateMeeting}>
            <input
              type="text"
              placeholder="Meeting Title"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
            />
            {errors.title && <p className="error">{errors.title}</p>}

            <textarea
              placeholder="Meeting Description/Agenda"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
            />

            <div className="two-col">
              <select
                value={form.department}
                onChange={(e) => updateField("department", e.target.value)}
              >
                <option value="">Select Department</option>
                <option>Navigation</option>
                <option>Deck Department</option>
                <option>Engine Department</option>
                <option>Galley</option>
                <option>Shore</option>
                <option>Others</option>
              </select>
              {errors.department && <p className="error">{errors.department}</p>}

              <select
                value={form.course}
                onChange={(e) => updateField("course", e.target.value)}
              >
                <option value="">Select Course Title (Optional)</option>
                <option>Ship Board Operation Series</option>
                <option>Ship Safety Series</option>
                <option>Personal Safety Series</option>
                <option>Environmental Protection Series</option>
                <option>ISMS Series</option>
              </select>
            </div>

            <div className="two-col">
              <input
                type="datetime-local"
                value={form.datetime}
                onChange={(e) => updateField("datetime", e.target.value)}
              />
              {errors.datetime && <p className="error">{errors.datetime}</p>}

              <select
                value={form.priority}
                onChange={(e) => updateField("priority", e.target.value)}
              >
                <option>High Priority</option>
                <option>Medium Priority</option>
                <option>Low Priority</option>
              </select>
            </div>

            <select
              value={form.type}
              onChange={(e) => updateField("type", e.target.value)}
            >
              <option>Briefing</option>
              <option>Debriefing</option>
              <option>Safety Meeting</option>
              <option>Planning Meeting</option>
              <option>Training Session</option>
            </select>

            <input
              type="text"
              placeholder="Meeting Link (Meet, Zoom, Teams, etc.)"
              value={form.meetingLink}
              onChange={(e) => updateField("meetingLink", e.target.value)}
            />
            {errors.meetingLink && <p className="error">{errors.meetingLink}</p>}

            <div className="attendees-block">
              {form.attendees.map((att, idx) => (
                <div key={idx} className="attendee-row">
                  <input
                    type="email"
                    placeholder="Attendee Email"
                    value={att}
                    onChange={(e) => updateAttendee(idx, e.target.value)}
                  />
                  <button
                    type="button"
                    className="remove-att"
                    onClick={() => removeAttendee(idx)}
                  >
                    ✕
                  </button>
                </div>
              ))}
              {errors.attendees && <p className="error">{errors.attendees}</p>}
              <button type="button" className="add-att" onClick={addAttendee}>
                + Add another attendee
              </button>
            </div>

            <label className="checkbox-inline">
              <input
                type="checkbox"
                checked={form.sendInvites}
                onChange={(e) => updateField("sendInvites", e.target.checked)}
              />
              <span>Send Meeting Invitations</span>
            </label>

            <div className="form-actions">
              <button type="submit" className="btn-create-meeting">
                Create Meeting
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* --- Upload Training Form --- */}
      {showUploadForm && (
        <div className="upload-training-form card">
          <h2 className="form-title">📚 Create Training Content</h2>

          {/* Tabs */}
          <div className="tabs">
            <button
              className={activeTab === "single" ? "active-tab" : ""}
              onClick={() => setActiveTab("single")}
            >
              Single Training
            </button>
            <button
              className={activeTab === "course" ? "active-tab" : ""}
              onClick={() => setActiveTab("course")}
            >
              Create Course
            </button>
          </div>

          {/* --- Single Training --- */}
          {activeTab === "single" && (
            <form onSubmit={handleUploadTraining}>
              <input
                type="text"
                placeholder="Training Title"
                value={trainingForm.title}
                onChange={(e) =>
                  setTrainingForm({ ...trainingForm, title: e.target.value })
                }
              />
              {errors.trainingTitle && (
                <p className="error">{errors.trainingTitle}</p>
              )}

              <textarea
                placeholder="Training Description"
                value={trainingForm.description}
                onChange={(e) =>
                  setTrainingForm({
                    ...trainingForm,
                    description: e.target.value,
                  })
                }
              />
              {errors.trainingDescription && (
                <p className="error">{errors.trainingDescription}</p>
              )}

              <select
                value={trainingForm.department}
                onChange={(e) =>
                  setTrainingForm({ ...trainingForm, department: e.target.value })
                }
              >
                <option value="">Select Department</option>
                <option>Navigation</option>
                <option>Deck Department</option>
                <option>Engine Department</option>
                <option>Galley</option>
                <option>Shore</option>
                <option>Others</option>
              </select>
              {errors.trainingDepartment && (
                <p className="error">{errors.trainingDepartment}</p>
              )}

              <select
                value={trainingForm.courseTitle}
                onChange={(e) =>
                  setTrainingForm({
                    ...trainingForm,
                    courseTitle: e.target.value,
                  })
                }
              >
                <option value="">Select Course Title (Optional)</option>
                <option>Dual Fuel Training</option>
                <option>Ship Board Operations Series</option>
                <option>Ship Safety Series</option>
                <option>Personal Safety Series</option>
                <option>Environmental Protection Series</option>
                <option>ISMS Series</option>
              </select>

              <select
                value={trainingForm.platform}
                onChange={(e) =>
                  setTrainingForm({
                    ...trainingForm,
                    platform: e.target.value,
                  })
                }
              >
                <option value="">Select Platform</option>
                <option>Youtube</option>
                <option>Document</option>
                <option>Video File</option>
              </select>
              {errors.trainingPlatform && (
                <p className="error">{errors.trainingPlatform}</p>
              )}

              <div className="form-actions">
                <button type="submit" className="btn-purple">
                  📤 Upload Training
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowUploadForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* --- Create Course --- */}
          {activeTab === "course" && (
            <form onSubmit={handleCreateCourse}>
              <input
                type="text"
                placeholder="Course Title"
                value={courseForm.title}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, title: e.target.value })
                }
              />
              {errors.courseTitle && <p className="error">{errors.courseTitle}</p>}

              <textarea
                placeholder="Course Description"
                value={courseForm.description}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    description: e.target.value,
                  })
                }
              />
              {errors.courseDescription && (
                <p className="error">{errors.courseDescription}</p>
              )}

              <select
                value={courseForm.department}
                onChange={(e) =>
                  setCourseForm({ ...courseForm, department: e.target.value })
                }
              >
                <option value="">Select Department</option>
                <option>Navigation</option>
                <option>Deck Department</option>
                <option>Engine Department</option>
                <option>Galley</option>
                <option>Shore</option>
                <option>Others</option>
              </select>
              {errors.courseDepartment && (
                <p className="error">{errors.courseDepartment}</p>
              )}

              <select
                value={courseForm.predefinedTitle}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    predefinedTitle: e.target.value,
                  })
                }
              >
                <option value="">Select Predefined Course (Optional)</option>
                <option>Dual Fuel Training</option>
                <option>Ship Board Operation Series</option>
                <option>Ship Safety Series</option>
                <option>Personal Safety Series</option>
                <option>Environmental Protection Series</option>
                <option>ISMS Series</option>
              </select>

              <div className="module-section">
                <h3>Course Modules</h3>
                {courseForm.modules.map((mod, i) => (
                  <div key={i} className="module">
                    <input
                      type="text"
                      placeholder="Module Title"
                      value={mod.title}
                      onChange={(e) => updateModule(i, "title", e.target.value)}
                    />
                    <textarea
                      placeholder="Module Description"
                      value={mod.description}
                      onChange={(e) =>
                        updateModule(i, "description", e.target.value)
                      }
                    />
                    <select
                      value={mod.type}
                      onChange={(e) =>
                        updateModule(i, "type", e.target.value)
                      }
                    >
                      <option value="">Select Content Type</option>
                      <option>Youtube Video</option>
                      <option>Document</option>
                      <option>Video File</option>
                    </select>
                    {errors[`module-${i}`] && (
                      <p className="error">{errors[`module-${i}`]}</p>
                    )}
                  </div>
                ))}
                {errors.courseModules && (
                  <p className="error">{errors.courseModules}</p>
                )}
                <button
                  type="button"
                  className="btn-green"
                  onClick={addModule}
                >
                  + Add Module
                </button>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-blue">
                  ✅ Create Course
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowUploadForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* --- Training Content --- */}
      <div className="training-content card">
        {departments.map((dept) => (
          <div key={dept.name} className="department-section">
            <h2 className="department-title">
              {dept.name} <span>({dept.items.length} items)</span>
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}
