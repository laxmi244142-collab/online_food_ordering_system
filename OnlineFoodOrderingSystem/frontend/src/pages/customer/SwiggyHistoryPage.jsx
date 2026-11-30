import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";
import SwiggyRatingModal from "./SwiggyRatingModal";

function SwiggyHistoryPage({ onNavigateTrack }) {
  const { activeOrder, addToCart } = useCustomer();
  const [ratingModalOrderId, setRatingModalOrderId] = useState(null);

  const mockPastOrders = [
    {
      orderId: "#ORD-9421",
      date: "2026-08-05",
      restaurantName: "Kathmandu MoMo Hub",
      itemsSummary: "2x Chicken Steamed MoMo, 1x Himalayan Iced Tea",
      total: 588,
      status: activeOrder?.status || "DELIVERED",
      paymentMethod: "UPI ****@nabil",
      address: "Flat 4B, Durbar Marg Apartment, Kathmandu"
    },
    {
      orderId: "#ORD-8812",
      date: "2026-08-01",
      restaurantName: "Himalayan Java Coffee",
      itemsSummary: "1x Caramel Macchiato, 1x Blueberry Cheesecake",
      total: 620,
      status: "DELIVERED",
      paymentMethod: "Card ending 4821",
      address: "Tech Hub Tower, Jhamsikhel, Lalitpur"
    }
  ];

  const handleReorder = (ord) => {
    addToCart({ id: 101, name: "Chicken Steamed MoMo", price: 220, veg: false });
  };

  return (
    <div className="sw-page-content">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a", margin: "0 0 4px 0" }}>
            📜 Past Orders & Reorder History
          </h1>
          <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
            View your order breakdown, reorder favorite meals, and submit ratings.
          </p>
        </div>
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.02)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "13px" }}>
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", color: "#64748b", textTransform: "uppercase", fontSize: "11px", fontWeight: "800" }}>
              <th style={{ padding: "12px 18px" }}>Order ID & Date</th>
              <th style={{ padding: "12px 18px" }}>Restaurant</th>
              <th style={{ padding: "12px 18px" }}>Items Summary</th>
              <th style={{ padding: "12px 18px" }}>Total</th>
              <th style={{ padding: "12px 18px" }}>Status</th>
              <th style={{ padding: "12px 18px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockPastOrders.map((ord) => (
              <tr key={ord.orderId} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "14px 18px" }}>
                  <strong>{ord.orderId}</strong>
                  <div style={{ fontSize: "11px", color: "#94a3b8" }}>{ord.date}</div>
                </td>
                <td style={{ padding: "14px 18px", fontWeight: "700" }}>{ord.restaurantName}</td>
                <td style={{ padding: "14px 18px", color: "#475569" }}>{ord.itemsSummary}</td>
                <td style={{ padding: "14px 18px", fontWeight: "800" }}>Rs. {ord.total}</td>
                <td style={{ padding: "14px 18px" }}>
                  <span
                    style={{
                      background: ord.status === "DELIVERED" ? "#dcfce7" : "#dbeafe",
                      color: ord.status === "DELIVERED" ? "#15803d" : "#1d4ed8",
                      padding: "4px 8px",
                      borderRadius: "6px",
                      fontSize: "11px",
                      fontWeight: "800"
                    }}
                  >
                    {ord.status}
                  </span>
                </td>
                <td style={{ padding: "14px 18px" }}>
                  <div style={{ display: "flex", gap: "6px" }}>
                    {ord.status !== "DELIVERED" ? (
                      <button
                        onClick={onNavigateTrack}
                        style={{ background: "#ea580c", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 10px", fontSize: "11px", fontWeight: "800", cursor: "pointer" }}
                      >
                        Track Live
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => handleReorder(ord)}
                          style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 10px", fontSize: "11px", fontWeight: "800", cursor: "pointer" }}
                        >
                          🔁 Reorder
                        </button>
                        <button
                          onClick={() => setRatingModalOrderId(ord.orderId)}
                          style={{ background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: "6px", padding: "6px 10px", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}
                        >
                          ⭐ Rate
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SwiggyRatingModal
        isOpen={Boolean(ratingModalOrderId)}
        orderId={ratingModalOrderId}
        onClose={() => setRatingModalOrderId(null)}
        onSubmit={() => {}}
      />
    </div>
  );
}

export default SwiggyHistoryPage;
