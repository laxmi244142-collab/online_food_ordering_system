import React, { useState } from "react";
import StarRating from "../../components/customer/StarRating";

function SwiggyRatingModal({ isOpen, orderId, onClose, onSubmit }) {
  const [foodRating, setFoodRating] = useState(5);
  const [riderRating, setRiderRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onSubmit(orderId, foodRating, riderRating, comment);
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(15, 23, 42, 0.5)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1100
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          padding: "24px",
          maxWidth: "480px",
          width: "100%",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "900", color: "#0f172a", margin: 0 }}>
            ⭐ Rate Your Order {orderId}
          </h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}>✕</button>
        </div>

        {submitted ? (
          <div style={{ padding: "30px 0", textAlign: "center", color: "#16a34a" }}>
            <span style={{ fontSize: "48px", display: "block", marginBottom: "8px" }}>✅</span>
            <strong>Thank you for your rating!</strong>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 0 0" }}>Your feedback helps improve our kitchen partner network.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Rate Food */}
            <div style={{ marginBottom: "16px", background: "#f8fafc", padding: "12px", borderRadius: "10px" }}>
              <div style={{ fontSize: "13px", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                1. Rate Food & Restaurant
              </div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "6px" }}>
                {[1, 2, 3, 4, 5].map((st) => (
                  <span
                    key={st}
                    onClick={() => setFoodRating(st)}
                    style={{ fontSize: "22px", cursor: "pointer", color: st <= foodRating ? "#f59e0b" : "#cbd5e1" }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            {/* Rate Rider */}
            <div style={{ marginBottom: "16px", background: "#f8fafc", padding: "12px", borderRadius: "10px" }}>
              <div style={{ fontSize: "13px", fontWeight: "800", color: "#0f172a", marginBottom: "6px" }}>
                2. Rate Delivery Partner
              </div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "6px" }}>
                {[1, 2, 3, 4, 5].map((st) => (
                  <span
                    key={st}
                    onClick={() => setRiderRating(st)}
                    style={{ fontSize: "22px", cursor: "pointer", color: st <= riderRating ? "#f59e0b" : "#cbd5e1" }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            {/* Review Comment */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569", display: "block", marginBottom: "4px" }}>
                Written Review (Optional):
              </label>
              <textarea
                rows={3}
                placeholder="Delicious momo! Arrived fresh and piping hot..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "12px" }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                background: "#ea580c",
                color: "#ffffff",
                border: "none",
                borderRadius: "12px",
                padding: "14px",
                fontSize: "15px",
                fontWeight: "900",
                cursor: "pointer"
              }}
            >
              Submit Rating & Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default SwiggyRatingModal;
