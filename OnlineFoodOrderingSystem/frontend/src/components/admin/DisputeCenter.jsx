import React, { useState } from "react";
import { useAdmin } from "../../context/AdminContext";

function DisputeCenter() {
  const { disputes, resolveDispute } = useAdmin();
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [actionType, setActionType] = useState("Full Refund");
  const [noteText, setNoteText] = useState("");

  const handleResolve = (e) => {
    e.preventDefault();
    if (!selectedDispute || !noteText.trim()) return;
    resolveDispute(selectedDispute.id, actionType, noteText);
    setNoteText("");
    setSelectedDispute(null);
  };

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
          ⚖️ Order & Dispute Resolution Center
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Investigate customer claims, restaurant packing logs, rider proofs, and issue binding resolutions.
        </p>
      </div>

      <div className="ap-table-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th>Dispute ID</th>
              <th>Order ID</th>
              <th>Dispute Type</th>
              <th>Customer</th>
              <th>Restaurant</th>
              <th>Disputed Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {disputes.map((d) => (
              <tr key={d.id}>
                <td><strong>{d.id}</strong></td>
                <td>{d.orderId}</td>
                <td>
                  <span style={{ color: "#dc2626", fontWeight: "700" }}>{d.type}</span>
                </td>
                <td>{d.customerName}</td>
                <td>{d.restaurantName}</td>
                <td>Rs. {d.amountDisputed}</td>
                <td>
                  <span className={`ap-badge ${d.status === "Open" ? "ap-badge-pending" : d.status === "Investigating" ? "ap-badge-investigating" : "ap-badge-active"}`}>
                    {d.status}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => setSelectedDispute(d)}
                    style={{ background: "#0284c7", color: "#ffffff", border: "none", borderRadius: "6px", padding: "4px 10px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
                  >
                    Investigate & Resolve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dispute Resolution Drawer */}
      {selectedDispute && (
        <div className="ap-drawer-overlay" onClick={() => setSelectedDispute(null)}>
          <div className="ap-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div>
                <span style={{ fontSize: "12px", color: "#dc2626", fontWeight: "800" }}>DISPUTE INVESTIGATION</span>
                <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                  {selectedDispute.id} ({selectedDispute.orderId})
                </h2>
              </div>
              <button onClick={() => setSelectedDispute(null)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer", color: "#64748b" }}>
                ✕
              </button>
            </div>

            {/* Evidence & Logs Grid */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "10px", padding: "12px" }}>
                <div style={{ fontSize: "12px", fontWeight: "800", color: "#991b1b" }}>👤 Customer Claim:</div>
                <div style={{ fontSize: "13px", color: "#7f1d1d", marginTop: "2px" }}>"{selectedDispute.customerClaim}"</div>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "12px" }}>
                <div style={{ fontSize: "12px", fontWeight: "800", color: "#475569" }}>🍳 Restaurant Log:</div>
                <div style={{ fontSize: "13px", color: "#334155", marginTop: "2px" }}>"{selectedDispute.restaurantResponse}"</div>
              </div>

              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "12px" }}>
                <div style={{ fontSize: "12px", fontWeight: "800", color: "#16a34a" }}>🛵 Rider Delivery Proof:</div>
                <div style={{ fontSize: "13px", color: "#15803d", marginTop: "2px" }}>"{selectedDispute.riderProof}"</div>
              </div>
            </div>

            {/* Resolution Form */}
            {selectedDispute.status !== "Resolved" ? (
              <form onSubmit={handleResolve} style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "12px", padding: "16px" }}>
                <h4 style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a", margin: "0 0 10px 0" }}>
                  Issue Binding Resolution
                </h4>

                <div style={{ marginBottom: "12px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569", display: "block", marginBottom: "4px" }}>
                    Resolution Action:
                  </label>
                  <select
                    value={actionType}
                    onChange={(e) => setActionType(e.target.value)}
                    style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  >
                    <option value="Full Refund">Issue Full Refund (Rs {selectedDispute.amountDisputed})</option>
                    <option value="Partial Refund">Issue Partial Refund (50%)</option>
                    <option value="Reject Claim">Reject Customer Claim (No Refund)</option>
                    <option value="Escalate">Escalate to Senior Legal/Ops Team</option>
                  </select>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569", display: "block", marginBottom: "4px" }}>
                    Mandatory Resolution Note (Logged to Audit Trail):
                  </label>
                  <textarea
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="e.g. Verified kitchen packing photo vs customer photo claim..."
                    style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "12px" }}
                  />
                </div>

                <button
                  type="submit"
                  style={{ width: "100%", background: "#16a34a", color: "#ffffff", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "800", cursor: "pointer" }}
                >
                  Submit Final Resolution
                </button>
              </form>
            ) : (
              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "14px", borderRadius: "10px", color: "#15803d", fontSize: "13px" }}>
                <strong>✅ Immutable Resolution Recorded:</strong> {selectedDispute.resolutionNote}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default DisputeCenter;
