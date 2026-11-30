import React, { useState, useEffect } from "react";
import { useAdmin } from "../../context/AdminContext";
import { LineChart7Days, DonutStatusChart } from "./SimpleChart";

const STAT_CARDS = (activeRestCount, totalRest, activeRiderCount, totalRiders) => [
  {
    color: "orange", icon: "🧾", label: "Orders Today", value: "1,482",
    trend: "up", trendText: "↑ +14% vs yesterday"
  },
  {
    color: "blue", icon: "💰", label: "GMV Today", value: "Rs. 4.28L",
    trend: "up", trendText: "↑ +8.2% vs yesterday"
  },
  {
    color: "green", icon: "🏨", label: "Active Restaurants", value: `${activeRestCount} / ${totalRest}`,
    trend: "neutral", trendText: `${totalRest - activeRestCount} pending review`
  },
  {
    color: "purple", icon: "🛵", label: "Active Riders", value: `${activeRiderCount} / ${totalRiders}`,
    trend: "neutral", trendText: `${totalRiders - activeRiderCount} offline`
  },
  {
    color: "red", icon: "❌", label: "Cancellation Rate", value: "4.2%",
    trend: "down", trendText: "↑ Target: < 3.0%"
  },
  {
    color: "teal", icon: "⏱️", label: "Avg Delivery Time", value: "24 min",
    trend: "up", trendText: "↓ -2 min vs last week"
  },
];

const MOCK_FEED = [
  { id: "#ORD-9985", restaurant: "Kathmandu MoMo Hub",    amount: 486,  status: "Placed",     statusClass: "ap-badge-placed",    time: "Just now" },
  { id: "#ORD-9984", restaurant: "Himalayan Java Coffee", amount: 320,  status: "Preparing",  statusClass: "ap-badge-preparing", time: "1 min ago" },
  { id: "#ORD-9983", restaurant: "Thamel Burger Grill",   amount: 750,  status: "Picked Up",  statusClass: "ap-badge-active",    time: "3 min ago" },
  { id: "#ORD-9982", restaurant: "Newa Lahana Kitchen",   amount: 1120, status: "Delivered",  statusClass: "ap-badge-resolved",  time: "7 min ago" },
  { id: "#ORD-9981", restaurant: "Pokhara Pizza House",   amount: 890,  status: "Preparing",  statusClass: "ap-badge-preparing", time: "9 min ago" },
];

const ALERTS = [
  { type: "critical", icon: "🔴", text: "2 restaurants with rejection rate > 25% today — review immediately" },
  { type: "warning",  icon: "🟡", text: "12 riders marked online but inactive > 45 min — potential ghost logins" },
  { type: "warning",  icon: "🟡", text: "Bhaktapur Zone rider shortage — Surge multiplier at 1.8×" },
  { type: "info",     icon: "🔵", text: "New restaurant 'Lakeside Biryani' pending KYC approval" },
];

