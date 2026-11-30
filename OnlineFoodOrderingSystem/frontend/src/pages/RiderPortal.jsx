import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import Loader from "../components/Loader";
import RiderMap from "../components/RiderMap";
import { useToast } from "../context/ToastContext";

const STATUS_LIST = ["Pending", "Confirmed", "Out for Delivery", "Delivered", "Cancelled"];

function RiderPortal() {
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [filter, setFilter]     = useState("Out for Delivery");
  const [updatingId, setUpdatingId] = useState(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      const res = await api.get("/orders/all");
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  }

  async function updateStatus(orderId, newStatus) {
    setUpdatingId(orderId);
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      showToast(`Order #${orderId} marked as ${newStatus} ✓`);
      await loadOrders();
    } catch (err) {
      showToast("Could not update order status", "error");
    }
    setUpdatingId(null);
  }

  const filteredOrders = filter === "All"
    ? orders
    : orders.filter(o => o.status === filter);

  if (loading) return <Loader text="Loading delivery tasks…" />;

  return (
    <div className="rp-page">

      {/* ── HEADER ─────────────────────────────────────────── */}
      <div className="rp-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="rp-header-left">
          <span className="rp-header-icon">🛵</span>
          <div>
            <h2 className="rp-title">Rider Delivery Portal</h2>
            <p className="rp-subtitle">Kathmandu Delivery Partner • Active Deliveries & Routes</p>
          </div>
        </div>
        <Link
          to="/rider/flow"
          style={{
            background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
            color: "#ffffff",
            padding: "10px 16px",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "14px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 12px rgba(2, 132, 199, 0.3)"
          }}
        >
          📱 Open 4-Screen Rider Flow Simulator →
        </Link>
      </div>

      {/* ── FILTER TABS ────────────────────────────────────── */}
      <div className="rp-filter-row">
        {["Out for Delivery", "Confirmed", "Delivered", "All"].map((s) => (
          <button
            key={s}
            className={`rp-filter-pill ${filter === s ? "active" : ""}`}
            onClick={() => setFilter(s)}
          >
            {s === "Out for Delivery" ? "🛵 Out for Delivery" : s === "Delivered" ? "✅ Delivered" : s}
            <span className="rp-count-badge">
              {s === "All" ? orders.length : orders.filter(o => o.status === s).length}
            </span>
          </button>
        ))}
      </div>

      {/* ── ORDERS LIST ────────────────────────────────────── */}
      {filteredOrders.length === 0 ? (
        <div className="rp-empty">
          <span className="rp-empty-icon">🛵</span>
          <h3>No deliveries in this section</h3>
          <p>Switch filter tabs to check other orders.</p>
        </div>
      ) : (
        <div className="rp-list">
          {filteredOrders.map((order, idx) => {
            const isUpdating = updatingId === order.id;

            return (
              <div className="rp-order-card" key={order.id} style={{ "--i": idx }}>

                {/* Header info */}
                <div className="rp-card-head">
                  <div className="rp-order-id-tag">Order #{order.id}</div>
                  <span className={`rp-status-tag ${order.status.toLowerCase().replace(/\s+/g, "-")}`}>
                    {order.status}
                  </span>
                  <div className="rp-order-price">Rs. {Number(order.total_amount).toFixed(0)}</div>
                </div>

                {/* Customer Details */}
                <div className="rp-cust-box">
                  <div className="rp-cust-row">
                    <span>👤 Customer:</span> <strong>{order.customer_name}</strong> ({order.customer_email})
                  </div>
                  <div className="rp-cust-row">
                    <span>📍 Kathmandu Delivery Address:</span> <strong>{order.address}</strong>
                  </div>
                  <div className="rp-cust-row">
                    <span>📞 Contact Phone:</span> <a href={`tel:${order.phone}`} className="rp-phone-link">🇳🇵 +977 {order.phone}</a>
                  </div>
                  <div className="rp-cust-row">
                    <span>💳 Payment:</span> <strong>{order.payment_method}</strong>
                  </div>
                </div>

                {/* Live Kathmandu Map Route */}
                <div className="rp-map-wrap">
                  <h4 className="rp-map-title">📍 Live Navigation Route (Kathmandu, Nepal)</h4>
                  <RiderMap
                    orderId={order.id}
                    status={order.status}
                    deliveryAddress={order.address}
                  />
                </div>

                {/* Quick Action Buttons for Rider */}
                <div className="rp-actions-bar">
                  <span className="rp-action-label">Quick Status Action:</span>
                  <div className="rp-btn-group">
                    {order.status !== "Out for Delivery" && (
                      <button
                        className="rp-btn out-btn"
                        onClick={() => updateStatus(order.id, "Out for Delivery")}
                        disabled={isUpdating}
                      >
                        🛵 Start Delivery (Out for Delivery)
                      </button>
                    )}
                    {order.status !== "Delivered" && (
                      <button
                        className="rp-btn deliver-btn"
                        onClick={() => updateStatus(order.id, "Delivered")}
                        disabled={isUpdating}
                      >
                        ✅ Mark as Delivered
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default RiderPortal;
