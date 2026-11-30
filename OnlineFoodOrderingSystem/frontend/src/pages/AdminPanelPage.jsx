import React, { useState } from "react";
import { AdminProvider, useAdmin } from "../context/AdminContext";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminOverview from "../components/admin/AdminOverview";
import RestaurantManagement from "../components/admin/RestaurantManagement";
import RiderManagement from "../components/admin/RiderManagement";
import CustomerManagement from "../components/admin/CustomerManagement";
import DisputeCenter from "../components/admin/DisputeCenter";
import PricingEngine from "../components/admin/PricingEngine";
import ZoneManager from "../components/admin/ZoneManager";
import ReviewModeration from "../components/admin/ReviewModeration";
import AnalyticsReports from "../components/admin/AnalyticsReports";
import TeamManagement from "../components/admin/TeamManagement";
import PayoutQueue from "../components/admin/PayoutQueue";
import "../components/admin/admin-dashboard.css";

const SECTION_META = {
  overview:     { title: "Dashboard Overview",   icon: "📊" },
  restaurants:  { title: "Restaurant Fleet",     icon: "🏨" },
  riders:       { title: "Rider Fleet & KYC",    icon: "🛵" },
  customers:    { title: "Customer Support",      icon: "👤" },
  disputes:     { title: "Dispute Resolution",    icon: "⚖️" },
  pricing:      { title: "Pricing & Coupons",     icon: "🏷️" },
  zones:        { title: "Logistics Zones",       icon: "🗺️" },
  reviews:      { title: "Review Moderation",     icon: "⭐" },
  analytics:    { title: "Platform Analytics",    icon: "📈" },
  payouts:      { title: "Payout Settlements",    icon: "👛" },
  team:         { title: "Team & Permissions",    icon: "🔑" },
  audit:        { title: "Audit Logs",            icon: "📜" },
};

function AdminPanelContent() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentRole } = useAdmin();
  const meta = SECTION_META[activeSection] || SECTION_META.overview;

  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  const renderActiveSection = () => {
    switch (activeSection) {
      case "restaurants": return <RestaurantManagement />;
      case "riders":      return <RiderManagement />;
      case "customers":   return <CustomerManagement />;
      case "disputes":    return <DisputeCenter />;
      case "pricing":     return <PricingEngine />;
      case "zones":       return <ZoneManager />;
      case "reviews":     return <ReviewModeration />;
      case "analytics":   return <AnalyticsReports />;
      case "payouts":     return <PayoutQueue />;
      case "team":
      case "audit":       return <TeamManagement />;
      case "overview":
      default:            return <AdminOverview />;
    }
  };

  return (
    <div className="ap-layout">
      {/* Mobile sidebar overlay backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 998, display: "none" }}
          className="show-mobile"
        />
      )}

      {/* ── Sidebar ── */}
      <AdminSidebar
        activeSection={activeSection}
        onSelectSection={(sec) => { setActiveSection(sec); setSidebarOpen(false); }}
        mobileOpen={sidebarOpen}
      />

      {/* ── Content Shell (topbar + main) ── */}
      <div className="ap-content-shell">

        {/* ── Top Bar ── */}
        <div className="ap-topbar">
          <div className="ap-topbar-breadcrumb">
            {/* Hamburger for mobile */}
            <button
              className="show-mobile ap-topbar-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ padding: "8px", marginRight: "6px" }}
              aria-label="Toggle menu"
            >
              ☰
            </button>
            <span>Foodie Corner Admin</span>
            <span style={{ color: "#cbd5e1" }}>›</span>
            <span className="ap-topbar-page">{meta.icon} {meta.title}</span>
          </div>

          <div className="ap-topbar-actions">
            {/* Live clock */}
            <div style={{ fontSize: "12px", fontWeight: "700", color: "#64748b", background: "#f8fafc", border: "1px solid #e2e8f0", padding: "7px 14px", borderRadius: "9px" }}>
              🕐 {timeStr} · {dateStr}
            </div>

            {/* Status pill */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "7px 14px", borderRadius: "9px" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#16a34a", boxShadow: "0 0 0 3px rgba(22,163,74,0.2)", display: "inline-block" }} />
              <span style={{ fontSize: "12px", fontWeight: "800", color: "#15803d" }}>Live</span>
            </div>

            {/* Notifications */}
            <button className="ap-topbar-btn" style={{ position: "relative" }}>
              🔔
              <span style={{ position: "absolute", top: "-4px", right: "-4px", background: "#ef4444", color: "#fff", fontSize: "9px", fontWeight: "900", width: "16px", height: "16px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>3</span>
            </button>

            {/* Role badge */}
            <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", padding: "7px 14px", borderRadius: "9px", fontSize: "12px", fontWeight: "800", color: "#1d4ed8" }}>
              👑 {currentRole.label}
            </div>

            {/* Avatar */}
            <div className="ap-topbar-avatar" title="Admin Account">A</div>
          </div>
        </div>

        {/* ── Page Main Content ── */}
        <main className="ap-main">
          <div className="ap-page-header">
            <div>
              <h1 className="ap-page-title">{meta.icon} {meta.title}</h1>
              <p className="ap-page-sub">
                Logged in as <strong>{currentRole.label}</strong>
                <span style={{ color: "#cbd5e1", margin: "0 6px" }}>·</span>
                <span style={{ color: "#16a34a", fontWeight: "700" }}>● Full Audit Logging Active</span>
              </p>
            </div>

            {activeSection === "overview" && (
              <div style={{ display: "flex", gap: "10px" }}>
                <button className="ap-btn-ghost">⬇ Export PDF</button>
                <button className="ap-btn-primary">⟳ Refresh Data</button>
              </div>
            )}
          </div>

          {renderActiveSection()}
        </main>
      </div>
    </div>
  );
}

function AdminPanelPage() {
  return (
    <AdminProvider>
      <AdminPanelContent />
    </AdminProvider>
  );
}

export default AdminPanelPage;
