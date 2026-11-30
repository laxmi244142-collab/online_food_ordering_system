import React, { useState } from "react";
import { useKitchenOrders } from "../../context/KitchenOrderContext";

function CustomerRequestsPanel() {
  const { customerRequests, handleCustomerRequest } = useKitchenOrders();
  const [responseNotes, setResponseNotes] = useState({});

  const pendingRequests = customerRequests.filter((r) => r.status === "PENDING");
  const historyRequests = customerRequests.filter((r) => r.status !== "PENDING");

  const handleAction = (reqId, action) => {
    const note = responseNotes[reqId] || "";
    handleCustomerRequest(reqId, action, note);
  };

  return (
    <div>
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
          🛎️ Customer Requests & Special Instructions
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Manage real-time cancellation requests, food modifications, and customer status updates.
        </p>
      </div>

      {/* Pending Actionable Requests */}
      <div style={{ marginBottom: "30px" }}>
        <h3 style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
          ⚡ Action Required ({pendingRequests.length})
        </h3>

        {pendingRequests.length === 0 ? (
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "30px", textAlign: "center", color: "#64748b" }}>
            <span style={{ fontSize: "32px", display: "block", marginBottom: "8px" }}>✅</span>
            <strong>No pending customer requests</strong>
            <p style={{ fontSize: "12px", margin: "4px 0 0 0" }}>All customer instructions have been addressed.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                style={{
                  background: "#ffffff",
                  border: req.type === "CANCELLATION" ? "2px solid #ef4444" : "2px solid #3b82f6",
                  borderRadius: "14px",
                  padding: "16px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span
                      style={{
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontSize: "11px",
                        fontWeight: "800",
                        background: req.type === "CANCELLATION" ? "#fee2e2" : "#dbeafe",
                        color: req.type === "CANCELLATION" ? "#b91c1c" : "#1d4ed8"
                      }}
                    >
                      {req.type === "CANCELLATION" ? "🚨 CANCELLATION REQUEST" : "📝 MODIFICATION REQUEST"}
                    </span>
                    <strong style={{ fontSize: "14px", color: "#0f172a" }}>Order {req.orderNumber}</strong>
                  </div>

                  <span style={{ fontSize: "12px", color: "#64748b" }}>
                    {new Date(req.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", fontSize: "13px", color: "#1e293b", margin: "10px 0" }}>
                  "{req.message}"
                </div>

                <div style={{ marginTop: "12px" }}>
                  <input
                    type="text"
                    placeholder="Optional response note to customer..."
                    value={responseNotes[req.id] || ""}
                    onChange={(e) => setResponseNotes({ ...responseNotes, [req.id]: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12px",
                      marginBottom: "10px"
                    }}
                  />

                  <div style={{ display: "flex", gap: "10px" }}>
                    {req.type === "CANCELLATION" ? (
                      <>
                        <button
                          onClick={() => handleAction(req.id, "DENIED")}
                          style={{
                            flex: 1,
                            background: "#f1f5f9",
                            border: "1px solid #cbd5e1",
                            borderRadius: "8px",
                            padding: "10px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor: "pointer"
                          }}
                        >
                          Deny Cancellation
                        </button>
                        <button
                          onClick={() => handleAction(req.id, "APPROVED")}
                          style={{
                            flex: 1,
                            background: "#dc2626",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "8px",
                            padding: "10px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor: "pointer"
                          }}
                        >
                          Approve Cancellation
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleAction(req.id, "ACKNOWLEDGED")}
                        style={{
                          width: "100%",
                          background: "#0284c7",
                          color: "#ffffff",
                          border: "none",
                          borderRadius: "8px",
                          padding: "10px",
                          fontSize: "13px",
                          fontWeight: "700",
                          cursor: "pointer"
                        }}
                      >
                        ✓ Acknowledge & Update Kitchen Staff
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Processed Request History */}
      {historyRequests.length > 0 && (
        <div>
          <h3 style={{ fontSize: "14px", fontWeight: "800", color: "#64748b", marginBottom: "12px", textTransform: "uppercase" }}>
            Processed Request History ({historyRequests.length})
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {historyRequests.map((req) => (
              <div key={req.id} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px", fontSize: "13px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <strong>Order {req.orderNumber} ({req.type})</strong>
                  <span style={{ fontWeight: "800", color: req.status === "APPROVED" ? "#16a34a" : req.status === "DENIED" ? "#dc2626" : "#0284c7" }}>
                    {req.status}
                  </span>
                </div>
                <div style={{ color: "#64748b", fontSize: "12px" }}>"{req.message}"</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerRequestsPanel;
