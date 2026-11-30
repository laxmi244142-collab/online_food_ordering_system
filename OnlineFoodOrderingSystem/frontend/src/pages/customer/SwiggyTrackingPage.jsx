import React from "react";
import { useCustomer } from "../../context/CustomerContext";
import LiveMapTracker from "../../components/customer/LiveMapTracker";

function SwiggyTrackingPage({ onNavigateSupport }) {
  const { activeOrder, simulateOrderStep } = useCustomer();

  if (!activeOrder) return null;

  const steps = [
    { label: "Placed", desc: "Order sent to restaurant" },
    { label: "Accepted", desc: "Kitchen confirmed order" },
    { label: "Preparing", desc: "Food is cooking" },
    { label: "Rider Assigned", desc: "Partner assigned to order" },
    { label: "Picked Up", desc: "Food packed & collected" },
    { label: "Out for Delivery", desc: "Partner on the way" },
    { label: "Delivered", desc: "Order delivered safely" }
  ];

  return (
    <div className="sw-page-content">
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", background: "#f8fafc", padding: "16px 20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <div>
          <span style={{ background: "#dcfce7", color: "#15803d", fontSize: "11px", fontWeight: "900", padding: "3px 8px", borderRadius: "6px" }}>
            LIVE ORDER TRACKER
          </span>
          <h1 style={{ fontSize: "22px", fontWeight: "900", color: "#0f172a", margin: "4px 0 0 0" }}>
            Order {activeOrder.orderId}
          </h1>
        </div>

        <button
          onClick={simulateOrderStep}
          style={{
            background: "#ea580c",
            color: "#ffffff",
            border: "none",
            borderRadius: "10px",
            padding: "10px 16px",
            fontSize: "13px",
            fontWeight: "800",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(234, 88, 12, 0.3)"
          }}
        >
          ⚡ Simulate Delivery Step (+1)
        </button>
      </div>

      {/* 2-Column Desktop Tracking Layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "28px", alignItems: "start" }}>
        {/* Left Column: Live Map Tracker */}
        <div>
          <LiveMapTracker stepIndex={activeOrder.stepIndex} />

          {/* Assigned Rider Info Card */}
          {activeOrder.rider && (
            <div style={{ marginTop: "20px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <img src={activeOrder.rider.photo} alt={activeOrder.rider.name} style={{ width: "54px", height: "54px", borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <div style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a" }}>
                    🛵 {activeOrder.rider.name} ({activeOrder.rider.rating} ⭐)
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
                    Vehicle: {activeOrder.rider.vehicle}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <a
                  href={`tel:${activeOrder.rider.phone}`}
                  style={{ background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", fontWeight: "700", textDecoration: "none", color: "#334155" }}
                >
                  📞 Call Partner
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Status Stepper */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", boxShadow: "0 4px 14px rgba(0,0,0,0.02)" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "900", color: "#0f172a", margin: "0 0 16px 0", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
            ⏱️ Order Progress Stepper
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {steps.map((st, idx) => {
              const isCompleted = idx <= activeOrder.stepIndex;
              const isCurrent = idx === activeOrder.stepIndex;

              return (
                <div key={idx} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      background: isCompleted ? "#16a34a" : "#e2e8f0",
                      color: "#ffffff",
                      fontSize: "12px",
                      fontWeight: "bold",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0
                    }}
                  >
                    {isCompleted ? "✓" : idx + 1}
                  </div>

                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "800", color: isCurrent ? "#0284c7" : isCompleted ? "#0f172a" : "#94a3b8" }}>
                      {st.label} {isCurrent && "• (Active)"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>{st.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => onNavigateSupport()}
            style={{
              width: "100%",
              background: "#f1f5f9",
              border: "1px solid #cbd5e1",
              borderRadius: "10px",
              padding: "10px",
              fontSize: "13px",
              fontWeight: "800",
              cursor: "pointer",
              marginTop: "20px",
              color: "#334155"
            }}
          >
            ❓ Need Help with Order?
          </button>
        </div>
      </div>
    </div>
  );
}

export default SwiggyTrackingPage;
