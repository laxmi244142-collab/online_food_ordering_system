import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useToast } from "../context/ToastContext";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    role: "customer", // default role
  });

  const [error, setError]     = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { showToast } = useToast();
  const navigate      = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRoleSelect(role) {
    setForm((prev) => ({ ...prev, role }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/auth/register", form);
      showToast(res.data.message);
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card reg-card">

        <div className="auth-header">
          <span className="auth-icon">📝</span>
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-sub">Select your role and enter your details to sign up</p>
        </div>

        {error && <div className="auth-error-banner">⚠️ {error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">

          {/* ── ROLE SELECTOR CARDS ── */}
          <div className="auth-form-group">
            <label className="auth-label">Account Type (Role) *</label>
            <div className="role-selector-grid">

              {/* Customer Role */}
              <div
                className={`role-option-card ${form.role === "customer" ? "selected" : ""}`}
                onClick={() => handleRoleSelect("customer")}
                role="button"
                tabIndex={0}
              >
                <span className="role-icon">🛒</span>
                <div className="role-info">
                  <span className="role-title">Customer</span>
                  <span className="role-desc">Order food, track delivery in Kathmandu</span>
                </div>
              </div>

              {/* Hotel / Restaurant Role */}
              <div
                className={`role-option-card ${form.role === "hotel" ? "selected" : ""}`}
                onClick={() => handleRoleSelect("hotel")}
                role="button"
                tabIndex={0}
              >
                <span className="role-icon">🏨</span>
                <div className="role-info">
                  <span className="role-title">Hotel / Kitchen</span>
                  <span className="role-desc">Manage menu items, prices & orders</span>
                </div>
              </div>

              {/* Rider Role */}
              <div
                className={`role-option-card ${form.role === "rider" ? "selected" : ""}`}
                onClick={() => handleRoleSelect("rider")}
                role="button"
                tabIndex={0}
              >
                <span className="role-icon">🛵</span>
                <div className="role-info">
                  <span className="role-title">Rider Partner</span>
                  <span className="role-desc">Deliver orders & update live GPS map</span>
                </div>
              </div>

            </div>
          </div>

          <div className="auth-form-row">
            <div className="auth-form-group">
              <label className="auth-label" htmlFor="reg-name">Full Name *</label>
              <input
                id="reg-name"
                className="auth-input"
                type="text"
                name="name"
                placeholder="e.g. Rahul Sharma"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-form-group">
              <label className="auth-label" htmlFor="reg-email">Email Address *</label>
              <input
                id="reg-email"
                className="auth-input"
                type="email"
                name="email"
                placeholder="name@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="auth-form-row">
            <div className="auth-form-group">
              <label className="auth-label" htmlFor="reg-phone">Phone Number *</label>
              <input
                id="reg-phone"
                className="auth-input"
                type="text"
                name="phone"
                placeholder="+977 9841234567"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-form-group">
              <label className="auth-label" htmlFor="reg-pass">Password *</label>
              <input
                id="reg-pass"
                className="auth-input"
                type="password"
                name="password"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="auth-form-group">
            <label className="auth-label" htmlFor="reg-address">Location / Address *</label>
            <textarea
              id="reg-address"
              className="auth-input auth-textarea"
              name="address"
              rows="2"
              placeholder="e.g. Thamel, Kathmandu, Nepal"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={submitting}>
            {submitting ? "Creating Account…" : `Register as ${form.role.toUpperCase()}`}
          </button>

        </form>

        <div className="auth-footer-link">
          Already have an account? <Link to="/login">Sign In →</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;
