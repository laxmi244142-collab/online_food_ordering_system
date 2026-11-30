import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";
import VegNonVegIcon from "./VegNonVegIcon";

function SwiggyCartDrawer({ onProceedCheckout }) {
  const { cart, cartOpen, setCartOpen, updateCartQty, applyCoupon, appliedCoupon } = useCustomer();
  const [couponCode, setCouponCode] = useState("");
  const [couponMsg, setCouponMsg] = useState("");

  if (!cartOpen) return null;

  const itemTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = 35;
  const packagingFee = 25;
  const taxes = 28;
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const grandTotal = Math.max(0, itemTotal + deliveryFee + packagingFee + taxes - discount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponCode);
    setCouponMsg(res.message);
  };

  return (
    <div className="sw-cart-drawer-overlay" onClick={() => setCartOpen(false)}>
      <div className="sw-cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid #e2e8f0", paddingBottom: "12px" }}>
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: "900", color: "#0f172a", margin: 0 }}>
              🛒 Desktop Live Cart
            </h3>
            <span style={{ fontSize: "12px", color: "#64748b" }}>Kathmandu MoMo Hub</span>
          </div>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", fontSize: "22px", cursor: "pointer", color: "#64748b" }}>
            ✕
          </button>
        </div>

        {/* Cart Item List */}
        {cart.length === 0 ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#64748b" }}>
            <span style={{ fontSize: "48px", marginBottom: "12px" }}>🛒</span>
            <strong style={{ fontSize: "16px", color: "#0f172a" }}>Your Cart is Empty</strong>
            <p style={{ fontSize: "13px", marginTop: "4px" }}>Good food is always cooking! Add dishes from menu.</p>
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px", paddingRight: "4px" }}>
            {cart.map((item) => (
              <div key={item.id} style={{ background: "#f8fafc", padding: "12px", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <VegNonVegIcon isVeg={item.veg} />
                    <span style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a" }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: "14px", fontWeight: "800" }}>Rs. {item.price * item.qty}</span>
                </div>

                {item.customization && (
                  <div style={{ fontSize: "11px", color: "#ea580c", marginTop: "4px", fontWeight: "600" }}>
                    {item.customization.size} • {item.customization.spice}
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>Rs. {item.price} each</div>
                  {/* Stepper */}
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid #cbd5e1", borderRadius: "8px", background: "#ffffff", overflow: "hidden" }}>
                    <button
                      onClick={() => updateCartQty(item.id, -1)}
                      style={{ border: "none", background: "none", padding: "4px 10px", fontSize: "14px", fontWeight: "bold", cursor: "pointer", color: "#ea580c" }}
                    >
                      -
                    </button>
                    <span style={{ fontSize: "13px", fontWeight: "800", padding: "0 6px" }}>{item.qty}</span>
                    <button
                      onClick={() => updateCartQty(item.id, 1)}
                      style={{ border: "none", background: "none", padding: "4px 10px", fontSize: "14px", fontWeight: "bold", cursor: "pointer", color: "#ea580c" }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Coupon Code Section */}
            <form onSubmit={handleApplyCoupon} style={{ background: "#fff7ed", border: "1px dashed #fed7aa", padding: "12px", borderRadius: "10px", marginTop: "12px" }}>
              <div style={{ fontSize: "12px", fontWeight: "800", color: "#c2410c", marginBottom: "6px" }}>🏷️ Apply Coupon Code</div>
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="text"
                  placeholder="Try SWIGGY50"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{ flex: 1, padding: "6px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "12px" }}
                />
                <button type="submit" style={{ background: "#ea580c", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "800", cursor: "pointer" }}>
                  Apply
                </button>
              </div>
              {couponMsg && <div style={{ fontSize: "11px", color: appliedCoupon ? "#16a34a" : "#dc2626", marginTop: "4px", fontWeight: "700" }}>{couponMsg}</div>}
            </form>

            {/* Bill Breakdown */}
            <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #e2e8f0", marginTop: "12px" }}>
              <div style={{ fontSize: "13px", fontWeight: "800", color: "#0f172a", marginBottom: "8px" }}>Bill Summary</div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>
                <span>Item Total</span>
                <span>Rs. {itemTotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>
                <span>Delivery Fee</span>
                <span>Rs. {deliveryFee}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>
                <span>Packaging Fee & Taxes</span>
                <span>Rs. {packagingFee + taxes}</span>
              </div>

              {appliedCoupon && (
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#16a34a", fontWeight: "700", marginBottom: "4px" }}>
                  <span>Coupon Discount ({appliedCoupon.code})</span>
                  <span>- Rs. {appliedCoupon.discount}</span>
                </div>
              )}

              <div style={{ borderTop: "1px solid #cbd5e1", paddingTop: "8px", marginTop: "6px", display: "flex", justifyContent: "space-between", fontSize: "15px", fontWeight: "900", color: "#0f172a" }}>
                <span>To Pay</span>
                <span>Rs. {grandTotal}</span>
              </div>
            </div>
          </div>
        )}

        {/* Footer Checkout CTA */}
        {cart.length > 0 && (
          <button
            onClick={() => {
              setCartOpen(false);
              onProceedCheckout();
            }}
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)",
              color: "#ffffff",
              border: "none",
              borderRadius: "14px",
              padding: "16px",
              fontSize: "16px",
              fontWeight: "900",
              cursor: "pointer",
              marginTop: "16px",
              boxShadow: "0 4px 14px rgba(234, 88, 12, 0.35)",
              display: "flex",
              justify: "space-between",
              alignItems: "center"
            }}
          >
            <span>Proceed to Checkout</span>
            <span>Rs. {grandTotal} ➔</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default SwiggyCartDrawer;
