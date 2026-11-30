import { useState, useEffect } from "react";
import api from "../api";
import Loader from "../components/Loader";
import { useToast } from "../context/ToastContext";

const ROLE_BADGES = {
  superadmin: { label: "👑 Main Admin", bg: "#fef3c7", color: "#92400e", border: "#fde68a" },
  admin:      { label: "👑 Main Admin", bg: "#fef3c7", color: "#92400e", border: "#fde68a" },
  hotel:      { label: "🏨 Hotel Side", bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe" },
  rider:      { label: "🛵 Rider Partner", bg: "#f5f3ff", color: "#6b21a8", border: "#ddd6fe" },
  customer:   { label: "🛒 Customer",   bg: "#ecfdf5", color: "#065f46", border: "#a7f3d0" },
};

function getBadge(role) {
  return ROLE_BADGES[role?.toLowerCase()] ?? ROLE_BADGES["customer"];
}

function fmtDate(dateStr) {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

function AdminUsers() {
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const { showToast } = useToast();

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const res = await api.get("/auth/users");
      setUsers(res.data);
    } catch (err) {
      showToast(err.response?.data?.message || "Could not load users", "error");
    }
    setLoading(false);
  }

  async function handleRoleChange(userId, newRole) {
    setUpdatingId(userId);
    try {
      await api.put(`/auth/users/${userId}/role`, { role: newRole });
      showToast(`User role updated to ${newRole.toUpperCase()} ✓`);
      await loadUsers();
    } catch (err) {
      showToast(err.response?.data?.message || "Could not update role", "error");
    }
    setUpdatingId(null);
  }

  async function handleDeleteUser(userId, userName) {
    if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) return;
    setUpdatingId(userId);
    try {
      await api.delete(`/auth/users/${userId}`);
      showToast("User account deleted ✓");
      await loadUsers();
    } catch (err) {
      showToast(err.response?.data?.message || "Could not delete user", "error");
    }
    setUpdatingId(null);
  }

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role.toLowerCase() === roleFilter.toLowerCase();
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.includes(q) ||
      u.address.toLowerCase().includes(q);

    return matchesRole && matchesQuery;
  });

  const countByRole = {
    customer: users.filter(u => u.role === "customer").length,
    hotel:    users.filter(u => u.role === "hotel").length,
    rider:    users.filter(u => u.role === "rider").length,
    admin:    users.filter(u => ["admin", "superadmin"].includes(u.role)).length,
  };

  if (loading) return <Loader text="Loading all system users…" />;

  return (
    <div className="au-page">

      {/* ── PAGE HEADER ─────────────────────────────────────── */}
      <div className="au-header">
        <div className="au-header-left">
          <span className="au-header-icon">👑</span>
          <div>
            <h2 className="au-title">Main Admin — User Management</h2>
            <p className="au-subtitle">View and control all registered Customers, Hotels, Riders & Admins</p>
          </div>
        </div>
      </div>

      {/* ── STAT STRIP ─────────────────────────────────────── */}
      <div className="au-stat-strip">
        <div className="au-stat">
          <span className="au-stat-num">{users.length}</span>
          <span className="au-stat-label">Total Users</span>
        </div>
        <div className="au-stat-div" />
        <div className="au-stat">
          <span className="au-stat-num green">{countByRole.customer}</span>
          <span className="au-stat-label">Customers</span>
        </div>
        <div className="au-stat-div" />
        <div className="au-stat">
          <span className="au-stat-num blue">{countByRole.hotel}</span>
          <span className="au-stat-label">Hotel Admins</span>
        </div>
        <div className="au-stat-div" />
        <div className="au-stat">
          <span className="au-stat-num purple">{countByRole.rider}</span>
          <span className="au-stat-label">Rider Partners</span>
        </div>
        <div className="au-stat-div" />
        <div className="au-stat">
          <span className="au-stat-num amber">{countByRole.admin}</span>
          <span className="au-stat-label">Main Admins</span>
        </div>
      </div>

      {/* ── TOOLBAR: FILTER & SEARCH ─────────────────────────── */}
      <div className="au-toolbar">
        <div className="au-role-pills">
          {["all", "customer", "hotel", "rider", "admin"].map((r) => (
            <button
              key={r}
              className={`au-pill ${roleFilter === r ? "active" : ""}`}
              onClick={() => setRoleFilter(r)}
            >
              {r === "all" ? "👥 All Users" : getBadge(r).label}
            </button>
          ))}
        </div>

        <div className="au-search-wrap">
          <span className="au-search-icon">🔍</span>
          <input
            className="au-search-input"
            type="text"
            placeholder="Search by name, email, phone, address…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="au-search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>
      </div>

      <p className="au-count-text">
        Showing <strong>{filteredUsers.length}</strong> user account{filteredUsers.length === 1 ? "" : "s"}
      </p>

      {/* ── USER LIST GRID / CARDS ──────────────────────────── */}
      <div className="au-user-list">
        {filteredUsers.map((u, index) => {
          const badge = getBadge(u.role);
          const isBusy = updatingId === u.id;

          return (
            <div className={`au-user-card ${isBusy ? "busy" : ""}`} key={u.id} style={{ "--i": index }}>

              <div className="au-card-head">
                <div className="au-user-avatar-circle">
                  {u.name.charAt(0).toUpperCase()}
                </div>
                <div className="au-user-main-info">
                  <h4 className="au-user-name">{u.name}</h4>
                  <span className="au-user-email">✉️ {u.email}</span>
                </div>
                <span
                  className="au-role-badge"
                  style={{ background: badge.bg, color: badge.color, borderColor: badge.border }}
                >
                  {badge.label}
                </span>
              </div>

              <div className="au-card-body">
                <div className="au-info-row">
                  <span className="au-info-label">📞 Phone:</span>
                  <span className="au-info-val">{u.phone}</span>
                </div>
                <div className="au-info-row">
                  <span className="au-info-label">📍 Address:</span>
                  <span className="au-info-val">{u.address}</span>
                </div>
                <div className="au-info-row">
                  <span className="au-info-label">🗓️ Joined:</span>
                  <span className="au-info-val">{fmtDate(u.created_at)}</span>
                </div>
              </div>

              <div className="au-card-footer">
                <div className="au-role-selector-wrap">
                  <label htmlFor={`role-sel-${u.id}`}>Change Role:</label>
                  <select
                    id={`role-sel-${u.id}`}
                    className="au-role-select"
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    disabled={isBusy}
                  >
                    <option value="customer">🛒 Customer</option>
                    <option value="hotel">🏨 Hotel Side</option>
                    <option value="rider">🛵 Rider Partner</option>
                    <option value="admin">👑 Main Admin</option>
                  </select>
                </div>

                <button
                  className="au-delete-user-btn"
                  onClick={() => handleDeleteUser(u.id, u.name)}
                  disabled={isBusy}
                  title="Delete user account"
                >
                  🗑️ Delete
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

export default AdminUsers;
