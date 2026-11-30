import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";

function SwiggyTopNav({ activePage, onNavigate }) {
  const { cart, setCartOpen, addresses, selectedAddressId, setSelectedAddressId, addAddress } = useCustomer();
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [newAddrText, setNewAddrText] = useState("");
  const [newAddrType, setNewAddrType] = useState("Home");

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const activeAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddrText.trim()) return;
    addAddress(newAddrType, newAddrText);
    setNewAddrText("");
    setShowAddressModal(false);
  };

  return (
    <header className="sw-topnav">
      <div className="sw-topnav-container">
        {/* Brand Logo & Location */}
        <div className="sw-logo-group">
          <button
            onClick={() => onNavigate("home")}
            className="sw-brand-logo"
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <span>🍕</span>
            <span>FoodieApp</span>
          </button>

          {/* Location Selector */}
          <div className="sw-location-picker" onClick={() => setShowAddressModal(true)}>
            <span style={{ color: "#ea580c" }}>📍</span>
            <span style={{ textDecoration: "underline" }}>{activeAddress?.type || "Deliver to"}</span>
            <span style={{ color: "#94a3b8", fontSize: "12px" }}>
              {activeAddress?.text?.slice(0, 25)}... ▾
            </span>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="sw-nav-search">
          <span className="sw-search-icon">🔍</span>
          <input
            type="text"
            className="sw-search-input"
            placeholder="Search for restaurants, biryani, momo, desserts..."
          />
        </div>

        {/* Action Links */}
        <div className="sw-nav-actions">
          <button className="sw-nav-link" onClick={() => onNavigate("history")}>
            <span>📜</span>
            <span>Orders</span>
          </button>

          <button className="sw-nav-link" onClick={() => onNavigate("wallet")}>
            <span>👛</span>
            <span>Wallet</span>
          </button>

          <button className="sw-nav-link" onClick={() => onNavigate("support")}>
            <span>💬</span>
            <span>Help</span>
          </button>

          {/* Cart Icon with Live Counter */}
          <button className="sw-cart-btn" onClick={() => setCartOpen(true)}>
            <span>🛒 Cart</span>
            {totalCartCount > 0 && <span className="sw-cart-badge">{totalCartCount}</span>}
          </button>

          {/* Profile Dropdown */}
          <div style={{ position: "relative" }}>
            <button
              className="sw-nav-link"
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#ea580c",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  fontSize: "14px"
                }}
              >
                A
              </div>
              <span>Aarav ▾</span>
            </button>

            {showProfileDropdown && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "40px",
                  background: "#ffffff",
                  borderRadius: "12px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                  border: "1px solid #cbd5e1",
                  width: "180px",
                  padding: "8px 0",
                  zIndex: 600
                }}
              >
                <button
                  onClick={() => {
                    onNavigate("profile");
                    setShowProfileDropdown(false);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 16px",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    fontSize: "13px",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  👤 My Profile & Saved Cards
                </button>
                <button
                  onClick={() => {
                    onNavigate("wallet");
                    setShowProfileDropdown(false);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 16px",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    fontSize: "13px",
                    fontWeight: "600",
                    cursor: "pointer"
                  }}
                >
                  👛 Wallet Credits
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Address Selection & Add Modal */}
      {showAddressModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 42, 0.5)",
            backdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000
          }}
          onClick={() => setShowAddressModal(false)}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "20px",
              padding: "24px",
              maxWidth: "480px",
              width: "100%",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "800", margin: 0 }}>📍 Select Delivery Address</h3>
              <button onClick={() => setShowAddressModal(false)} style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              {addresses.map((a) => (
                <div
                  key={a.id}
                  onClick={() => {
                    setSelectedAddressId(a.id);
                    setShowAddressModal(false);
                  }}
                  style={{
                    padding: "12px",
                    borderRadius: "10px",
                    border: selectedAddressId === a.id ? "2px solid #ea580c" : "1px solid #cbd5e1",
                    background: selectedAddressId === a.id ? "#fff7ed" : "#f8fafc",
                    cursor: "pointer"
                  }}
                >
                  <strong style={{ fontSize: "14px" }}>{a.type}</strong>
                  <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>{a.text}</div>
                </div>
              ))}
            </div>

            {/* Add New Address Form */}
            <form onSubmit={handleAddAddress} style={{ borderTop: "1px solid #e2e8f0", paddingTop: "14px" }}>
              <div style={{ fontSize: "13px", fontWeight: "800", marginBottom: "8px" }}>Add New Address</div>
              <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
                {["Home", "Work", "Other"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setNewAddrType(t)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "700",
                      border: "1px solid",
                      borderColor: newAddrType === t ? "#ea580c" : "#cbd5e1",
                      background: newAddrType === t ? "#ea580c" : "#fff",
                      color: newAddrType === t ? "#fff" : "#333",
                      cursor: "pointer"
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Full Street address, building number, Kathmandu..."
                value={newAddrText}
                onChange={(e) => setNewAddrText(e.target.value)}
                style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", marginBottom: "10px" }}
              />
              <button type="submit" style={{ width: "100%", background: "#ea580c", color: "#fff", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "800", cursor: "pointer" }}>
                Save & Set Location
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

export default SwiggyTopNav;
