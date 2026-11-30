import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";

function SwiggyCheckoutPage({ onOrderPlaced }) {
  const {
    cart,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    appliedCoupon,
    placeOrder
  } = useCustomer();

  const [tipAmount, setTipAmount] = useState(30);
  const [deliveryNotes, setDeliveryNotes] = useState("Please leave package at security counter");
  const [paymentMethod, setPaymentMethod] = useState("UPI"); // UPI | CARD | COD

  const itemTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = 35;
  const packagingFee = 25;
  const taxes = 28;
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalTotal = Math.max(0, itemTotal + deliveryFee + packagingFee + taxes + tipAmount - discount);

  const activeAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handlePlaceOrderSubmit = (e) => {
    e.preventDefault();
    const newOrderId = placeOrder(activeAddress?.text, paymentMethod, tipAmount, deliveryNotes);
    onOrderPlaced(newOrderId);
  };

  return (
    <div className="sw-page-content">
      <h1 style={{ fontSize: "24px", fontWeight: "900", color: "#0f172a", marginBottom: "20px" }}>
        💳 Order Checkout
      </h1>

      {/* 2-Column Desktop Layout */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "28px", alignItems: "start" }}>
        {/* Left Form Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Delivery Address Section */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 12px 0" }}>
              📍 Select Delivery Address
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {addresses.map((a) => (
                <div
                  key={a.id}
                  onClick={() => setSelectedAddressId(a.id)}
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    border: "2px solid",
                    borderColor: selectedAddressId === a.id ? "#ea580c" : "#e2e8f0",
                    background: selectedAddressId === a.id ? "#fff7ed" : "#f8fafc",
                    cursor: "pointer"
                  }}
                >
                  <strong style={{ fontSize: "14px", color: "#0f172a" }}>{a.type}</strong>
                  <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px", lineHeight: "1.4" }}>
                    {a.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Instructions */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 10px 0" }}>
              📝 Delivery Instructions & Notes
            </h3>
            <input
              type="text"
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              placeholder="e.g. Leave at door, ring bell twice..."
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>

          {/* Rider Tip Selector */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
              🛵 Tip Delivery Partner
            </h3>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 10px 0" }}>
              100% of the tip goes directly to your delivery partner.
            </p>

            <div style={{ display: "flex", gap: "10px" }}>
              {[0, 20, 30, 50].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setTipAmount(amt)}
                  style={{
                    flex: 1,
                    padding: "8px",
                    borderRadius: "8px",
                    border: "1px solid",
                    borderColor: tipAmount === amt ? "#ea580c" : "#cbd5e1",
                    background: tipAmount === amt ? "#fff7ed" : "#ffffff",
                    color: tipAmount === amt ? "#ea580c" : "#334155",
                    fontSize: "13px",
                    fontWeight: "800",
                    cursor: "pointer"
                  }}
                >
                  {amt === 0 ? "No Tip" : `Rs. ${amt}`}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method Radio Cards */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: "0 0 12px 0" }}>
              💳 Payment Method
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { id: "UPI", title: "UPI Instant Payment", sub: "eSewa / Khalti / PhonePe (UPI ****@nabil)" },
                { id: "CARD", title: "Credit / Debit Card", sub: "Saved Visa card ending 4821" },
                { id: "COD", title: "Cash on Delivery", sub: "Pay cash to rider at doorstep" }
              ].map((pm) => (
                <label
                  key={pm.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid",
                    borderColor: paymentMethod === pm.id ? "#ea580c" : "#cbd5e1",
                    background: paymentMethod === pm.id ? "#fff7ed" : "#f8fafc",
                    cursor: "pointer"
                  }}
                >
                  <input
                    type="radio"
                    name="pm"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                  />
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a" }}>{pm.title}</div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>{pm.sub}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sticky Bill Summary */}
        <div style={{ position: "sticky", top: "90px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "900", color: "#0f172a", margin: "0 0 12px 0", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
            📋 Final Bill Breakdown
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px", color: "#64748b", marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Item Total</span>
              <span>Rs. {itemTotal}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Delivery Fee</span>
              <span>Rs. {deliveryFee}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Packaging & Taxes</span>
              <span>Rs. {packagingFee + taxes}</span>
            </div>
            {tipAmount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", color: "#0284c7" }}>
                <span>Delivery Partner Tip</span>
                <span>Rs. {tipAmount}</span>
              </div>
            )}
            {discount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a", fontWeight: "700" }}>
                <span>Coupon Discount</span>
                <span>- Rs. {discount}</span>
              </div>
            )}
          </div>

          <div style={{ borderTop: "2px solid #e2e8f0", paddingTop: "10px", display: "flex", justifyContent: "space-between", fontSize: "18px", fontWeight: "900", color: "#0f172a", marginBottom: "16px" }}>
            <span>Total Payable</span>
            <span>Rs. {finalTotal}</span>
          </div>

          <button
            onClick={handlePlaceOrderSubmit}
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              color: "#ffffff",
              border: "none",
              borderRadius: "14px",
              padding: "16px",
              fontSize: "16px",
              fontWeight: "900",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(22, 163, 74, 0.35)"
            }}
          >
            ✓ Place Order & Track Live ➔
          </button>
        </div>
      </div>
    </div>
  );
}

export default SwiggyCheckoutPage;
