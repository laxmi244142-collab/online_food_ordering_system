import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const { login }  = useAuth();
  const navigate   = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoggingIn(true);

    try {
      const res = await api.post("/auth/login", { email, password });
      const user = res.data.user;

      login(res.data.token, user);

      // Route based on user role
      if (user.role === "admin" || user.role === "superadmin") {
        navigate("/admin/users");
      } else if (user.role === "hotel") {
        navigate("/hotel/portal");
      } else if (user.role === "rider") {
        navigate("/rider/orders");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      setLoggingIn(false);
    }
  }

  // Quick fill helper for testing demo roles
  function quickFill(demoEmail, demoPass) {
    setEmail(demoEmail);
    setPassword(demoPass);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <span className="auth-icon">🔑</span>
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-sub">Sign in to your account to continue</p>
        </div>

        {error && <div className="auth-error-banner">⚠️ {error}</div>}

        {/* Demo Account Chips */}
        <div className="demo-accounts-box">
          <span className="demo-title">Quick Demo Sign In:</span>
          <div className="demo-chips">
            <button
              type="button"
              className="demo-chip superadmin"
              onClick={() => quickFill("admin@food.com", "admin123")}
              title="Main Backend Admin"
            >
              👑 Main Admin
            </button>
            <button
              type="button"
              className="demo-chip hotel"
              onClick={() => quickFill("hotel@food.com", "admin123")}
              title="Hotel / Kitchen Admin"
            >
              🏨 Hotel Side
            </button>
            <button
              type="button"
              className="demo-chip rider"
              onClick={() => quickFill("rider@food.com", "admin123")}
              title="Rider Delivery Partner"
            >
              🛵 Rider Partner
            </button>
            <button
              type="button"
              className="demo-chip customer"
              onClick={() => quickFill("rahul@gmail.com", "user123")}
              title="Customer User"
            >
              🛒 Customer
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-form-group">
            <label className="auth-label" htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              className="auth-input"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              className="auth-input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loggingIn}>
            {loggingIn ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <div className="auth-footer-link">
          Don't have an account? <Link to="/register">Register Here →</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
