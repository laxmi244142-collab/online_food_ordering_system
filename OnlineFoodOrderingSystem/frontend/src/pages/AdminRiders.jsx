import { useState, useEffect } from "react";
import api from "../api";
import Loader from "../components/Loader";
import RiderMap from "../components/RiderMap";
import { useToast } from "../context/ToastContext";

function AdminRiders() {
  const [riders, setRiders]   = useState([]);
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRider, setSelectedRider] = useState("all");

  const { showToast } = useToast();

  useEffect(() => {
    loadRiderData();
  }, []);

  async function loadRiderData() {
    try {
      const [usersRes, ordersRes] = await Promise.all([
        api.get("/auth/users").catch(() => ({ data: [] })),
        api.get("/orders/all"),
      ]);

      const riderUsers = usersRes.data?.filter(u => u.role === "rider") || [];
      setRiders(riderUsers);
      setOrders(ordersRes.data || []);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  }

  async function updateOrderStatus(orderId, newStatus) {
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      showToast(`Order #${orderId} status changed to ${newStatus} ✓`);
      await loadRiderData();
    } catch (err) {
      showToast("Could not update status", "error");
    }
  }

  // Active delivery rides (Confirmed, Out for Delivery)
  const activeRides = orders.filter(o => ["Confirmed", "Out for Delivery"].includes(o.status));
  const completedRides = orders.filter(o => o.status === "Delivered");

  if (loading) return <Loader text="Loading live Kathmandu rider fleet & rides…" />;

  return (
    <div className="ar-page">

      {/* ── HEADER ─────────────────────────────────────────── */}
      <div className="ar-header">
        <div className="ar-header-left">
          <span className="ar-header-icon">🛵</span>
          <div>
            <h2 className="ar-title">Main Admin — All Rider Deliveries & GPS Fleet</h2>
            <p className="ar-subtitle">Monitor all delivery riders, live GPS Kathmandu rides, and order assignments</p>
          </div>
        </div>
      </div>

      {/* ── RIDER FLEET STAT STRIP ─────────────────────────── */}
      <div className="ar-stat-strip">
        <div className="ar-stat">
          <span className="ar-stat-num">{riders.length > 0 ? riders.length : 1}</span>
          <span className="ar-stat-label">Registered Riders</span>
        </div>
        <div className="ar-stat-div" />
        <div className="ar-stat">
          <span className="ar-stat-num purple">{activeRides.length}</span>
          <span className="ar-stat-label">Active Delivery Rides</span>
        </div>
        <div className="ar-stat-div" />
        <div className="ar-stat">
          <span className="ar-stat-num green">{completedRides.length}</span>
          <span className="ar-stat-label">Completed Rides</span>
        </div>
        <div className="ar-stat-div" />
        <div className="ar-stat">
          <span className="ar-stat-num amber">25 Min</span>
          <span className="ar-stat-label">Avg Kathmandu Delivery Time</span>
        </div>
      </div>

      {/* ── REGISTERED RIDERS FLEET LIST ───────────────────── */}
      <div className="ar-section-card">
        <h3 className="ar-sec-title">🛵 Registered Delivery Partners</h3>
        <div className="ar-rider-grid">
          {riders.length === 0 ? (
            <div className="ar-rider-card default-rider">
              <div className="ar-rider-top">
                <span className="ar-rider-avatar">🛵</span>
                <div>
                  <h4>Ram Shrestha <span className="ar-active-badge">● Online</span></h4>
                  <p>Honda Shine • <strong>Ba 85 Pa 4321</strong></p>
                </div>
              </div>
              <div className="ar-rider-bottom">
                <span>📞 Contact: <strong>+977 9841234567</strong></span>
                <span>📍 Location: <strong>Kathmandu Valley</strong></span>
              </div>
            </div>
          ) : (
            riders.map(rider => (
              <div className="ar-rider-card" key={rider.id}>
                <div className="ar-rider-top">
                  <span className="ar-rider-avatar">🛵</span>
                  <div>
                    <h4>{rider.name} <span className="ar-active-badge">● Online</span></h4>
                    <p>Kathmandu Delivery Partner</p>
                  </div>
                </div>
                <div className="ar-rider-bottom">
                  <span>📞 Phone: <strong>{rider.phone}</strong></span>
                  <span>✉️ Email: <strong>{rider.email}</strong></span>
                  <span>📍 Hub: <strong>{rider.address}</strong></span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ── ALL RIDER DELIVERIES & LIVE GPS TRACKING ────────── */}
      <div className="ar-section-card" style={{ marginTop: "24px" }}>
        <div className="ar-sec-head">
          <h3 className="ar-sec-title">🗺️ All Live Rides & Order Tracking (Kathmandu)</h3>
          <span className="ar-badge-count">{orders.length} Total Orders</span>
        </div>

        {orders.length === 0 ? (
          <p className="ar-empty-text">No rides or orders found in the database.</p>
        ) : (
          <div className="ar-rides-list">
            {orders.map((order, idx) => (
              <div className="ar-ride-card" key={order.id} style={{ "--i": idx }}>

                {/* Ride Card Header */}
                <div className="ar-ride-head">
                  <div className="ar-ride-id">Ride / Order #{order.id}</div>
                  <span className={`ar-status-badge ${order.status.toLowerCase().replace(/\s+/g, "-")}`}>
                    {order.status}
                  </span>
                  <div className="ar-ride-amount">Rs. {Number(order.total_amount).toFixed(0)}</div>
                </div>

                {/* Ride Info Grid */}
                <div className="ar-ride-info-grid">
                  <div className="ar-info-box">
                    <span className="lbl">👤 Customer:</span>
                    <strong>{order.customer_name}</strong>
                  </div>
                  <div className="ar-info-box">
                    <span className="lbl">📞 Phone:</span>
                    <strong>+977 {order.phone}</strong>
                  </div>
                  <div className="ar-info-box">
                    <span className="lbl">📍 Delivery Address:</span>
                    <strong>{order.address}</strong>
                  </div>
                  <div className="ar-info-box">
                    <span className="lbl">💳 Payment Method:</span>
                    <strong>{order.payment_method}</strong>
                  </div>
                </div>

                {/* Live GPS Kathmandu Map Route for Admin */}
                <div className="ar-map-wrap">
                  <span className="ar-map-label">📍 Live Kathmandu GPS Delivery Route:</span>
                  <RiderMap
                    orderId={order.id}
                    status={order.status}
                    deliveryAddress={order.address}
                  />
                </div>

                {/* Admin Status Override Bar */}
                <div className="ar-ride-actions">
                  <span className="lbl">Admin Action:</span>
                  <div className="ar-btn-group">
                    <button
                      className="ar-action-btn out"
                      onClick={() => updateOrderStatus(order.id, "Out for Delivery")}
                    >
                      🛵 Assign / Mark Out for Delivery
                    </button>
                    <button
                      className="ar-action-btn done"
                      onClick={() => updateOrderStatus(order.id, "Delivered")}
                    >
                      ✅ Mark Delivered
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default AdminRiders;
