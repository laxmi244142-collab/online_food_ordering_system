import React, { useState } from "react";

function AnalyticsReports() {
  const [dateRange, setDateRange] = useState("7DAYS");

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,Metric,Value\nGMV Today,428500\nTotal Orders,1482\nCancellation Rate,4.2%\nAvg Prep Time,16 min\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `platform_report_${dateRange}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      {/* Header & Date Range Toolbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
            📈 Platform Analytics & Intelligence
          </h2>
          <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
            Executive GMV trends, cancellation analysis, and top partner performance metrics.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", fontWeight: "700" }}
          >
            <option value="TODAY">Today</option>
            <option value="7DAYS">Last 7 Days</option>
            <option value="30DAYS">Last 30 Days</option>
          </select>

          <button
            onClick={handleExportCSV}
            style={{ background: "#0284c7", color: "#ffffff", border: "none", borderRadius: "8px", padding: "8px 16px", fontSize: "13px", fontWeight: "800", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
          >
            📥 Export CSV Report
          </button>
        </div>
      </div>

      {/* Analytics Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", marginBottom: "12px" }}>
            🏆 Top Performing Restaurants
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", background: "#f8fafc", padding: "8px 12px", borderRadius: "8px" }}>
              <strong>1. Kathmandu MoMo Hub</strong>
              <span>42 orders (Rs 48,200)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", background: "#f8fafc", padding: "8px 12px", borderRadius: "8px" }}>
              <strong>2. Himalayan Java Coffee</strong>
              <span>28 orders (Rs 24,100)</span>
            </div>
          </div>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", marginBottom: "12px" }}>
            🚫 Top Cancellation Reasons Breakdown
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", background: "#fef2f2", color: "#b91c1c", padding: "8px 12px", borderRadius: "8px" }}>
              <span>Item out of stock</span>
              <strong>48%</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", background: "#fef2f2", color: "#b91c1c", padding: "8px 12px", borderRadius: "8px" }}>
              <span>Kitchen too busy / volume</span>
              <strong>32%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsReports;
