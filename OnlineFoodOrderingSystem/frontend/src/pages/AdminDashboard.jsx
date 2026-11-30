import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import Loader from "../components/Loader";

function AdminDashboard() {
  const [stats, setStats]       = useState({
    totalRevenue: 0,
    totalOrders: 0,
    activeOrders: 0,
    deliveredOrders: 0,
    totalFoods: 0,
    totalCategories: 0,
    totalUsers: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentFoods, setRecentFoods]   = useState([]);
  const [loading, setLoading]           = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      const [ordersRes, foodsRes, catsRes, usersRes] = await Promise.all([
        api.get("/orders/all"),
        api.get("/foods"),
        api.get("/categories"),
        api.get("/auth/users").catch(() => ({ data: [] })),
      ]);

      const orders = ordersRes.data || [];
      const foods  = foodsRes.data  || [];
      const cats   = catsRes.data   || [];
      const users  = usersRes.data  || [];

      const totalRevenue = orders
        .filter(o => o.status !== "Cancelled")
        .reduce((sum, o) => sum + Number(o.total_amount), 0);

      const activeOrders    = orders.filter(o => !["Delivered", "Cancelled"].includes(o.status)).length;
      const deliveredOrders = orders.filter(o => o.status === "Delivered").length;

      setStats({
        totalRevenue,
        totalOrders: orders.length,
        activeOrders,
        deliveredOrders,
        totalFoods: foods.length,
        totalCategories: cats.length,
        totalUsers: users.length,
      });

      setRecentOrders(orders.slice(0, 5));
      setRecentFoods(foods.slice(0, 6));
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  }

  if (loading) return <Loader text="Loading Admin Executive Dashboard…" />;

  return (
    <div className="ad-page">

      {/* ── ADMIN DASHBOARD HEADER ──────────────────────────── */}
      <div className="ad-header">
        <div className="ad-header-left">
          <span className="ad-header-icon">👑</span>
          <div>
            <h2 className="ad-title">Admin Executive Control Panel</h2>
            <p className="ad-sub">Real-time revenue metrics, menu inventory, orders & user statistics across Kathmandu</p>
          </div>
        </div>

        <div className="ad-header-actions">
          <Link to="/admin/foods" className="ad-btn primary">
            + New Food Item
          </Link>
          <Link to="/admin/orders" className="ad-btn secondary">
            📦 Manage Orders
          </Link>
        </div>
      </div>

      {/* ── ANALYTICS METRICS CARDS GRID ────────────────────── */}
      <div className="ad-metrics-grid">

        {/* Revenue Metric */}
        <div className="ad-metric-card revenue">
          <div className="ad-metric-top">
            <span className="ad-metric-icon">💰</span>
            <span className="ad-metric-badge green">+100% Live</span>
          </div>
          <span className="ad-metric-val">Rs. {stats.totalRevenue.toFixed(0)}</span>
          <span className="ad-metric-label">Total Platform Revenue</span>
        </div>

        {/* Total Orders Metric */}
        <div className="ad-metric-card orders">
          <div className="ad-metric-top">
            <span className="ad-metric-icon">📦</span>
            <span className="ad-metric-badge blue">{stats.activeOrders} Active</span>
          </div>
          <span className="ad-metric-val">{stats.totalOrders}</span>
          <span className="ad-metric-label">Total Customer Orders</span>
        </div>

        {/* Food Items Metric */}
        <div className="ad-metric-card foods">
          <div className="ad-metric-top">
            <span className="ad-metric-icon">🍱</span>
            <span className="ad-metric-badge amber">{stats.totalCategories} Categories</span>
          </div>
          <span className="ad-metric-val">{stats.totalFoods}</span>
          <span className="ad-metric-label">Menu Food Items</span>
        </div>

        {/* System Users Metric */}
        <div className="ad-metric-card users">
          <div className="ad-metric-top">
            <span className="ad-metric-icon">👥</span>
            <span className="ad-metric-badge purple">4 Roles</span>
          </div>
          <span className="ad-metric-val">{stats.totalUsers}</span>
          <span className="ad-metric-label">Registered Accounts</span>
        </div>

      </div>

      {/* ── QUICK MANAGEMENT NAVIGATION TILES ───────────────── */}
      <div className="ad-tiles-grid">
        <Link to="/admin/users" className="ad-tile-card">
          <div className="ad-tile-icon">👑</div>
          <div className="ad-tile-info">
            <h4>Manage User Accounts</h4>
            <p>View, assign roles (Customer, Hotel, Rider, Admin), and control accounts</p>
          </div>
          <span className="ad-tile-arrow">→</span>
        </Link>

        <Link to="/admin/foods" className="ad-tile-card">
          <div className="ad-tile-icon">🍱</div>
          <div className="ad-tile-info">
            <h4>Manage Food Inventory</h4>
            <p>Upload photos, set prices, edit descriptions, toggle availability</p>
          </div>
          <span className="ad-tile-arrow">→</span>
        </Link>

        <Link to="/admin/categories" className="ad-tile-card">
          <div className="ad-tile-icon">🗂️</div>
          <div className="ad-tile-info">
            <h4>Manage Categories</h4>
            <p>Add, edit, or delete food categories for the customer menu</p>
          </div>
          <span className="ad-tile-arrow">→</span>
        </Link>

        <Link to="/admin/orders" className="ad-tile-card">
          <div className="ad-tile-icon">🗃️</div>
          <div className="ad-tile-info">
            <h4>Manage Orders & Logistics</h4>
            <p>Update order status (Confirmed, Out for Delivery, Delivered) with Kathmandu maps</p>
          </div>
          <span className="ad-tile-arrow">→</span>
        </Link>
      </div>

      {/* ── RECENT ORDERS & RECENT FOODS TWO-COLUMN LAYOUT ───── */}
      <div className="ad-tables-grid">

        {/* Recent Orders List */}
        <div className="ad-panel-card">
          <div className="ad-panel-head">
            <h3>Recent Orders</h3>
            <Link to="/admin/orders" className="ad-link">View All →</Link>
          </div>

          <div className="ad-mini-orders">
            {recentOrders.map(order => (
              <div className="ad-order-row" key={order.id} onClick={() => navigate("/admin/orders")}>
                <div className="ad-order-left">
                  <span className="ad-order-id">#{order.id}</span>
                  <div className="ad-order-cust">
                    <strong>{order.customer_name}</strong>
                    <span>{order.address}</span>
                  </div>
                </div>

                <div className="ad-order-right">
                  <span className={`ad-status-pill ${order.status.toLowerCase().replace(/\s+/g, "-")}`}>
                    {order.status}
                  </span>
                  <span className="ad-order-amt">Rs. {Number(order.total_amount).toFixed(0)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Food Menu Highlights */}
        <div className="ad-panel-card">
          <div className="ad-panel-head">
            <h3>Menu Highlights</h3>
            <Link to="/admin/foods" className="ad-link">Manage Foods →</Link>
          </div>

          <div className="ad-mini-foods">
            {recentFoods.map(food => (
              <div className="ad-food-row" key={food.id}>
                <div className="ad-food-thumb">
                  {food.image ? (
                    <img src={`http://localhost:5000/uploads/${food.image}`} alt={food.name} />
                  ) : (
                    <span>🍱</span>
                  )}
                </div>

                <div className="ad-food-info">
                  <strong>{food.name}</strong>
                  <span>{food.category_name}</span>
                </div>

                <div className="ad-food-right">
                  <span className="ad-food-price">Rs. {Number(food.price).toFixed(0)}</span>
                  <span className={`ad-stock-tag ${food.is_available ? "in-stock" : "out-stock"}`}>
                    {food.is_available ? "In Stock" : "Unavailable"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
