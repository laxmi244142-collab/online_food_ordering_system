import React, { useState } from "react";
import { useKitchenOrders } from "../../context/KitchenOrderContext";
import KitchenOrderCard from "./KitchenOrderCard";
import AcceptPrepModal from "./AcceptPrepModal";
import RejectReasonModal from "./RejectReasonModal";
import OrderDetailModal from "./OrderDetailModal";

function OrdersDashboard() {
  const {
    orders,
    newOrderAlert,
    acceptOrder,
    rejectOrder,
    markReadyForPickup,
    simulateRiderPickup,
    simulateNewOrder
  } = useKitchenOrders();

  const [activeTab, setActiveTab] = useState("NEW"); // NEW | PREPARING | READY | COMPLETED | CANCELLED
  const [acceptingOrder, setAcceptingOrder] = useState(null);
  const [rejectingOrder, setRejectingOrder] = useState(null);
  const [viewingDetailOrder, setViewingDetailOrder] = useState(null);

  // Tab Filter counts
  const newCount = orders.filter((o) => o.status === "NEW").length;
  const preparingCount = orders.filter((o) => o.status === "PREPARING").length;
  const readyCount = orders.filter((o) => o.status === "READY").length;
  const completedCount = orders.filter((o) => o.status === "DELIVERED").length;
  const cancelledCount = orders.filter((o) => o.status === "CANCELLED").length;

  const filteredOrders = orders.filter((o) => {
    if (activeTab === "COMPLETED") return o.status === "DELIVERED";
    return o.status === activeTab;
  });

  return (
    <div>
      {/* Toast Alert for New Orders */}
      {newOrderAlert && (
        <div
          style={{
            background: "#f59e0b",
            color: "#ffffff",
            padding: "12px 20px",
            borderRadius: "12px",
            marginBottom: "16px",
            fontWeight: "800",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 6px 16px rgba(245, 158, 11, 0.4)",
            animation: "kdSlideUp 0.3s ease-out"
          }}
        >
          <span>🔔 BEEP BEEP! New Order Arrived on Kitchen Terminal!</span>
          <span style={{ fontSize: "12px", background: "rgba(0,0,0,0.2)", padding: "4px 8px", borderRadius: "6px" }}>
            Action Required
          </span>
        </div>
      )}

      {/* Top Action & Simulation Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a" }}>
          Kitchen Display System (KDS)
        </div>

        <button
          onClick={simulateNewOrder}
          style={{
            background: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)",
            color: "#ffffff",
            border: "none",
            borderRadius: "10px",
            padding: "10px 16px",
            fontSize: "13px",
            fontWeight: "800",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            boxShadow: "0 4px 12px rgba(234, 88, 12, 0.3)"
          }}
        >
          ⚡ Simulate Incoming Order
        </button>
      </div>

      {/* Tabs Row */}
      <div className="kd-tabs-row">
        {[
          { id: "NEW", label: "New", count: newCount, badgeClass: "badge-new" },
          { id: "PREPARING", label: "Preparing", count: preparingCount, badgeClass: "badge-preparing" },
          { id: "READY", label: "Ready for pickup", count: readyCount, badgeClass: "badge-ready" },
          { id: "COMPLETED", label: "Completed", count: completedCount, badgeClass: "badge-completed" },
          { id: "CANCELLED", label: "Cancelled", count: cancelledCount, badgeClass: "badge-cancelled" }
        ].map((tab) => (
          <button
            key={tab.id}
            className={`kd-tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span>
            <span className={`kd-tab-pill-badge ${tab.badgeClass}`}>{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Orders Cards Grid */}
      {filteredOrders.length === 0 ? (
        <div style={{ background: "#ffffff", padding: "40px", borderRadius: "16px", border: "1px solid #e2e8f0", textAlign: "center", color: "#64748b" }}>
          <span style={{ fontSize: "36px", display: "block", marginBottom: "8px" }}>🍳</span>
          <h3 style={{ fontSize: "16px", margin: "0 0 4px 0", color: "#0f172a" }}>No orders in {activeTab} stage</h3>
          <p style={{ fontSize: "13px", margin: 0 }}>Click "Simulate Incoming Order" to test kitchen order dispatch.</p>
        </div>
      ) : (
        <div className="kd-orders-grid">
          {filteredOrders.map((order) => (
            <KitchenOrderCard
              key={order.id}
              order={order}
              onOpenAcceptModal={(o) => setAcceptingOrder(o)}
              onOpenRejectModal={(o) => setRejectingOrder(o)}
              onMarkReady={(id) => markReadyForPickup(id)}
              onSimulatePickup={(id) => simulateRiderPickup(id)}
              onClickCard={(o) => setViewingDetailOrder(o)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <AcceptPrepModal
        isOpen={Boolean(acceptingOrder)}
        order={acceptingOrder}
        onConfirm={(id, time) => acceptOrder(id, time)}
        onClose={() => setAcceptingOrder(null)}
      />

      <RejectReasonModal
        isOpen={Boolean(rejectingOrder)}
        order={rejectingOrder}
        onConfirm={(id, reason, custom) => rejectOrder(id, reason, custom)}
        onClose={() => setRejectingOrder(null)}
      />

      <OrderDetailModal
        isOpen={Boolean(viewingDetailOrder)}
        order={viewingDetailOrder}
        onClose={() => setViewingDetailOrder(null)}
      />
    </div>
  );
}

export default OrdersDashboard;
