import React from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";

function NewOrderScreen() {
  const { order, secondsRemaining, acceptOrder, rejectOrder } = useRiderOrder();

  if (!order) return null;

  return (
    <div className="rf-new-order-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ background: "#dbeafe", color: "#1e40af", fontWeight: "700", fontSize: "12px", padding: "4px 10px", borderRadius: "8px" }}>
          ⚡ NEW ORDER ASSIGNED
        </span>
        <span style={{ fontSize: "12px", color: "#64748b", fontWeight: "600" }}>
          {order.orderId}
        </span>
      </div>

      {/* Countdown Timer */}
      <div className="rf-timer-wrapper">
        <div className="rf-timer-circle">{secondsRemaining}s</div>
        <div className="rf-timer-label">Auto-rejects in {secondsRemaining} seconds</div>
      </div>

      {/* Earnings Banner */}
      <div className="rf-earnings-banner">
        <div>
          <div className="rf-earnings-label">Estimated Delivery Earnings</div>
          <div className="rf-earnings-amount">Rs. {order.estimatedEarnings.total}</div>
        </div>
        <span style={{ fontSize: "28px" }}>💰</span>
      </div>

      {/* Details Grid */}
      <div className="rf-details-grid">
        <div className="rf-detail-box">
          <div className="rf-detail-box-title">Pickup Restaurant</div>
          <div className="rf-detail-box-value">{order.restaurant.name}</div>
        </div>

        <div className="rf-detail-box">
          <div className="rf-detail-box-title">Restaurant Distance</div>
          <div className="rf-detail-box-value">📍 {order.restaurant.distance}</div>
        </div>

        <div className="rf-detail-box">
          <div className="rf-detail-box-title">Total Trip Distance</div>
          <div className="rf-detail-box-value">🛵 {order.tripDistance}</div>
        </div>

        <div className="rf-detail-box">
          <div className="rf-detail-box-title">Payment Mode</div>
          <div
            className="rf-detail-box-value"
            style={{ color: order.paymentMode === "COD" ? "#c2410c" : "#15803d" }}
          >
            {order.paymentMode === "COD" ? `💵 COD (Rs ${order.amountToCollect})` : "💳 Prepaid"}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="rf-btn-group-row">
        <button className="rf-btn-reject" onClick={rejectOrder}>
          ✕ Reject
        </button>
        <button className="rf-btn-accept" onClick={acceptOrder}>
          ✓ Accept Order
        </button>
      </div>
    </div>
  );
}

export default NewOrderScreen;
