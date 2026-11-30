import React from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";

function RiderIdleScreen() {
  const { triggerNewOrder, lastAutoRejected } = useRiderOrder();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        textAlign: "center",
        padding: "20px 10px"
      }}
    >
      <div
        style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "#dbeafe",
          color: "#2563eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "40px",
          marginBottom: "16px",
          boxShadow: "0 4px 16px rgba(37, 99, 235, 0.2)"
        }}
      >
        🛵
      </div>

      <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 6px 0" }}>
        Rider is Online & Active
      </h2>
      <p style={{ fontSize: "13px", color: "#64748b", maxWidth: "280px", margin: "0 0 24px 0" }}>
        Waiting for next delivery dispatch nearby Kathmandu/Lalitpur region...
      </p>

      {lastAutoRejected && (
        <div
          style={{
            background: "#fef2f2",
            border: "1px solid #fca5a5",
            color: "#dc2626",
            padding: "10px 14px",
            borderRadius: "10px",
            fontSize: "12px",
            marginBottom: "20px",
            fontWeight: "600"
          }}
        >
          ⏱️ Previous request auto-rejected (15s timer expired)
        </div>
      )}

      {/* Simulator Controls */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "16px",
          padding: "16px",
          width: "100%",
          boxShadow: "0 2px 10px rgba(0, 0, 0, 0.04)"
        }}
      >
        <div style={{ fontSize: "12px", fontWeight: "800", color: "#475569", textTransform: "uppercase", marginBottom: "12px" }}>
          ⚡ Dispatch Order Simulator
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <button
            onClick={() => triggerNewOrder("COD")}
            style={{
              background: "#ea580c",
              color: "#ffffff",
              border: "none",
              borderRadius: "12px",
              padding: "12px",
              fontSize: "14px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(234, 88, 12, 0.3)"
            }}
          >
            <span>💵</span> Dispatch COD Order (Rs 486)
          </button>

          <button
            onClick={() => triggerNewOrder("PREPAID")}
            style={{
              background: "#059669",
              color: "#ffffff",
              border: "none",
              borderRadius: "12px",
              padding: "12px",
              fontSize: "14px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)"
            }}
          >
            <span>💳</span> Dispatch Prepaid Order (Rs 0)
          </button>
        </div>
      </div>
    </div>
  );
}

export default RiderIdleScreen;
