import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";

const ROLE_ICONS = {
  superadmin: "👑",
  admin:      "👑",
  hotel:      "🏨",
  rider:      "🛵",
  customer:   "👤",
};

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    if (user && user.role === "customer") {
      fetchCartCount();
    }
  }, [user, location.pathname]);

  async function fetchCartCount() {
    try {
      const res = await api.get("/cart");
      const totalQty = res.data.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
      setCartCount(totalQty);
    } catch (err) {
      // ignore
    }
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function isActive(path) {
    return location.pathname === path ? "active" : "";
  }

  const isMainAdmin = user && ["admin", "superadmin"].includes(user.role);
  const isHotel     = user && (user.role === "hotel" || isMainAdmin);
  const isRider     = user && (user.role === "rider" || isMainAdmin);
  const isCustomer  = user && user.role === "customer";

  return (
    <header className="navbar-wrap">
      <div className="navbar-container">

        {/* Brand Logo & Kathmandu Location Badge */}
        <div className="nav-brand-group">
          <Link to="/" className="logo">
            <span className="logo-icon">🍽️</span>
            Foodie Corner
          </Link>
          <div className="nav-location-tag" title="Kathmandu, Nepal">
            <span className="nav-flag">🇳🇵</span>
            <span>Kathmandu</span>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setNavOpen(!navOpen)}
          aria-label="Toggle navigation"
          style={{
            display: "none",
            background: "none",
            border: "none",
            fontSize: "22px",
            cursor: "pointer",
            marginLeft: "auto",
            padding: "4px 8px",
            color: "#0f172a"
          }}
        >
          {navOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Links */}
        <nav className={`nav-links${navOpen ? " nav-links-open" : ""}`}>
          <Link to="/" className={`nav-link ${isActive("/")}`}>
            Menu
          </Link>

          {/* Customer Links */}
          {isCustomer && (
            <>
              <Link to="/cart" className={`nav-link nav-cart-link ${isActive("/cart")}`}>
                <span>🛒 Cart</span>
                {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
              </Link>
              <Link to="/orders" className={`nav-link ${isActive("/orders")}`}>
                📦 My Orders
              </Link>
            </>
          )}

          {/* Rider Portal Links */}
          {isRider && !isMainAdmin && (
            <>
              <Link to="/rider/orders" className={`nav-link ${isActive("/rider/orders")}`}>
                🛵 Rider Portal
              </Link>
              <Link to="/rider/settings" className={`nav-link ${isActive("/rider/settings")}`}>
                ⚙️ Rider Settings
              </Link>
            </>
          )}{/* Hotel Side Links */}
          {isHotel && !isMainAdmin && (
            <>
              <Link to="/hotel/portal" className={`nav-link ${isActive("/hotel/portal")}`}>
                🏨 Hotel Kitchen Portal
              </Link>
            </>
          )}

          {/* Main Backend Admin Links (Can access EVERYTHING!) */}
          {isMainAdmin && (
            <>
              <Link to="/admin" className={`nav-link ${isActive("/admin")}`}>
                📊 Dashboard
              </Link>
              <Link to="/admin/users" className={`nav-link ${isActive("/admin/users")}`}>
                👑 Users
              </Link>
              <Link to="/admin/foods" className={`nav-link ${isActive("/admin/foods")}`}>
                🍱 Foods
              </Link>
              <Link to="/admin/categories" className={`nav-link ${isActive("/admin/categories")}`}>
                🗂️ Categories
              </Link>
              <Link to="/admin/orders" className={`nav-link ${isActive("/admin/orders")}`}>
                🗃️ Orders
              </Link>
              <Link to="/admin/riders" className={`nav-link ${isActive("/admin/riders")}`}>
                🛵 All Rides
              </Link>
              <Link to="/rider/orders" className={`nav-link ${isActive("/rider/orders")}`}>
                🛵 Rider Portal
              </Link>
            </>
          )}

          {/* Logged Out */}
          {!user && (
            <>
              <Link to="/login" className={`nav-link ${isActive("/login")}`}>
                Sign In
              </Link>
              <Link to="/register" className="nav-register-btn">
                Register Account
              </Link>
            </>
          )}

          {/* User Profile Info & Logout */}
          {user && (
            <div className="nav-user-chip">
              <span className="nav-user-avatar">
                {ROLE_ICONS[user.role] ?? "👤"}
              </span>
              <span className="username">
                Hi, {user.name.split(" ")[0]} ({user.role.toUpperCase()})
              </span>
              <button className="logout-btn" onClick={handleLogout} title="Logout">
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
