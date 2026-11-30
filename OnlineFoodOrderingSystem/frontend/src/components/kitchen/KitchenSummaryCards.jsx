import React from "react";
import { useKitchenOrders } from "../../context/KitchenOrderContext";

function KitchenSummaryCards() {
  const { summaryStats } = useKitchenOrders();

  return (
    <div className="kd-summary-grid">
      {/* Total Orders Today */}
      <div className="kd-summary-card">
        <div>
          <div className="kd-stat-label">Orders Today</div>
          <div className="kd-stat-value">{summaryStats.ordersTodayCount}</div>
          <div className="kd-stat-subtext">Active kitchen volume</div>
        </div>
        <div className="kd-stat-icon-wrap" style={{ background: "#e0f2fe", color: "#0284c7" }}>
          📦
        </div>
      </div>

      {/* Rejected Orders & Rate */}
      <div className="kd-summary-card">
        <div>
          <div className="kd-stat-label">Rejected Today</div>
          <div className="kd-stat-value" style={{ color: summaryStats.rejectedCount > 0 ? "#dc2626" : "#0f172a" }}>
            {summaryStats.rejectedCount}{" "}
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#64748b" }}>
              ({summaryStats.rejectionRate}%)
            </span>
          </div>
          <div className="kd-stat-subtext">Mandatory reason logged</div>
        </div>
        <div className="kd-stat-icon-wrap" style={{ background: "#fee2e2", color: "#dc2626" }}>
          🚫
        </div>
      </div>

      {/* Avg Prep Time */}
      <div className="kd-summary-card">
        <div>
          <div className="kd-stat-label">Average Prep Time</div>
          <div className="kd-stat-value">{summaryStats.avgPrepTime}</div>
          <div className="kd-stat-subtext">Target: &lt; 20 mins</div>
        </div>
        <div className="kd-stat-icon-wrap" style={{ background: "#fef3c7", color: "#d97706" }}>
          ⏱️
        </div>
      </div>

      {/* Today's Rating Avg */}
      <div className="kd-summary-card">
        <div>
          <div className="kd-stat-label">Today's Rating Avg</div>
          <div className="kd-stat-value" style={{ color: "#d97706" }}>
            {summaryStats.ratingAvg} <span style={{ fontSize: "16px" }}>⭐</span>
          </div>
          <div className="kd-stat-subtext">Based on recent customer reviews</div>
        </div>
        <div className="kd-stat-icon-wrap" style={{ background: "#f0fdf4", color: "#16a34a" }}>
          🌟
        </div>
      </div>
    </div>
  );
}

export default KitchenSummaryCards;
