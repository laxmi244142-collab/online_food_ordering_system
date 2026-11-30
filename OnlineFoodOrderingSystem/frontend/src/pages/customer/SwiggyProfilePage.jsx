import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";

function SwiggyProfilePage({ onNavigateSection }) {
  const { addresses } = useCustomer();
  const [activeSubTab, setActiveSubTab] = useState("PROFILE"); // PROFILE | ADDRESSES | PAYMENTS

  return (
    <div className="sw-page-content">
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "28px", alignItems: "start" }}>
        {/* Left Sub-Nav Sidebar */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
          {[
            { id: "PROFILE", label: "👤 Profile Info" },
            { id: "ADDRESSES", label: "📍 Delivery Addresses" },
            { id: "PAYMENTS", label: "💳 Saved Payment Methods" },
            { id: "WALLET", label: "👛 Wallet Credits", action: () => onNavigateSection("wallet") },
            { id: "ORDERS", label: "📜 Past Orders", action: () => onNavigateSection("history") },
            { id: "HELP", label: "💬 Help & Support", action: () => onNavigateSection("support") }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.action) item.action();
                else setActiveSubTab(item.id);
              }}
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                border: "none",
                background: activeSubTab === item.id ? "#fff7ed" : "transparent",
                color: activeSubTab === item.id ? "#ea580c" : "#334155",
                fontWeight: "700",
                fontSize: "13px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "24px" }}>
          {activeSubTab === "PROFILE" && (
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a", margin: "0 0 16px 0" }}>
                Personal Profile Details
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "400px", fontSize: "14px" }}>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: "700", color: "#64748b" }}>Full Name</label>
                  <input type="text" value="Aarav Sharma" readOnly style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: "700", color: "#64748b" }}>Email Address</label>
                  <input type="text" value="aarav.s****@gmail.com" readOnly style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: "700", color: "#64748b" }}>Phone Number</label>
                  <input type="text" value="+977 9841****67" readOnly style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
                </div>
              </div>
            </div>
          )}

          {activeSubTab === "ADDRESSES" && (
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a", margin: "0 0 16px 0" }}>
                Saved Delivery Addresses ({addresses.length})
              </h2>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                {addresses.map((a) => (
                  <div key={a.id} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px", borderRadius: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                      <strong>{a.type}</strong>
                      {a.isDefault && <span style={{ background: "#dcfce7", color: "#15803d", fontSize: "11px", fontWeight: "800", padding: "2px 6px", borderRadius: "4px" }}>DEFAULT</span>}
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>{a.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === "PAYMENTS" && (
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: "900", color: "#0f172a", margin: "0 0 16px 0" }}>
                Saved Payment Methods (Masked Security)
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "480px" }}>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "14px", borderRadius: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "24px" }}>📲</span>
                  <div>
                    <strong>eSewa / Khalti UPI</strong>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>UPI ID: aarav****@nabilbank</div>
                  </div>
                </div>

                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "14px", borderRadius: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "24px" }}>💳</span>
                  <div>
                    <strong>Nabil Bank Visa Card</strong>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>Card ending in **** 4821</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SwiggyProfilePage;
