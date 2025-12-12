import React, { useState } from "react";
import "../components/Certificates/Certificates.css";


export default function Certificates() {
  const [tab, setTab] = useState("all");

  const certificates = []; // no data shown by default

  const stats = [
    { title: "Total Certificates", value: 0 },
    { title: "Active Certificates", value: 0 },
    { title: "Expiring Soon", value: 0 },
    { title: "Expired", value: 0 },
  ];

  const filtered =
    tab === "all"
      ? certificates
      : certificates.filter((c) =>
          tab === "active"
            ? c.status === "Active"
            : tab === "expiring"
            ? c.status === "Expiring"
            : c.status === "Expired"
        );

  return (
    <div className="cert-page">
      <h2>Certificate Management</h2>
      <p className="subtext">
        Manage and issue maritime training certificates
      </p>

      {/* --- Stats Cards --- */}
      <div className="cert-stats">
        {stats.map((s, i) => (
          <div key={i} className="cert-card">
            <div>
              <p>{s.title}</p>
              <h3>{s.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* --- Tabs --- */}
      <div className="cert-tabs">
        {[
          { key: "all", label: "All Certificates" },
          { key: "active", label: "Active" },
          { key: "expiring", label: "Expiring Soon" },
          { key: "expired", label: "Expired" },
        ].map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* --- Table --- */}
      <div className="cert-table">
        {filtered.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Certificate</th>
                <th>Type</th>
                <th>Issued Date</th>
                <th>Expiry Date</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={i}>
                  <td>
                    <strong>{c.name}</strong>
                    <br />
                    <span className="cert-id">{c.id}</span>
                  </td>
                  <td>{c.type}</td>
                  <td>{c.issued}</td>
                  <td>{c.expiry}</td>
                  <td>{c.score}</td>
                  <td>{c.grade}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        c.status === "Active"
                          ? "active"
                          : c.status === "Revoked"
                          ? "revoked"
                          : "expired"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="actions">
                    <Eye size={18} />
                    <Download size={18} />
                    <FileText size={18} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-table">
            <p>No certificates found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
