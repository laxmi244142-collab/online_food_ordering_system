import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";

const CATEGORIES = [
  { id: "Missing Item", icon: "📦", title: "Item Missing in Order" },
  { id: "Wrong Item", icon: "🍱", title: "Received Wrong Item" },
  { id: "Food Quality", icon: "🍲", title: "Food Quality / Hygiene Issue" },
  { id: "Order Delayed", icon: "⏱️", title: "Order Significantly Delayed" },
  { id: "Payment Issue", icon: "💳", title: "Double Charged / Payment Error" }
];

function SwiggySupportPage() {
  const { supportTickets, submitSupportTicket } = useCustomer();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [description, setDescription] = useState("");
  const [submittedMsg, setSubmittedMsg] = useState("");

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!selectedCategory || !description.trim()) return;
    submitSupportTicket("#ORD-9421", selectedCategory, description);
    setSubmittedMsg(`Support ticket submitted for category '${selectedCategory}'. Our ops team will review shortly.`);
    setDescription("");
    setSelectedCategory(null);
  };

  return (
    <div className="sw-page-content">
      <div style={{ marginBottom: "20px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a", margin: "0 0 4px 0" }}>
          💬 Customer Help & Support Desk
        </h1>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Select an issue category to submit a ticket to our 24/7 ops resolution team.
        </p>
      </div>

      {submittedMsg && (
        <div style={{ background: "#dcfce7", border: "1px solid #bbf7d0", color: "#15803d", padding: "12px 16px", borderRadius: "12px", marginBottom: "20px", fontWeight: "700", fontSize: "13px" }}>
          ✅ {submittedMsg}
        </div>
      )}

      {/* Category Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", marginBottom: "24px" }}>
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              border: "2px solid",
              borderColor: selectedCategory === cat.id ? "#ea580c" : "#e2e8f0",
              padding: "16px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.02)"
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "6px" }}>{cat.icon}</div>
            <strong style={{ fontSize: "14px", color: "#0f172a" }}>{cat.title}</strong>
          </div>
        ))}
      </div>

      {/* Ticket Form */}
      {selectedCategory && (
        <form onSubmit={handleSubmitTicket} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", marginBottom: "28px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 10px 0" }}>
            Submit Issue: {selectedCategory}
          </h3>

          <div style={{ marginBottom: "14px" }}>
            <label style={{ fontSize: "12px", fontWeight: "700", color: "#475569", display: "block", marginBottom: "4px" }}>
              Provide Details / Description:
            </label>
            <textarea
              rows={3}
              placeholder="Describe the issue in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          <button
            type="submit"
            style={{ background: "#ea580c", color: "#ffffff", border: "none", borderRadius: "10px", padding: "12px 20px", fontSize: "14px", fontWeight: "900", cursor: "pointer" }}
          >
            Submit Ticket
          </button>
        </form>
      )}

      {/* Active Support Tickets List */}
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 12px 0" }}>
          📜 My Support Tickets ({supportTickets.length})
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {supportTickets.map((t) => (
            <div key={t.id} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "14px", borderRadius: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <strong>{t.id} ({t.category}) — Order {t.orderId}</strong>
                <span style={{ background: t.status === "Resolved" ? "#dcfce7" : "#fef3c7", color: t.status === "Resolved" ? "#15803d" : "#b45309", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "800" }}>
                  {t.status}
                </span>
              </div>
              <div style={{ fontSize: "13px", color: "#475569" }}>"{t.description}"</div>
              {t.resolution && (
                <div style={{ marginTop: "6px", background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "8px", borderRadius: "6px", fontSize: "12px", color: "#15803d" }}>
                  <strong>Resolution:</strong> {t.resolution}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SwiggySupportPage;
