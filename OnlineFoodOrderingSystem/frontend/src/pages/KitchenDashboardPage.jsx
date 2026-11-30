import React, { useState } from "react";
import { KitchenOrderProvider, useKitchenOrders } from "../context/KitchenOrderContext";
import KitchenSummaryCards from "../components/kitchen/KitchenSummaryCards";
import OrdersDashboard from "../components/kitchen/OrdersDashboard";
import CustomerRequestsPanel from "../components/kitchen/CustomerRequestsPanel";
import ReviewsScreen from "../components/kitchen/ReviewsScreen";
import "../components/kitchen/kitchen-dashboard.css";

function KitchenDashboardContent() {
  const [activeSection, setActiveSection] = useState("orders"); // orders | requests | reviews
  const { customerRequests } = useKitchenOrders();

  const pendingRequestsCount = customerRequests.filter((r) => r.status === "PENDING").length;

  return (
    <div className="kd-container">
      {/* Top Header Bar */}
      <div className="kd-header-bar">
        <div className="kd-title-group">
          <div className="kd-title-icon">🍳</div>
          <div>
            <h1 className="kd-title-text">Kitchen Partner Portal</h1>
            <p className="kd-subtitle">Kathmandu MoMo Hub • Live Kitchen KDS & Operations</p>
          </div>
        </div>

        {/* Section Nav Pills */}
        <div className="kd-nav-pills">
          <button
            className={`kd-nav-pill ${activeSection === "orders" ? "active" : ""}`}
            onClick={() => setActiveSection("orders")}
          >
            <span>📦 Orders KDS</span>
          </button>

          <button
            className={`kd-nav-pill ${activeSection === "requests" ? "active" : ""}`}
            onClick={() => setActiveSection("requests")}
          >
            <span>🛎️ Customer Requests</span>
            {pendingRequestsCount > 0 && (
              <span className="kd-badge-count">{pendingRequestsCount}</span>
            )}
          </button>

          <button
            className={`kd-nav-pill ${activeSection === "reviews" ? "active" : ""}`}
            onClick={() => setActiveSection("reviews")}
          >
            <span>⭐ Ratings & Reviews</span>
          </button>
        </div>
      </div>

      {/* Summary Performance Cards Widget */}
      <KitchenSummaryCards />

      {/* Section View Routing */}
      {activeSection === "orders" && <OrdersDashboard />}
      {activeSection === "requests" && <CustomerRequestsPanel />}
      {activeSection === "reviews" && <ReviewsScreen />}
    </div>
  );
}

function KitchenDashboardPage() {
  return (
    <KitchenOrderProvider>
      <KitchenDashboardContent />
    </KitchenOrderProvider>
  );
}

export default KitchenDashboardPage;
