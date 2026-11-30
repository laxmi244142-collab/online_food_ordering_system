import React, { useState } from "react";
import { useAdmin } from "../../context/AdminContext";

function PricingEngine() {
  const { defaultCommission, setDefaultCommission, coupons, createCoupon } = useAdmin();

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState("Percentage");
  const [discountVal, setDiscountVal] = useState("20");
  const [minOrder, setMinOrder] = useState("250");
  const [usageLimit, setUsageLimit] = useState("500");

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!code) return;
    createCoupon({
      code: code.toUpperCase(),
      discountType,
      discountVal: Number(discountVal),
      maxDiscount: 100,
      minOrder: Number(minOrder),
      usageLimit: Number(usageLimit),
      timesUsed: 0,
      active: true
    });
    setCode("");
  };

  return (
    <div>
      {/* Commission & Surge Rules */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 10px 0" }}>
            🏷️ Default Platform Commission Rate
          </h3>
          <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 14px 0" }}>
            Global commission percentage charged on net item sales across all onboarded restaurants.
          </p>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input
              type="number"
              value={defaultCommission}
              onChange={(e) => setDefaultCommission(e.target.value)}
              style={{ width: "100px", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "16px", fontWeight: "800" }}
            />
            <span style={{ fontSize: "16px", fontWeight: "800" }}>% Base Commission</span>
          </div>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 10px 0" }}>
            🛵 Delivery Fee & Distance Matrix
          </h3>
          <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6 }}>
            • Base Delivery Fee: <strong>Rs. 35</strong> (first 2.0 km)<br />
            • Distance Rate: <strong>Rs. 10 / km</strong> thereafter<br />
            • Peak Rain Surge: <strong>1.5x Multiplier</strong>
          </div>
        </div>
      </div>

      {/* Coupon Creation & Table */}
      <div className="ap-table-card" style={{ padding: "20px", marginBottom: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 14px 0" }}>
          ➕ Create New Platform Promo Code
        </h3>

        <form onSubmit={handleCreateCoupon} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px", alignItems: "end" }}>
          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Promo Code</label>
            <input
              type="text"
              placeholder="e.g. FC20"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", fontWeight: "700" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Discount Type</label>
            <select value={discountType} onChange={(e) => setDiscountType(e.target.value)} style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}>
              <option value="Percentage">Percentage (%)</option>
              <option value="Flat">Flat Cash (Rs)</option>
              <option value="Delivery">Free Delivery</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Discount Value</label>
            <input
              type="number"
              value={discountVal}
              onChange={(e) => setDiscountVal(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Min Order Value</label>
            <input
              type="number"
              value={minOrder}
              onChange={(e) => setMinOrder(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "700", color: "#475569" }}>Usage Limit</label>
            <input
              type="number"
              value={usageLimit}
              onChange={(e) => setUsageLimit(e.target.value)}
              style={{ width: "100%", padding: "8px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          <button
            type="submit"
            style={{ background: "#16a34a", color: "#ffffff", border: "none", borderRadius: "8px", padding: "10px", fontWeight: "800", cursor: "pointer" }}
          >
            Create Coupon
          </button>
        </form>
      </div>

      {/* Coupons Table */}
      <div className="ap-table-card">
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", fontWeight: "800", fontSize: "14px" }}>
          Active & Expired Coupons Overview
        </div>
        <table className="ap-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Type</th>
              <th>Discount</th>
              <th>Min Order</th>
              <th>Times Used / Limit</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c, i) => (
              <tr key={i}>
                <td><strong>{c.code}</strong></td>
                <td>{c.discountType}</td>
                <td>{c.discountType === "Percentage" ? `${c.discountVal}%` : `Rs. ${c.discountVal}`}</td>
                <td>Rs. {c.minOrder}</td>
                <td>{c.timesUsed} / {c.usageLimit}</td>
                <td>
                  <span className={`ap-badge ${c.active ? "ap-badge-active" : "ap-badge-suspended"}`}>
                    {c.active ? "Active" : "Expired"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PricingEngine;
