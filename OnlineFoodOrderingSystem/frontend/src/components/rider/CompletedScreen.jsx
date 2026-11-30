import React from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";

function CompletedScreen() {
  const { order, walletBalance, goOnlineForNext } = useRiderOrder();

  if (!order) return null;

  const isCOD = order.paymentMode === "COD";

  return (
    <div className="rf-completed-card">
      {/* Animated Success Checkmark */}
      <div className="rf-success-icon-wrap">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>

      <h2 className="rf-completed-title">Delivery Completed!</h2>
      <div className="rf-completed-order-id">Order ID: {order.orderId}</div>

      {/* Earnings Breakdown Card */}
      <div className="rf-earnings-breakdown">
        <div style={{ fontWeight: "700", fontSize: "14px", color: "#0f172a", marginBottom: "10px", borderBottom: "1px solid #e2e8f0", paddingBottom: "6px" }}>
          💵 Delivery Earnings Breakdown
        </div>

        <div className="rf-breakdown-row">
          <span>Base Delivery Fee</span>
          <span>Rs. {order.estimatedEarnings.deliveryFee}</span>
        </div>

        <div className="rf-breakdown-row">
          <span>Distance / Peak Bonus</span>
          <span>Rs. {order.estimatedEarnings.peakBonus}</span>
        </div>

        <div className="rf-breakdown-row" style={{ fontWeight: "800", color: "#16a34a", fontSize: "15px", borderTop: "1px solid #cbd5e1", paddingTop: "8px", marginTop: "4px" }}>
          <span>Total Earned This Trip</span>
          <span>Rs. {order.estimatedEarnings.total}</span>
        </div>

        {/* Separate COD Cash Remittance Line */}
        {isCOD && (
          <div className="rf-breakdown-row remit-row">
            <div>
              <div>Cash Collected (COD)</div>
              <div style={{ fontSize: "11px", fontWeight: "normal", color: "#ea580c" }}>
                *To remit to platform (separate from earnings)
              </div>
            </div>
            <span style={{ fontSize: "16px", fontWeight: "800" }}>Rs. {order.amountToCollect}</span>
          </div>
        )}
      </div>

      {/* Wallet Balance Highlight Box */}
      <div className="rf-wallet-highlight-box">
        <div>
          <div style={{ fontSize: "12px", opacity: 0.8, textTransform: "uppercase" }}>
            Updated Wallet Balance
          </div>
          <div className="rf-wallet-highlight-amount">Rs. {walletBalance}</div>
        </div>
        <span style={{ fontSize: "32px" }}>👛</span>
      </div>

      {/* Go Online For Next Order Button */}
      <button className="rf-primary-bottom-btn" onClick={goOnlineForNext}>
        🛵 Go Online For Next Order
      </button>
    </div>
  );
}

export default CompletedScreen;
