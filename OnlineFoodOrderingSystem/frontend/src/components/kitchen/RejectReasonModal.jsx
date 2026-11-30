import React, { useState } from "react";

const PRESET_REASONS = [
  "Item out of stock",
  "Kitchen too busy / high order volume",
  "Restaurant closing soon",
  "Unable to fulfill delivery area",
  "Other"
];

function RejectReasonModal({ isOpen, order, onConfirm, onClose }) {
  const [selectedReason, setSelectedReason] = useState("");
  const [customText, setCustomText] = useState("");
  const [error, setError] = useState("");

  if (!isOpen || !order) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedReason) {
      setError("Please select a mandatory rejection reason.");
      return;
    }

    if (selectedReason === "Other" && !customText.trim()) {
      setError("Please type a custom explanation for 'Other'.");
      return;
    }

    const res = onConfirm(order.id, selectedReason, customText);
    if (res && !res.success) {
      setError(res.message);
    } else {
      setError("");
      setSelectedReason("");
      setCustomText("");
      onClose();
    }
  };

  return (
    <div className="kd-modal-backdrop" onClick={onClose}>
      <div className="kd-modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <h3 className="kd-modal-title" style={{ color: "#dc2626" }}>
            🚫 Reject Order {order.orderNumber}
          </h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#64748b" }}>
            ✕
          </button>
        </div>

        <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 16px" }}>
          Rejection reasons are logged for quality assurance and immediately notified to customer.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="kd-radio-group">
            {PRESET_REASONS.map((reason) => (
              <label
                key={reason}
                className="kd-radio-label"
                style={{
                  borderColor: selectedReason === reason ? "#dc2626" : "#cbd5e1",
                  background: selectedReason === reason ? "#fef2f2" : "#f8fafc"
                }}
              >
                <input
                  type="radio"
                  name="rejectReason"
                  value={reason}
                  checked={selectedReason === reason}
                  onChange={() => {
                    setSelectedReason(reason);
                    setError("");
                  }}
                />
                <span>{reason}</span>
              </label>
            ))}
          </div>

          {selectedReason === "Other" && (
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569", display: "block", marginBottom: "6px" }}>
                Provide specific detail for customer:
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="e.g. Tandoor oven undergoing maintenance for 30 minutes..."
                rows={3}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontFamily: "inherit",
                  fontSize: "13px"
                }}
              />
            </div>
          )}

          {error && (
            <div style={{ color: "#dc2626", fontSize: "13px", fontWeight: "700", marginBottom: "12px" }}>
              ⚠️ {error}
            </div>
          )}

          <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                background: "#f1f5f9",
                border: "1px solid #cbd5e1",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "700",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              style={{
                flex: 1,
                background: "#dc2626",
                color: "#ffffff",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "700",
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              Confirm Rejection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RejectReasonModal;
