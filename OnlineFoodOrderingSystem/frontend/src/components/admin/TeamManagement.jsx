import React, { useState } from "react";
import { useAdmin, ROLES } from "../../context/AdminContext";

const INITIAL_TEAM = [
  { id: 1, name: "Prashant Pokharel", email: "prashant@foodiecorner.np", roleKey: "SUPER_ADMIN" },
  { id: 2, name: "Suman Adhikari", email: "suman.support@foodiecorner.np", roleKey: "SUPPORT_AGENT" },
  { id: 3, name: "Nisha Karki", email: "nisha.finance@foodiecorner.np", roleKey: "FINANCE_ADMIN" },
  { id: 4, name: "Binod Banskota", email: "binod.ops@foodiecorner.np", roleKey: "OPS_MANAGER" }
];

function TeamManagement() {
  const { auditLogs } = useAdmin();
  const [team, setTeam] = useState(INITIAL_TEAM);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleKey, setRoleKey] = useState("SUPPORT_AGENT");

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setTeam([...team, { id: Date.now(), name, email, roleKey }]);
    setName("");
    setEmail("");
  };

  const handleRemoveMember = (id) => {
    setTeam(team.filter((m) => m.id !== id));
  };

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
          🔑 Admin Roles & Sub-Admin Permissions
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Manage sub-admin team members and role-based feature access privileges.
        </p>
      </div>

      {/* Add New Team Member Card */}
      <div className="ap-table-card" style={{ padding: "20px", marginBottom: "24px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", margin: "0 0 12px 0" }}>
          ➕ Add Sub-Admin Team Member
        </h3>

        <form onSubmit={handleAddMember} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: "12px", alignItems: "end" }}>
          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Full Name</label>
            <input
              type="text"
              placeholder="e.g. Ramesh Giri"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Work Email</label>
            <input
              type="email"
              placeholder="ramesh@foodiecorner.np"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Role Permission</label>
            <select
              value={roleKey}
              onChange={(e) => setRoleKey(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            >
              {Object.keys(ROLES).map((rk) => (
                <option key={rk} value={rk}>{ROLES[rk].label}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            style={{ background: "#16a34a", color: "#ffffff", border: "none", borderRadius: "8px", padding: "10px 16px", fontWeight: "800", cursor: "pointer" }}
          >
            Add Team Member
          </button>
        </form>
      </div>

      {/* Team Table */}
      <div className="ap-table-card" style={{ marginBottom: "24px" }}>
        <table className="ap-table">
          <thead>
            <tr>
              <th>Team Member</th>
              <th>Email</th>
              <th>Assigned Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {team.map((m) => (
              <tr key={m.id}>
                <td><strong>{m.name}</strong></td>
                <td>{m.email}</td>
                <td>
                  <span className="ap-badge ap-badge-investigating">
                    {ROLES[m.roleKey]?.label || m.roleKey}
                  </span>
                </td>
                <td>
                  {m.roleKey !== "SUPER_ADMIN" && (
                    <button
                      onClick={() => handleRemoveMember(m.id)}
                      style={{ background: "#fef2f2", border: "1px solid #fca5a5", color: "#dc2626", borderRadius: "6px", padding: "4px 8px", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}
                    >
                      Remove Access
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Audit Log Table */}
      <div className="ap-table-card">
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", fontWeight: "800", fontSize: "14px" }}>
          📜 Platform Audit Trail (Immutable Action Log)
        </div>
        <table className="ap-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Admin Name</th>
              <th>Action Type</th>
              <th>Target Entity</th>
              <th>Reason / Note</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log, idx) => (
              <tr key={idx}>
                <td><code>{log.timestamp}</code></td>
                <td><strong>{log.adminName}</strong></td>
                <td>
                  <span style={{ background: "#f1f5f9", padding: "2px 6px", borderRadius: "4px", fontWeight: "700", fontSize: "11px" }}>
                    {log.action}
                  </span>
                </td>
                <td>{log.target}</td>
                <td style={{ color: "#475569" }}>"{log.reason}"</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TeamManagement;
