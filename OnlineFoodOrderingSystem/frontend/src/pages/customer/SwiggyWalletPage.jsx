import React from "react";
import { useCustomer } from "../../context/CustomerContext";

function SwiggyWalletPage({ onNavigateHome }) {
  const { walletBalance, walletTransactions, applyCoupon } = useCustomer();

  const couponsGrid = [
    { code: "SWIGGY50", title: "50% OFF up to Rs 100", minOrder: "Min order Rs. 200", validTill: "Valid till 31 Aug 2026" },
    { code: "KATHMANDU100", title: "Flat Rs 100 Cash Discount", minOrder: "Min order Rs. 500", validTill: "Valid till 15 Aug 2026" },
    { code: "FREESHIP", title: "Free Delivery Waiver", minOrder: "Min order Rs. 150", validTill: "Valid till 30 Aug 2026" }
  ];

  const handleApplyShortcut = (code) => {
    applyCoupon(code);
    onNavigateHome();
  };

  return (
    <div className="sw-page-content">
      {/* Wallet Balance Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#ffffff",
          borderRadius: "20px",
          padding: "28px 36px",
          marginBottom: "28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 8px 24px rgba(15, 23, 42, 0.2)"
        }}
      >
        <div>
          <span style={{ fontSize: "12px", color: "#38bdf8", fontWeight: "800", textTransform: "uppercase" }}>
            👛 FoodiePay Wallet Balance
          </span>
          <h1 style={{ fontSize: "36px", fontWeight: "900", color: "#38bdf8", margin: "4px 0 0 0" }}>
            Rs. {walletBalance}
          </h1>
          <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>
            Usable instantly at checkout on any Kathmandu restaurant.
          </div>
        </div>

        <button
          onClick={onNavigateHome}
          style={{
            background: "#0284c7",
            color: "#ffffff",
            border: "none",
            borderRadius: "12px",
            padding: "12px 20px",
            fontSize: "14px",
            fontWeight: "800",
            cursor: "pointer"
          }}
        >
          Use Credits to Order Food ➔
        </button>
      </div>

      {/* Available Coupons & Offers Grid */}
      <div style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a", marginBottom: "14px" }}>
          🏷️ Available Coupons & Offers
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
          {couponsGrid.map((c) => (
            <div key={c.code} style={{ background: "#ffffff", border: "1px dashed #ea580c", borderRadius: "16px", padding: "18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                <span style={{ background: "#fff7ed", color: "#ea580c", fontWeight: "900", padding: "4px 10px", borderRadius: "6px", fontSize: "14px" }}>
                  {c.code}
                </span>
                <button
                  onClick={() => handleApplyShortcut(c.code)}
                  style={{ background: "#ea580c", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "800", cursor: "pointer" }}
                >
                  Apply & Order
                </button>
              </div>

              <div style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", margin: "6px 0 4px" }}>{c.title}</div>
              <div style={{ fontSize: "12px", color: "#64748b" }}>{c.minOrder} • {c.validTill}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History Table */}
      <div className="sw-table-card" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", fontWeight: "800", fontSize: "15px" }}>
          📜 Wallet Transaction History
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "13px" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", color: "#64748b", textTransform: "uppercase", fontSize: "11px", fontWeight: "800" }}>
              <th style={{ padding: "12px 18px" }}>Date</th>
              <th style={{ padding: "12px 18px" }}>Description</th>
              <th style={{ padding: "12px 18px" }}>Type</th>
              <th style={{ padding: "12px 18px" }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {walletTransactions.map((tx) => (
              <tr key={tx.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "14px 18px", color: "#64748b" }}>{tx.date}</td>
                <td style={{ padding: "14px 18px", fontWeight: "700" }}>{tx.desc}</td>
                <td style={{ padding: "14px 18px" }}>
                  <span style={{ background: tx.type === "CREDIT" ? "#dcfce7" : "#fee2e2", color: tx.type === "CREDIT" ? "#15803d" : "#b91c1c", padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "800" }}>
                    {tx.type}
                  </span>
                </td>
                <td style={{ padding: "14px 18px", fontWeight: "800", color: tx.type === "CREDIT" ? "#16a34a" : "#dc2626" }}>
                  {tx.type === "CREDIT" ? `+ Rs. ${tx.amount}` : `- Rs. ${tx.amount}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SwiggyWalletPage;
