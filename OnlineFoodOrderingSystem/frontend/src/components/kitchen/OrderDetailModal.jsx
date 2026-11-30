import React from "react";

function OrderDetailModal({ isOpen, order, onClose }) {
  if (!isOpen || !order) return null;

  const formatDate = (isoString) => {
    if (!isoString) return "Pending";
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTimelineStepStatus = (stepName) => {
    const statuses = ["NEW", "PREPARING", "READY", "PICKED_UP", "DELIVERED"];
    const currentIdx = statuses.indexOf(order.status);
    const stepIdx = statuses.indexOf(stepName);

    if (order.status === "CANCELLED") return "cancelled";
    if (stepIdx <= currentIdx) return "completed";
    return "upcoming";
  };

  return (
    <div className="kd-modal-backdrop" onClick={onClose}>
      <div
        className="kd-modal-card"
        style={{ maxWidth: "620px", maxHeight: "90vh", overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid #e2e8f0", paddingBottom: "12px" }}>
          <div>
            <span style={{ fontSize: "12px", color: "#64748b", fontWeight: "700" }}>ORDER DETAILS</span>
            <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "2px 0 0 0" }}>
              {order.orderNumber}
            </h2>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "22px", cursor: "pointer", color: "#64748b" }}>
            ✕
          </button>
        </div>

        {/* Customer & Payment Badge */}
        <div style={{ background: "#f8fafc", padding: "12px 16px", borderRadius: "12px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
              Customer (Masked PII)
            </div>
            <div style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a" }}>
              👤 {order.customer.firstName} {order.customer.lastInitial}
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <span className={`kd-payment-mode ${order.paymentMode === "COD" ? "kd-payment-cod" : "kd-payment-prepaid"}`}>
              {order.paymentMode === "COD" ? `💵 COD (Rs. ${order.totalAmount})` : "💳 Prepaid"}
            </span>
          </div>
        </div>

        {/* Timeline Progress */}
        <div style={{ marginBottom: "20px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px" }}>
          <div style={{ fontSize: "12px", fontWeight: "800", color: "#475569", textTransform: "uppercase", marginBottom: "12px" }}>
            🕒 Order Status Timeline
          </div>

          {order.status === "CANCELLED" ? (
            <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", color: "#b91c1c", padding: "10px 14px", borderRadius: "8px", fontSize: "13px" }}>
              <strong>🚫 Order Cancelled:</strong> {order.cancelReason} {order.customCancelReason && `(${order.customCancelReason})`}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "6px", textAlign: "center" }}>
              {[
                { key: "NEW", label: "Placed", time: order.receivedAt },
                { key: "PREPARING", label: "Accepted", time: order.acceptedAt },
                { key: "READY", label: "Ready", time: order.readyAt },
                { key: "PICKED_UP", label: "Picked Up", time: order.pickedUpAt },
                { key: "DELIVERED", label: "Delivered", time: order.deliveredAt }
              ].map((step) => {
                const statusType = getTimelineStepStatus(step.key);
                return (
                  <div key={step.key}>
                    <div
                      style={{
                        height: "6px",
                        borderRadius: "3px",
                        background: statusType === "completed" ? "#16a34a" : "#e2e8f0",
                        marginBottom: "6px"
                      }}
                    />
                    <div style={{ fontSize: "11px", fontWeight: "700", color: statusType === "completed" ? "#16a34a" : "#64748b" }}>
                      {step.label}
                    </div>
                    <div style={{ fontSize: "10px", color: "#94a3b8" }}>{formatDate(step.time)}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Item List with Special Instructions */}
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "13px", fontWeight: "800", color: "#0f172a", marginBottom: "10px", textTransform: "uppercase" }}>
            🍳 Ordered Items & Customizations ({order.items.length})
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {order.items.map((item, idx) => (
              <div key={idx} style={{ background: "#f8fafc", padding: "12px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a" }}>
                    <span style={{ color: "#0284c7", fontWeight: "800", marginRight: "8px" }}>{item.qty}x</span>
                    {item.name}
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#334155" }}>
                    Rs. {item.price * item.qty}
                  </div>
                </div>

                {item.instructions && (
                  <div style={{ marginTop: "6px", background: "#fff7ed", border: "1px solid #fed7aa", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", color: "#c2410c", fontWeight: "600" }}>
                    📝 Note: "{item.instructions}"
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Customer Delivery Notes */}
        {order.customerDeliveryNotes && (
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "10px", padding: "12px", marginBottom: "20px" }}>
            <div style={{ fontSize: "12px", fontWeight: "800", color: "#1d4ed8", textTransform: "uppercase", marginBottom: "4px" }}>
              🚚 Customer Delivery Request (Read-Only)
            </div>
            <div style={{ fontSize: "13px", color: "#1e40af" }}>
              "{order.customerDeliveryNotes}"
            </div>
          </div>
        )}

        {/* Financial Payout Breakdown */}
        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px" }}>
          <div style={{ fontSize: "13px", fontWeight: "800", color: "#0f172a", marginBottom: "10px", textTransform: "uppercase" }}>
            💵 Payout & Commission Breakdown
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748b", marginBottom: "6px" }}>
            <span>Item Subtotal</span>
            <span>Rs. {order.paymentBreakdown.itemTotal}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748b", marginBottom: "6px" }}>
            <span>Packaging Fee</span>
            <span>Rs. {order.paymentBreakdown.packagingFee}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748b", marginBottom: "6px" }}>
            <span>Taxes & Service Charges</span>
            <span>Rs. {order.paymentBreakdown.taxes}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#dc2626", marginBottom: "8px" }}>
            <span>Platform Commission (10%)</span>
            <span>- Rs. {order.paymentBreakdown.platformCommission}</span>
          </div>

          <div style={{ borderTop: "1px solid #cbd5e1", paddingTop: "8px", display: "flex", justifyContent: "space-between", fontSize: "15px", fontWeight: "800", color: "#16a34a" }}>
            <span>Restaurant Net Payout</span>
            <span>Rs. {order.paymentBreakdown.netPayout}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetailModal;
