import React, { useState } from "react";

function AcceptPrepModal({ isOpen, order, onConfirm, onClose }) {
  const [prepTime, setPrepTime] = useState(15);

  if (!isOpen || !order) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(order.id, prepTime);
    onClose();
  };

  return (
    <div className="kd-modal-backdrop" onClick={onClose}>
      <div className="kd-modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <h3 className="kd-modal-title">⏱️ Set Estimated Kitchen Prep Time</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#64748b" }}>
            ✕
          </button>
        </div>

        <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 16px" }}>
          Order <strong>{order.orderNumber}</strong> ({order.items.length} items). Please select the expected time to cook and pack this order.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="kd-radio-group">
            {[10, 15, 20, 30].map((mins) => (
              <label key={mins} className="kd-radio-label">
                <input
                  type="radio"
                  name="prepTime"
                  value={mins}
                  checked={Number(prepTime) === mins}
                  onChange={() => setPrepTime(mins)}
                />
                <span style={{ fontSize: "15px", fontWeight: "700" }}>{mins} Minutes</span>
                <span style={{ fontSize: "12px", color: "#64748b", marginLeft: "auto" }}>
                  {mins <= 15 ? "🚀 Fast Order" : mins >= 30 ? "🍲 Large / Complex Prep" : "Standard Prep"}
                </span>
              </label>
            ))}
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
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
                background: "#16a34a",
                color: "#ffffff",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                fontWeight: "700",
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              Confirm & Start Preparing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AcceptPrepModal;
