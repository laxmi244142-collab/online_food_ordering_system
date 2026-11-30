import React, { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import ActionReasonModal from "./ActionReasonModal";

function ZoneManager() {
  const { zones, toggleZoneServiceability } = useAdmin();
  const [togglingZoneId, setTogglingZoneId] = useState(null);

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
          🗺️ Logistics & Zone Management
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Monitor active rider fleets, surge multipliers, and emergency serviceability toggles per zone.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
        {zones.map((z) => {
          const isHighSurge = z.surgeMultiplier > 1.2;
          return (
            <div
              key={z.id}
              style={{
                background: "#ffffff",
                borderRadius: "16px",
                border: z.serviceable ? (isHighSurge ? "2px solid #f59e0b" : "1px solid #e2e8f0") : "2px solid #ef4444",
                padding: "20px",
                boxShadow: "0 4px 14px rgba(0,0,0,0.02)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
                  {z.name}
                </h3>
                <span className={`ap-badge ${z.serviceable ? "ap-badge-active" : "ap-badge-suspended"}`}>
                  {z.serviceable ? "Active" : "Unserviceable"}
                </span>
              </div>

              <div style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", margin: "12px 0", fontSize: "13px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span>Online Fleet:</span>
                  <strong>🛵 {z.activeRiders} Riders</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span>Pending Orders:</span>
                  <strong>📦 {z.pendingOrders} Orders</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Surge Pricing:</span>
                  <strong style={{ color: isHighSurge ? "#d97706" : "#16a34a" }}>
                    ⚡ {z.surgeMultiplier}x Multiplier
                  </strong>
                </div>
              </div>

              <button
                onClick={() => setTogglingZoneId(z.id)}
                style={{
                  width: "100%",
                  background: z.serviceable ? "#dc2626" : "#16a34a",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px",
                  fontSize: "13px",
                  fontWeight: "800",
                  cursor: "pointer"
                }}
              >
                {z.serviceable ? "🚫 Block Zone (Mark Unserviceable)" : "✓ Re-enable Zone Delivery"}
              </button>
            </div>
          );
        })}
      </div>

      <ActionReasonModal
        isOpen={Boolean(togglingZoneId)}
        title="Toggle Zone Delivery Serviceability"
        promptText="Specify operational reason (e.g. heavy monsoon rain, local strike, severe rider shortage)."
        actionButtonText="Confirm Zone Status Update"
        onConfirm={(reason) => toggleZoneServiceability(togglingZoneId, reason)}
        onClose={() => setTogglingZoneId(null)}
      />
    </div>
  );
}

export default ZoneManager;
