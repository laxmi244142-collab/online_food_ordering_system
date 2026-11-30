import React, { useState, useEffect } from "react";

function KitchenOrderCard({ order, onOpenAcceptModal, onOpenRejectModal, onMarkReady, onSimulatePickup, onClickCard }) {
  const [minsAgo, setMinsAgo] = useState(0);
  const [prepSecondsLeft, setPrepSecondsLeft] = useState(0);

  // Time since received calculation
  useEffect(() => {
    const calcTime = () => {
      const diffMs = Date.now() - new Date(order.receivedAt).getTime();
      setMinsAgo(Math.floor(diffMs / 60000));
    };
    calcTime();
    const interval = setInterval(calcTime, 30000);
    return () => clearInterval(interval);
  }, [order.receivedAt]);

  // Live Prep Countdown for PREPARING status
  useEffect(() => {
    if (order.status === "PREPARING" && order.prepTimeMinutes && order.acceptedAt) {
      const acceptedMs = new Date(order.acceptedAt).getTime();
      const targetMs = acceptedMs + order.prepTimeMinutes * 60 * 1000;

      const updatePrepTimer = () => {
        const remaining = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
        setPrepSecondsLeft(remaining);
      };

      updatePrepTimer();
      const timer = setInterval(updatePrepTimer, 1000);
      return () => clearInterval(timer);
    }
  }, [order.status, order.prepTimeMinutes, order.acceptedAt]);

  const isNew = order.status === "NEW";
  const isAgingAlert = isNew && minsAgo >= 5;

  const formatPrepTimeLeft = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div
      className={`kd-order-card ${isNew ? "new-highlight" : ""} ${isAgingAlert ? "aging-alert" : ""}`}
    >
      {/* Aging Alert Banner */}
      {isAgingAlert && (
        <div style={{ background: "#ef4444", color: "#ffffff", padding: "4px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "800", textAlign: "center", marginBottom: "8px", textTransform: "uppercase" }}>
          ⚠️ AGING ALERT: Unaccepted for {minsAgo} mins!
        </div>
      )}

      {/* Card Header */}
      <div className="kd-card-top">
        <div>
          <span className="kd-order-number">{order.orderNumber}</span>
          <div className="kd-time-ago">
            <span>⏱️</span> received {minsAgo === 0 ? "just now" : `${minsAgo}m ago`}
          </div>
        </div>

        <span className={`kd-payment-mode ${order.paymentMode === "COD" ? "kd-payment-cod" : "kd-payment-prepaid"}`}>
          {order.paymentMode === "COD" ? "💵 COD" : "💳 PREPAID"}
        </span>
      </div>

      {/* Customer Row */}
      <div className="kd-customer-row">
        <span className="kd-customer-name">👤 {order.customer.firstName} {order.customer.lastInitial}</span>
        <span style={{ fontSize: "13px", fontWeight: "800", color: "#0f172a" }}>Rs. {order.totalAmount}</span>
      </div>

      {/* Items Summary */}
      <div className="kd-items-list" onClick={() => onClickCard(order)} style={{ cursor: "pointer" }}>
        {order.items.map((item, idx) => (
          <div key={idx} className="kd-item-row">
            <div>
              <span className="kd-item-qty">{item.qty}x</span>
              <span style={{ fontWeight: "600" }}>{item.name}</span>
              {item.instructions && (
                <span className="kd-item-instruction">📝 "{item.instructions}"</span>
              )}
            </div>
            <span style={{ color: "#64748b", fontSize: "12px" }}>Rs. {item.price * item.qty}</span>
          </div>
        ))}
      </div>

      {/* Live Prep Timer for PREPARING */}
      {order.status === "PREPARING" && (
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", padding: "8px 12px", borderRadius: "8px", marginBottom: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "12px", fontWeight: "700", color: "#1d4ed8" }}>🍳 Kitchen Prep Timer</span>
          <span style={{ fontSize: "16px", fontWeight: "800", color: "#1e40af", fontFamily: "monospace" }}>
            {formatPrepTimeLeft(prepSecondsLeft)}
          </span>
        </div>
      )}

      {/* Rider Info for READY */}
      {order.status === "READY" && order.rider && (
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "8px 12px", borderRadius: "8px", marginBottom: "12px", fontSize: "12px", color: "#15803d" }}>
          <strong>🛵 Assigned Rider:</strong> {order.rider.name} ({order.rider.status})
        </div>
      )}

      {/* Cancel Reason for CANCELLED */}
      {order.status === "CANCELLED" && (
        <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", padding: "8px 12px", borderRadius: "8px", marginBottom: "12px", fontSize: "12px", color: "#b91c1c" }}>
          <strong>Reason:</strong> {order.cancelReason}
        </div>
      )}

      {/* Actions Bar */}
      <div className="kd-card-actions">
        {order.status === "NEW" && (
          <>
            <button className="kd-btn-reject" onClick={() => onOpenRejectModal(order)}>
              ✕ Reject
            </button>
            <button className="kd-btn-accept" onClick={() => onOpenAcceptModal(order)}>
              ✓ Accept & Set Prep
            </button>
          </>
        )}

        {order.status === "PREPARING" && (
          <button className="kd-btn-ready" onClick={() => onMarkReady(order.id)}>
            🔔 Mark as Ready for Pickup
          </button>
        )}

        {order.status === "READY" && (
          <button
            className="kd-btn-ready"
            style={{ background: "#059669" }}
            onClick={() => onSimulatePickup(order.id)}
          >
            🛵 Complete Rider Handover
          </button>
        )}

        <button
          onClick={() => onClickCard(order)}
          style={{
            background: "#f1f5f9",
            border: "1px solid #cbd5e1",
            borderRadius: "10px",
            padding: "10px 14px",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer",
            color: "#334155"
          }}
        >
          Details ➔
        </button>
      </div>
    </div>
  );
}

export default KitchenOrderCard;
