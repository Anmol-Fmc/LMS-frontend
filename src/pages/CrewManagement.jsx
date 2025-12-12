import React, { useMemo, useState } from "react";
import "./../components/CrewMangament/CrewManagament.css";

const ranks = [
  "All Ranks",
  "MASTER",
  "CHIEF OFFICER",
  "SECOND OFFICER",
  "THIRD OFFICER",
  "CHIEF ENGINEER",
  "SECOND ENGINEER",
  "THIRD ENGINEER",
  "FOURTH ENGINEER",
  "ELECTRICAL ENGINEER",
  "BOSUN",
  "ABLE SEAMAN",
  "ORDINARY SEAMAN",
  "MASTER",
  "CHIEF OFFICER",
  "SECOUND OFFICER",
  "THIRD OFFICIER",
  "ELECTRICIAN",
  "AB",
  "OS",
  "OILER",
  "WIPER",
  "COOK",
  "SUPERNUMERARY",
  "FITTER",
  "MESSMAN"
];

const statuses = ["All Status", "Onboard", "  Vacation", "Complateted","In Progress"];
const companies = ["All Companies", "Eastaway Ship Management", "Fathom Technology", "PIL- Pacific International Lines","Seaspan Ship Management Ltd."];

export default function CrewManagement() {
  const [rows] = useState([]);
  const [q, setQ] = useState("");
  const [rank, setRank] = useState("All Ranks");
  const [status, setStatus] = useState("All Status");
  const [company, setCompany] = useState("All Companies");

  const filtered = useMemo(() => {
    return rows
      .filter((r) =>
        q.trim()
          ? `${r.name} ${r.rank} ${r.username} ${r.sid}`
              .toLowerCase()
              .includes(q.toLowerCase())
          : true
      )
      .filter((r) => (rank === "All Ranks" ? true : r.rank === rank))
      .filter((r) => (status === "All Status" ? true : r.status === status))
      .filter((r) => (company === "All Companies" ? true : r.company === company));
  }, [rows, q, rank, status, company]);

  const totalCrew = filtered.length;
  const trainingComplete = filtered.filter((r) => r.training === "Complete").length;
  const inTraining = filtered.filter((r) => r.training === "In Training").length;
  const avgCompliance = 0;

  return (
    <div className="crew-wrap">
      <h1 className="crew-title">Crew Management</h1>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{totalCrew}</div>
          <div className="stat-label">Total Crew</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{trainingComplete}</div>
          <div className="stat-label">Training Complete</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{inTraining}</div>
          <div className="stat-label">In Training</div>
        </div>
        <div className="stat-card info">
          <div className="stat-value">{avgCompliance}%</div>
          <div className="stat-label">Avg Compliance</div>
        </div>
      </div>

      <div className="toolbar">
        <input
          className="search"
          placeholder="Search crew..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <div className="filters">
          <select value={company} onChange={(e) => setCompany(e.target.value)}>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select value={rank} onChange={(e) => setRank(e.target.value)}>
            {ranks.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button className="export" disabled={filtered.length === 0}>
            Export Crew
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table className="crew-table">
          <thead>
            <tr>
              <th style={{ width: 320 }}>Name</th>
              <th>Rank</th>
              <th>Trip</th>
              <th>Seafarer ID</th>
              <th>Embarkation</th>
              <th>Disembarkation</th>
              <th>Status</th>
              <th>Actions</th>
              <th>Username</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr className="empty-row">
                <td colSpan={10}>
                  <div className="empty-state">
                    <div className="empty-dot" />
                    <div>
                      No crew records found. Adjust filters or add new crew to see them here.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((r, idx) => (
                <tr key={idx}>
                  <td className="name-cell">
                    <span className="avatar" />
                    {r.name}
                  </td>
                  <td>{r.rank}</td>
                  <td>{r.trip}</td>
                  <td>{r.sid}</td>
                  <td>{r.emb}</td>
                  <td>{r.dis}</td>
                  <td>
                    <span className={`pill ${r.status === "Onboard" ? "green" : ""}`}>
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <button className="icon-btn" title="Open">
                      ▣
                    </button>
                  </td>
                  <td>{r.username}</td>
                  <td>{r.password}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
