import React, { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import ActionReasonModal from "./ActionReasonModal";

function RiderManagement() {
  const { riders, approveRiderKYC, suspendRider } = useAdmin();

  const [selectedRider, setSelectedRider] = useState(null);
  const [suspendingRiderId, setSuspendingRiderId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const pendingKYCQueue = riders.filter((r) => r.status === "Pending KYC");

  const filteredRiders = riders.filter((r) => {
    if (searchTerm && !r.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      {/* KYC Queue Alert Banner */}
      {pendingKYCQueue.length > 0 && (
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "14px", padding: "16px", marginBottom: "20px" }}>
          <div style={{ fontSize: "14px", fontWeight: "800", color: "#1d4ed8", marginBottom: "8px" }}>
            📑 Rider KYC Documents Pending Approval ({pendingKYCQueue.length})
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {pendingKYCQueue.map((r) => (
              <div key={r.id} style={{ background: "#ffffff", padding: "12px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid #cbd5e1" }}>
                <div>
                  <strong>{r.name}</strong> ({r.zone}) — DL: <code>{r.kyc.license}</code> | RC: <code>{r.kyc.rc}</code> | Aadhaar: <code>{r.kyc.aadhaar}</code>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => setSuspendingRiderId(r.id)}
                    style={{ background: "#fef2f2", border: "1px solid #fca5a5", color: "#dc2626", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
                  >
                    Reject KYC
                  </button>
                  <button
                    onClick={() => approveRiderKYC(r.id)}
                    style={{ background: "#16a34a", color: "#ffffff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
                  >
                    ✓ Approve KYC & Onboard
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Table Card */}
      <div className="ap-table-card">
        <div className="ap-table-toolbar">
          <input
            type="text"
            className="ap-search-input"
            placeholder="Search rider by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <table className="ap-table">
          <thead>
            <tr>
              <th>Rider Name</th>
              <th>Assigned Zone</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Total Deliveries</th>
              <th>Today's Earnings</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRiders.map((r) => (
              <tr key={r.id}>
                <td><strong>{r.name}</strong></td>
                <td>{r.zone}</td>
                <td>
                  <span className={`ap-badge ${r.status === "Active" ? "ap-badge-active" : r.status === "Pending KYC" ? "ap-badge-pending" : "ap-badge-suspended"}`}>
                    {r.status}
                  </span>
                </td>
                <td>{r.rating > 0 ? `${r.rating} ⭐` : "New"}</td>
                <td>{r.totalDeliveries}</td>
                <td>Rs. {r.earningsToday}</td>
                <td>
                  <button
                    onClick={() => setSelectedRider(r)}
                    style={{ background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "6px", padding: "4px 10px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Drawer */}
      {selectedRider && (
        <div className="ap-drawer-overlay" onClick={() => setSelectedRider(null)}>
          <div className="ap-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                {selectedRider.name}
              </h2>
              <button onClick={() => setSelectedRider(null)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#64748b" }}>
                ✕
              </button>
            </div>

            <div style={{ marginBottom: "16px", background: "#f8fafc", padding: "12px", borderRadius: "10px" }}>
              <div><strong>Status:</strong> {selectedRider.status}</div>
              <div><strong>Zone:</strong> {selectedRider.zone}</div>
              <div><strong>Total Deliveries:</strong> {selectedRider.totalDeliveries}</div>
            </div>

            {/* KYC Docs */}
            <div style={{ marginBottom: "16px" }}>
              <h4 style={{ fontSize: "13px", fontWeight: "800", color: "#475569", textTransform: "uppercase" }}>KYC Document Details</h4>
              <div style={{ fontSize: "12px", background: "#ffffff", border: "1px solid #e2e8f0", padding: "10px", borderRadius: "8px" }}>
                <div>• Driving License: <code>{selectedRider.kyc.license}</code></div>
                <div>• Vehicle RC: <code>{selectedRider.kyc.rc}</code></div>
                <div>• Aadhaar Number: <code>{selectedRider.kyc.aadhaar}</code></div>
              </div>
            </div>

            {/* Flag Log History */}
            <div style={{ marginBottom: "20px" }}>
              <h4 style={{ fontSize: "13px", fontWeight: "800", color: "#475569", textTransform: "uppercase" }}>Flag Log History ({selectedRider.flagsLog.length})</h4>
              {selectedRider.flagsLog.length === 0 ? (
                <div style={{ fontSize: "12px", color: "#64748b" }}>Clean history — No flags recorded.</div>
              ) : (
                selectedRider.flagsLog.map((flg, idx) => (
                  <div key={idx} style={{ background: "#fef2f2", color: "#b91c1c", padding: "8px 12px", borderRadius: "6px", fontSize: "12px", marginBottom: "6px" }}>
                    <strong>{flg.date}:</strong> {flg.note}
                  </div>
                ))
              )}
            </div>

            {/* Action */}
            {selectedRider.status === "Active" && (
              <button
                onClick={() => setSuspendingRiderId(selectedRider.id)}
                style={{ width: "100%", background: "#dc2626", color: "#ffffff", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "700", cursor: "pointer" }}
              >
                🚫 Suspend Rider Account
              </button>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <ActionReasonModal
        isOpen={Boolean(suspendingRiderId)}
        title="Suspend Rider Account"
        promptText="Mandatory reason required (e.g. cash discrepancy, late delivery complaints)."
        actionButtonText="Confirm Rider Suspension"
        onConfirm={(reason) => suspendRider(suspendingRiderId, reason)}
        onClose={() => setSuspendingRiderId(null)}
      />
    </div>
  );
}

export default RiderManagement;
