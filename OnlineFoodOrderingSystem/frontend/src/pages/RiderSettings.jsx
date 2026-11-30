import { useState, useEffect } from "react";
import api from "../api";
import Loader from "../components/Loader";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

function RiderSettings() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const [activeSection, setActiveSection] = useState("profile"); // profile | availability | notifications | nav | earnings | safety | kyc | account | about

  // Rider Profile Form
  const [profile, setProfile] = useState({
    name: user?.name || "Ram Shrestha Rider",
    phone: user?.phone || "9841234567",
    email: user?.email || "rider@food.com",
    vehicle_type: "Motorbike (2-Wheeler)",
    vehicle_number: "Ba 85 Pa 4321",
    esewa_id: "9841234567",
    bank_account: "Nabil Bank - 01200984123",
    emergency_contact: "+977 9801122334 (Brother)",
  });

  // Availability & Zone Preferences
  const [availability, setAvailability] = useState({
    is_online: true,
    preferred_zone: "Thamel & Durbar Marg, Kathmandu",
    work_shift: "Full-Time (09:00 AM - 09:00 PM)",
    order_types: "Food Delivery Only",
  });

  // App Notifications
  const [notifications, setNotifications] = useState({
    order_alerts: true,
    sound_vibration: true,
    payout_alerts: true,
    incentive_alerts: true,
  });

  // Navigation & Preferences
  const [navPrefs, setNavPrefs] = useState({
    map_provider: "OpenStreetMap (In-App Navigation)",
    language: "English / नेपाली",
    distance_unit: "Kilometers (km)",
    dark_theme: false,
  });

  // Earnings & Tax
  const [earnings, setEarnings] = useState({
    payout_schedule: "Weekly (Every Sunday)",
    pan_number: "609841234",
  });

  // Security / Account
  const [twoFactor, setTwoFactor] = useState(false);
  const [saving, setSaving] = useState(false);

  function handleProfileSave(e) {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      showToast("Rider profile & vehicle details updated ✓");
      setSaving(false);
    }, 600);
  }

  function handleDownloadStatement() {
    showToast("Downloading Kathmandu Rider Earnings Statement (PDF)...");
  }

  return (
    <div className="rs-page">

      {/* ── RIDER APP SETTINGS HEADER ───────────────────────── */}
      <div className="rs-header-card">
        <div className="rs-header-left">
          <div className="rs-avatar">🛵</div>
          <div>
            <div className="rs-tag-row">
              <span className="rs-tag">KATHMANDU DELIVERY PARTNER</span>
              <span className="rs-status-pill online">● ONLINE & READY</span>
            </div>
            <h2 className="rs-name">{profile.name}</h2>
            <p className="rs-sub">📱 +977 {profile.phone} • 🏍️ {profile.vehicle_number}</p>
          </div>
        </div>

        <div className="rs-header-right">
          <button className="rs-logout-btn" onClick={logout}>
            🚪 Sign Out
          </button>
        </div>
      </div>

      {/* ── SETTINGS SIDEBAR + CONTENT LAYOUT ────────────────── */}
      <div className="rs-layout">

        {/* Sidebar Nav Pills */}
        <div className="rs-sidebar">
          <button
            className={`rs-nav-btn ${activeSection === "profile" ? "active" : ""}`}
            onClick={() => setActiveSection("profile")}
          >
            👤 1. Profile & Vehicle
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "availability" ? "active" : ""}`}
            onClick={() => setActiveSection("availability")}
          >
            🟢 2. Availability & Zone
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "notifications" ? "active" : ""}`}
            onClick={() => setActiveSection("notifications")}
          >
            🔔 3. Notifications
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "nav" ? "active" : ""}`}
            onClick={() => setActiveSection("nav")}
          >
            🗺️ 4. Navigation & Maps
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "earnings" ? "active" : ""}`}
            onClick={() => setActiveSection("earnings")}
          >
            💳 5. Payouts & Taxes
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "safety" ? "active" : ""}`}
            onClick={() => setActiveSection("safety")}
          >
            🛡️ 6. Safety & Support
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "kyc" ? "active" : ""}`}
            onClick={() => setActiveSection("kyc")}
          >
            📄 7. Documents (KYC)
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "account" ? "active" : ""}`}
            onClick={() => setActiveSection("account")}
          >
            🔐 8. Account & Security
          </button>

          <button
            className={`rs-nav-btn ${activeSection === "about" ? "active" : ""}`}
            onClick={() => setActiveSection("about")}
          >
            ℹ️ 9. About App
          </button>
        </div>

        {/* Settings Content Area */}
        <div className="rs-content">

          {/* 1. PROFILE SETTINGS */}
          {activeSection === "profile" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>👤 1. Profile & Vehicle Settings</h3>
                <p>Manage your delivery partner info, vehicle license plate, and payout accounts</p>
              </div>

              <form onSubmit={handleProfileSave} className="rs-form">
                <div className="rs-form-row">
                  <div className="rs-group">
                    <label>Full Name *</label>
                    <input
                      className="rs-input"
                      type="text"
                      value={profile.name}
                      onChange={e => setProfile({ ...profile, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="rs-group">
                    <label>Kathmandu Phone Number (+977) *</label>
                    <input
                      className="rs-input"
                      type="text"
                      value={profile.phone}
                      onChange={e => setProfile({ ...profile, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="rs-form-row">
                  <div className="rs-group">
                    <label>Vehicle Type</label>

                    <select
                      className="rs-input"
                      value={profile.vehicle_type}
                      onChange={e => setProfile({ ...profile, vehicle_type: e.target.value })}
                    >
                      <option value="Motorbike (2-Wheeler)">Motorbike (2-Wheeler)</option>
                      <option value="Scooter (2-Wheeler)">Scooter (2-Wheeler)</option>
                      <option value="Electric Bicycle (E-Bike)">Electric Bicycle (E-Bike)</option>
                    </select>
                  </div>

                  <div className="rs-group">
                    <label>Vehicle Number Plate *</label>
                    <input
                      className="rs-input"
                      type="text"
                      value={profile.vehicle_number}
                      onChange={e => setProfile({ ...profile, vehicle_number: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="rs-form-row">
                  <div className="rs-group">
                    <label>eSewa Wallet Payout ID</label>
                    <input
                      className="rs-input"
                      type="text"
                      value={profile.esewa_id}
                      onChange={e => setProfile({ ...profile, esewa_id: e.target.value })}
                    />
                  </div>

                  <div className="rs-group">
                    <label>Linked Bank Account (Payouts)</label>
                    <input
                      className="rs-input"
                      type="text"
                      value={profile.bank_account}
                      onChange={e => setProfile({ ...profile, bank_account: e.target.value })}
                    />
                  </div>
                </div>

                <div className="rs-group">
                  <label>Emergency Contact Person & Phone</label>
                  <input
                    className="rs-input"
                    type="text"
                    value={profile.emergency_contact}
                    onChange={e => setProfile({ ...profile, emergency_contact: e.target.value })}
                  />
                </div>

                <button type="submit" className="rs-save-btn" disabled={saving}>
                  {saving ? "Saving Changes…" : "Save Profile & Vehicle Info ✓"}
                </button>
              </form>
            </div>
          )}

          {/* 2. AVAILABILITY & WORK PREFERENCES */}
          {activeSection === "availability" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>🟢 2. Availability & Work Preferences</h3>
                <p>Set master duty switch, preferred Kathmandu work zones, and shift hours</p>
              </div>

              <div className="rs-card-box">
                <div className="rs-toggle-row">
                  <div>
                    <span className="rs-toggle-title">Master Duty Status (Online / Offline)</span>
                    <p className="rs-toggle-sub">Toggle on to receive incoming delivery requests in Kathmandu</p>
                  </div>
                  <button
                    className={`rs-switch ${availability.is_online ? "on" : "off"}`}
                    onClick={() => setAvailability(a => ({ ...a, is_online: !a.is_online }))}
                  >
                    <span className="rs-knob" />
                  </button>
                </div>

                <div className="rs-form-group">
                  <label>Preferred Kathmandu Delivery Hub / Zone</label>
                  <select
                    className="rs-input"
                    value={availability.preferred_zone}
                    onChange={e => setAvailability({ ...availability, preferred_zone: e.target.value })}
                  >
                    <option value="Thamel & Durbar Marg, Kathmandu">Thamel & Durbar Marg, Kathmandu</option>
                    <option value="New Road & Asan, Kathmandu">New Road & Asan, Kathmandu</option>
                    <option value="Patan & Jhamsikhel, Lalitpur">Patan & Jhamsikhel, Lalitpur</option>
                    <option value="Baneshwor & Koteshwor, Kathmandu">Baneshwor & Koteshwor, Kathmandu</option>
                  </select>
                </div>

                <div className="rs-form-group">
                  <label>Working Shift Hours Schedule</label>
                  <select
                    className="rs-input"
                    value={availability.work_shift}
                    onChange={e => setAvailability({ ...availability, work_shift: e.target.value })}
                  >
                    <option value="Full-Time (09:00 AM - 09:00 PM)">Full-Time (09:00 AM - 09:00 PM)</option>
                    <option value="Lunch Peak Shift (11:00 AM - 03:00 PM)">Lunch Peak Shift (11:00 AM - 03:00 PM)</option>
                    <option value="Dinner Peak Shift (05:00 PM - 10:00 PM)">Dinner Peak Shift (05:00 PM - 10:00 PM)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* 3. NOTIFICATIONS */}
          {activeSection === "notifications" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>🔔 3. Notifications & Sound Alerts</h3>
                <p>Configure sound, vibration, and push notification triggers for incoming orders</p>
              </div>

              <div className="rs-card-box">
                <div className="rs-toggle-row">
                  <div>
                    <span className="rs-toggle-title">New Order Alerts</span>
                    <p className="rs-toggle-sub">Play loud ringtone when a new food order arrives</p>
                  </div>
                  <button
                    className={`rs-switch ${notifications.order_alerts ? "on" : "off"}`}
                    onClick={() => setNotifications(n => ({ ...n, order_alerts: !n.order_alerts }))}
                  >
                    <span className="rs-knob" />
                  </button>
                </div>

                <div className="rs-toggle-row">
                  <div>
                    <span className="rs-toggle-title">Earnings & Settlement Notifications</span>
                    <p className="rs-toggle-sub">Receive instant alerts when eSewa / Bank payouts complete</p>
                  </div>
                  <button
                    className={`rs-switch ${notifications.payout_alerts ? "on" : "off"}`}
                    onClick={() => setNotifications(n => ({ ...n, payout_alerts: !n.payout_alerts }))}
                  >
                    <span className="rs-knob" />
                  </button>
                </div>

                <div className="rs-toggle-row">
                  <div>
                    <span className="rs-toggle-title">Peak Surge & Incentive Alerts</span>
                    <p className="rs-toggle-sub">Get notified when extra Rs. bonuses are active in Kathmandu</p>
                  </div>
                  <button
                    className={`rs-switch ${notifications.incentive_alerts ? "on" : "off"}`}
                    onClick={() => setNotifications(n => ({ ...n, incentive_alerts: !n.incentive_alerts }))}
                  >
                    <span className="rs-knob" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 4. NAVIGATION & APP PREFERENCES */}
          {activeSection === "nav" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>🗺️ 4. Navigation & App Preferences</h3>
                <p>Select preferred map navigation provider and app display language</p>
              </div>

              <div className="rs-card-box">
                <div className="rs-form-group">
                  <label>Preferred Map Provider</label>
                  <select
                    className="rs-input"
                    value={navPrefs.map_provider}
                    onChange={e => setNavPrefs({ ...navPrefs, map_provider: e.target.value })}
                  >
                    <option value="OpenStreetMap (In-App Navigation)">OpenStreetMap (In-App Live Navigation)</option>
                    <option value="Google Maps (External App)">Google Maps (External App)</option>
                  </select>
                </div>

                <div className="rs-form-group">
                  <label>App Display Language</label>
                  <select
                    className="rs-input"
                    value={navPrefs.language}
                    onChange={e => setNavPrefs({ ...navPrefs, language: e.target.value })}
                  >
                    <option value="English / नेपाली">English / नेपाली (Nepali)</option>
                    <option value="Nepali Only">नेपाली (Nepali Only)</option>
                    <option value="English Only">English Only</option>
                  </select>
                </div>

                <div className="rs-form-group">
                  <label>Distance Unit</label>
                  <select className="rs-input" value="Kilometers (km)">
                    <option value="Kilometers (km)">Kilometers (km)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* 5. EARNINGS & PAYMENTS */}
          {activeSection === "earnings" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>💳 5. Payouts, Earnings & Tax Details</h3>
                <p>Manage payout schedules, PAN details, and download monthly statements</p>
              </div>

              <div className="rs-card-box">
                <div className="rs-form-group">
                  <label>Payout Schedule Preference</label>
                  <select
                    className="rs-input"
                    value={earnings.payout_schedule}
                    onChange={e => setEarnings({ ...earnings, payout_schedule: e.target.value })}
                  >
                    <option value="Weekly (Every Sunday)">Weekly (Every Sunday)</option>
                    <option value="Daily Instant Payout">Daily Instant Payout</option>
                  </select>
                </div>

                <div className="rs-form-group">
                  <label>PAN Number (Tax Compliance)</label>
                  <input
                    className="rs-input"
                    type="text"
                    value={earnings.pan_number}
                    onChange={e => setEarnings({ ...earnings, pan_number: e.target.value })}
                  />
                </div>

                <button className="rs-action-btn" onClick={handleDownloadStatement}>
                  📥 Download Monthly Earnings Statement (PDF)
                </button>
              </div>
            </div>
          )}

          {/* 6. SAFETY & SUPPORT */}
          {activeSection === "safety" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>🛡️ 6. Rider Safety & Emergency Support</h3>
                <p>Access emergency SOS triggers, rider insurance, and helpline support</p>
              </div>

              <div className="rs-card-box sos">
                <div className="sos-head">
                  <span className="sos-icon">🆘</span>
                  <div>
                    <h4>Emergency SOS Hotline</h4>
                    <p>Pressing SOS immediately alerts Kathmandu Central Police & Rider Safety Desk</p>
                  </div>
                </div>
                <button className="sos-btn" onClick={() => alert("SOS Emergency Signal Triggered! Calling Kathmandu Hotline...")}>
                  🚨 TRIGGER EMERGENCY SOS (+977 100)
                </button>
              </div>

              <div className="rs-card-box">
                <h4>🛡️ Kathmandu Rider Accidental Insurance</h4>
                <p className="sub">Coverage: Up to Rs. 500,000 active medical coverage provided by platform.</p>
                <p className="sub">Policy No: <strong>NP-KTM-RIDER-88741</strong></p>
              </div>
            </div>
          )}

          {/* 7. DOCUMENTS & KYC COMPLIANCE */}
          {activeSection === "kyc" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>📄 7. KYC Documents & Verification Status</h3>
                <p>Status of driving license, vehicle bluebook/RC, and Nepali citizenship</p>
              </div>

              <div className="rs-kyc-grid">
                <div className="rs-kyc-card approved">
                  <span className="kyc-icon">🪪</span>
                  <div>
                    <h4>Nepali Driving License</h4>
                    <span className="kyc-badge">APPROVED ✓</span>
                  </div>
                </div>

                <div className="rs-kyc-card approved">
                  <span className="kyc-icon">📄</span>
                  <div>
                    <h4>Vehicle Bluebook (RC)</h4>
                    <span className="kyc-badge">APPROVED ✓</span>
                  </div>
                </div>

                <div className="rs-kyc-card approved">
                  <span className="kyc-icon">🇳🇵</span>
                  <div>
                    <h4>Nepali Citizenship ID</h4>
                    <span className="kyc-badge">APPROVED ✓</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 8. ACCOUNT & SECURITY */}
          {activeSection === "account" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>🔐 8. Account & Security Settings</h3>
                <p>Manage app login password, two-factor authentication, and sessions</p>
              </div>

              <div className="rs-card-box">
                <div className="rs-toggle-row">
                  <div>
                    <span className="rs-toggle-title">Two-Factor Authentication (2FA)</span>
                    <p className="rs-toggle-sub">Require SMS OTP code for logins</p>
                  </div>
                  <button
                    className={`rs-switch ${twoFactor ? "on" : "off"}`}
                    onClick={() => setTwoFactor(!twoFactor)}
                  >
                    <span className="rs-knob" />
                  </button>
                </div>

                <button className="rs-action-btn" onClick={() => showToast("Password reset link sent to SMS")}>
                  🔑 Change Account Password
                </button>
              </div>
            </div>
          )}

          {/* 9. ABOUT APP */}
          {activeSection === "about" && (
            <div className="rs-section">
              <div className="rs-sec-title">
                <h3>ℹ️ 9. About App & Terms</h3>
                <p>Platform version and Kathmandu delivery partner terms</p>
              </div>

              <div className="rs-card-box">
                <p>App Name: <strong>Foodie Corner — Kathmandu Rider App</strong></p>
                <p>Version: <strong>v2.4.0 (Kathmandu Fleet Edition)</strong></p>
                <p>Developer: <strong>Foodie Corner Nepal Team</strong></p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default RiderSettings;
