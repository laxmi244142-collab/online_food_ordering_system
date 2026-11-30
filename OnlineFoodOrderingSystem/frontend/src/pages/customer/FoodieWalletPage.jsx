import React from "react";
import { useCustomer } from "../../context/CustomerContext";

function FoodieWalletPage({ onNavigateHome }) {
  const { walletBalance, walletTransactions, applyCoupon } = useCustomer();

  const coupons = [
    { code: "FC50", title: "50% OFF up to Rs. 100", min: "Min order Rs. 200", expiry: "Valid till 31 Aug 2026" },
    { code: "FC100", title: "Flat Rs. 100 Discount", min: "Min order Rs. 500", expiry: "Valid till 15 Aug 2026" },
    { code: "FREESHIP", title: "Free Delivery on Any Order", min: "Min order Rs. 150", expiry: "Valid till 30 Aug 2026" },
  ];

  const handleApply = (code) => {
    applyCoupon(code);
    onNavigateHome();
  };

  return (
    <div className="fc-page-content">
      {/* Wallet Balance Card */}
      <div style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e293b 100%)", color: "#fff", borderRadius: "20px", padding: "32px 40px", marginBottom: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 8px 28px rgba(15,23,42,0.2)" }}>
        <div>
          <span style={{ fontSize: "12px", color: "#38bdf8", fontWeight: "800", textTransform: "uppercase", letterSpacing: "0.08em" }}>👛 Foodie Corner Wallet</span>
          <h1 style={{ fontSize: "38px", fontWeight: "900", color: "#38bdf8", margin: "6px 0 4px" }}>Rs. {walletBalance}</h1>
          <div style={{ fontSize: "13px", color: "#94a3b8" }}>Available credits · Instant use at checkout</div>
        </div>
        <button onClick={onNavigateHome} style={{ background: "#0284c7", color: "#fff", border: "none", borderRadius: "12px", padding: "13px 22px", fontSize: "14px", fontWeight: "800", cursor: "pointer", fontFamily: "inherit" }}>
          Order Food & Use Credits →
        </button>
      </div>

      {/* Coupons Grid */}
      <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a", marginBottom: "16px" }}>🏷️ Available Coupons</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px", marginBottom: "36px" }}>
        {coupons.map((c) => (
          <div key={c.code} style={{ background: "#fff", border: "1.5px dashed #fed7aa", borderRadius: "16px", padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
              <span style={{ background: "#fff7ed", color: "#ea580c", fontWeight: "900", padding: "5px 12px", borderRadius: "8px", fontSize: "15px", letterSpacing: "0.05em" }}>{c.code}</span>
              <button onClick={() => handleApply(c.code)} style={{ background: "#ea580c", color: "#fff", border: "none", padding: "7px 14px", borderRadius: "8px", fontSize: "12px", fontWeight: "800", cursor: "pointer", fontFamily: "inherit" }}>
                Apply & Order
              </button>
            </div>
            <div style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", marginBottom: "4px" }}>{c.title}</div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>{c.min} · {c.expiry}</div>
          </div>
        ))}
      </div>

      {/* Transaction History */}
      <h2 style={{ fontSize: "18px", fontWeight: "900", color: "#0f172a", marginBottom: "14px" }}>📜 Transaction History</h2>
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
              {["Date", "Description", "Type", "Amount"].map((h) => (
                <th key={h} style={{ padding: "12px 18px", fontSize: "11px", fontWeight: "800", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {walletTransactions.map((tx) => (
              <tr key={tx.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "14px 18px", color: "#64748b" }}>{tx.date}</td>
                <td style={{ padding: "14px 18px", fontWeight: "600", color: "#334155" }}>{tx.desc}</td>
                <td style={{ padding: "14px 18px" }}>
                  <span style={{ background: tx.type === "CREDIT" ? "#dcfce7" : "#fee2e2", color: tx.type === "CREDIT" ? "#15803d" : "#b91c1c", padding: "3px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "800" }}>
                    {tx.type}
                  </span>
                </td>
                <td style={{ padding: "14px 18px", fontWeight: "800", color: tx.type === "CREDIT" ? "#16a34a" : "#dc2626" }}>
                  {tx.type === "CREDIT" ? "+" : "−"} Rs. {tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FoodieWalletPage;