function AdminOverview() {
  const { restaurants, riders } = useAdmin();
  const [feedItems, setFeedItems] = useState(MOCK_FEED);
  const [pulse, setPulse] = useState(false);

  const activeRestCount  = restaurants.filter((r) => r.status === "Active").length;
  const activeRiderCount = riders.filter((r) => r.status === "Active").length;
  const statCards = STAT_CARDS(activeRestCount, restaurants.length, activeRiderCount, riders.length);

  // Simulate a new order arriving every 8 seconds
  useEffect(() => {
    const names = ["Bakery Bliss", "Spice Garden", "Momo Palace", "Café Himalaya"];
    const statuses = [
      { s: "Placed",    c: "ap-badge-placed" },
      { s: "Preparing", c: "ap-badge-preparing" },
    ];
    let counter = 9986;
    const iv = setInterval(() => {
      const s = statuses[Math.floor(Math.random() * statuses.length)];
      const newOrder = {
        id: `#ORD-${counter++}`,
        restaurant: names[Math.floor(Math.random() * names.length)],
        amount: 200 + Math.floor(Math.random() * 800),
        status: s.s, statusClass: s.c,
        time: "Just now"
      };
      setFeedItems((prev) => [newOrder, ...prev.slice(0, 7)]);
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }, 8000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div>
      {/* ── Stat Cards ── */}
      <div className="ap-stats-grid">
        {statCards.map((card) => (
          <div key={card.label} className={`ap-stat-card ${card.color}`}>
            <div className="ap-stat-header">
              <div className="ap-stat-lbl">{card.label}</div>
              <div className={`ap-stat-icon ${card.color}`}>{card.icon}</div>
            </div>
            <div className="ap-stat-val">{card.value}</div>
            <div className={`ap-stat-trend ${card.trend}`}>{card.trendText}</div>
          </div>
        ))}
      </div>

      {/* ── Main Grid: Charts (left) + Alerts/Feed (right) ── */}
      <div className="ap-dashboard-grid" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "20px" }}>

        {/* ── Left Column: Charts ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* Line Chart */}
          <div className="ap-panel">
            <div className="ap-panel-header">
              <span className="ap-panel-title">📈 Order Volume — Last 7 Days</span>
              <div style={{ display: "flex", gap: "6px" }}>
                {["7D", "30D"].map((t) => (
                  <button key={t} style={{ background: t === "7D" ? "#ea580c" : "transparent", color: t === "7D" ? "#fff" : "#64748b", border: "1px solid", borderColor: t === "7D" ? "#ea580c" : "#e2e8f0", borderRadius: "6px", padding: "3px 10px", fontSize: "11px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" }}>{t}</button>
                ))}
              </div>
            </div>
            <div className="ap-panel-body">
              <LineChart7Days />
            </div>
          </div>

          {/* Donut Chart */}
          <div className="ap-panel">
            <div className="ap-panel-header">
              <span className="ap-panel-title">🍩 Order Status Breakdown</span>
              <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700" }}>Today · All Zones</span>
            </div>
            <div className="ap-panel-body">
              <DonutStatusChart />
            </div>
          </div>
        </div>

        {/* ── Right Column: Alerts + Live Feed ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* Alerts Panel */}
          <div className="ap-panel">
            <div className="ap-panel-header">
              <span className="ap-panel-title">⚠️ Operational Alerts</span>
              <span style={{ background: "#fee2e2", color: "#b91c1c", fontSize: "10px", fontWeight: "900", padding: "2px 8px", borderRadius: "10px" }}>
                {ALERTS.filter(a => a.type === "critical").length} Critical
              </span>
            </div>
            <div className="ap-panel-body" style={{ padding: "12px 16px" }}>
              {ALERTS.map((alert, i) => (
                <div key={i} className={`ap-alert-item ${alert.type}`}>
                  <span style={{ fontSize: "14px", flexShrink: 0, marginTop: "1px" }}>{alert.icon}</span>
                  <span>{alert.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Order Feed */}
          <div className="ap-panel" style={{ flex: 1 }}>
            <div className="ap-panel-header">
              <span className="ap-panel-title">
                ⚡ Live Dispatch Feed
                {pulse && <span style={{ marginLeft: "8px", display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", animation: "apFadeIn 0.3s ease" }} />}
              </span>
              <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700" }}>Auto-refreshing</span>
            </div>
            <div className="ap-panel-body" style={{ padding: "0 16px" }}>
              {feedItems.map((ord) => (
                <div key={ord.id + ord.time} className="ap-feed-row">
                  <div>
                    <div style={{ fontWeight: "800", color: "#0f172a", fontSize: "12px" }}>{ord.id}</div>
                    <div style={{ color: "#64748b", fontSize: "11px", marginTop: "1px" }}>{ord.restaurant}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span className={`ap-badge ${ord.statusClass}`}>{ord.status}</span>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "3px", fontWeight: "700" }}>
                      Rs. {ord.amount} · {ord.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="ap-panel">
            <div className="ap-panel-header">
              <span className="ap-panel-title">🚀 Quick Actions</span>
            </div>
            <div className="ap-panel-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {[
                { icon: "🏨", label: "Add Restaurant" },
                { icon: "🛵", label: "Assign Rider" },
                { icon: "📢", label: "Send Notification" },
                { icon: "🏷️", label: "Create Coupon" },
              ].map((action) => (
                <button key={action.label} className="ap-btn-ghost" style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center", padding: "10px 8px", fontSize: "12px" }}>
                  <span>{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminOverview;
