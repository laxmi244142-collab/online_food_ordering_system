import React, { useState } from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";
import OtpModal from "./OtpModal";

function DropScreen() {
  const { order } = useRiderOrder();
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);

  if (!order || !order.customer) return null;

  const handleCallCustomer = () => {
    window.location.href = `tel:${order.customer.phone}`;
  };

  const handleNavigateCustomer = () => {
    const encoded = encodeURIComponent(order.customer.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encoded}`, "_blank");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Payment Info Block */}
      {order.paymentMode === "COD" ? (
        <div className="rf-badge-cod">
          <div>
            <div className="rf-badge-cod-title">💵 Cash on Delivery Order</div>
            <div style={{ fontSize: "12px", opacity: 0.9 }}>Collect cash from customer at doorstep</div>
          </div>
          <div className="rf-badge-cod-amount">Rs. {order.amountToCollect}</div>
        </div>
      ) : (
        <div className="rf-badge-prepaid">
          <div>
            <div style={{ fontSize: "12px", fontWeight: "800", textTransform: "uppercase" }}>
              💳 Online Prepaid Order
            </div>
            <div style={{ fontSize: "12px", opacity: 0.9 }}>Do NOT collect any cash from customer</div>
          </div>
          <div style={{ fontSize: "20px", fontWeight: "800" }}>Rs. 0</div>
        </div>
      )}

      {/* Customer Delivery Details Card */}
      <div className="rf-card">
        <div className="rf-card-header">
          <div className="rf-card-title" style={{ color: "#0284c7" }}>
            <span>🏠</span> Step 2: Customer Delivery
          </div>
          <span className="rf-badge-order-id">{order.orderId}</span>
        </div>

        <h2 className="rf-entity-name">👤 {order.customer.name}</h2>

        <div className="rf-entity-address">
          <span>📍</span>
          <span>{order.customer.address}</span>
        </div>

        <div style={{ display: "flex", gap: "12px", margin: "10px 0", fontSize: "12px" }}>
          <div style={{ background: "#f1f5f9", padding: "6px 10px", borderRadius: "8px" }}>
            <strong>Drop distance:</strong> {order.customer.dropDistance}
          </div>
          <div style={{ background: "#f1f5f9", padding: "6px 10px", borderRadius: "8px" }}>
            <strong>Phone:</strong> {order.customer.phone}
          </div>
        </div>

        {/* Call & Navigate Action Buttons */}
        <div className="rf-action-buttons">
          <button className="rf-secondary-btn" onClick={handleCallCustomer}>
            <span>📞</span> Call Customer
          </button>
          <button className="rf-secondary-btn" onClick={handleNavigateCustomer}>
            <span>🗺️</span> Navigate Address
          </button>
        </div>
      </div>

      {/* Primary Action Button */}
      <button
        className="rf-primary-bottom-btn"
        onClick={() => setIsOtpModalOpen(true)}
        style={{ marginTop: "auto" }}
      >
        🔑 Enter OTP & Complete Delivery
      </button>

      {/* 4-Digit OTP Modal */}
      <OtpModal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
      />
    </div>
  );
}

export default DropScreen;
