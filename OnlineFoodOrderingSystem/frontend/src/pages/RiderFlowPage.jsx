import React from "react";
import { RiderOrderProvider, useRiderOrder } from "../context/RiderOrderContext";
import RiderMobileFrame from "../components/rider/RiderMobileFrame";

function StateInspectorPanel() {
  const { status, walletBalance, order, triggerNewOrder } = useRiderOrder();

  return (
    <div
      style={{
        background: "#0f172a",
        color: "#e2e8f0",
        borderRadius: "20px",
        padding: "20px",
        fontFamily: "monospace",
        fontSize: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        border: "1px solid #334155"
      }}
    >
      <div style={{ fontSize: "14px", fontWeight: "bold", color: "#38bdf8", marginBottom: "12px", borderBottom: "1px solid #334155", paddingBottom: "6px" }}>
        🧠 Active State & API Inspector
      </div>

      <div style={{ marginBottom: "10px" }}>
        <span style={{ color: "#94a3b8" }}>Order Status: </span>
        <span style={{ color: "#f59e0b", fontWeight: "bold" }}>{status}</span>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <span style={{ color: "#94a3b8" }}>Wallet Balance: </span>
        <span style={{ color: "#4ade80", fontWeight: "bold" }}>Rs. {walletBalance}</span>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <span style={{ color: "#94a3b8" }}>Customer Data in State: </span>
        {order?.customer ? (
          <span style={{ color: "#4ade80", fontWeight: "bold" }}>
            LOADED (Name: {order.customer.name})
          </span>
        ) : (
          <span style={{ color: "#ef4444", fontWeight: "bold" }}>
            NULL (Gated Security Active)
          </span>
        )}
      </div>

      <div style={{ marginTop: "16px", borderTop: "1px solid #334155", paddingTop: "12px" }}>
        <div style={{ color: "#38bdf8", fontWeight: "bold", marginBottom: "6px" }}>🔌 API Hook Markers:</div>
        <div style={{ color: "#94a3b8", lineHeight: "1.5" }}>
          • <code>fetchOrderDetails()</code>: Called on dispatch<br />
          • <code>updateOrderStatus()</code>: Status machine transitions<br />
          • <code>fetchCustomerInfo()</code>: Gated until Pickup marked<br />
          • <code>submitOTP()</code>: 4-digit validation<br />
          • <code>updateWallet()</code>: Adds Rs. {order?.estimatedEarnings?.total || 0}
        </div>
      </div>

      <div style={{ marginTop: "16px", borderTop: "1px solid #334155", paddingTop: "12px" }}>
        <div style={{ color: "#38bdf8", fontWeight: "bold", marginBottom: "8px" }}>⚡ Quick Test Triggers:</div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            onClick={() => triggerNewOrder("COD")}
            style={{
              background: "#ea580c",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "11px"
            }}
          >
            Simulate COD Order
          </button>
          <button
            onClick={() => triggerNewOrder("PREPAID")}
            style={{
              background: "#059669",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "11px"
            }}
          >
            Simulate Prepaid Order
          </button>
        </div>
      </div>
    </div>
  );
}

function RiderFlowContent() {
  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px 10px" }}>
      {/* Page Header */}
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a", margin: "0 0 6px 0" }}>
          🛵 Rider Delivery Flow Prototype
        </h1>
        <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
          Interactive 4-Screen Mobile App Experience with Data Security Gating & Wallet Tracking
        </p>
      </div>

      {/* Main Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "30px",
          justifyContent: "center",
          alignItems: "start"
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <RiderMobileFrame />
        </div>

        <StateInspectorPanel />
      </div>
    </div>
  );
}

function RiderFlowPage() {
  return (
    <RiderOrderProvider>
      <RiderFlowContent />
    </RiderOrderProvider>
  );
}

export default RiderFlowPage;
