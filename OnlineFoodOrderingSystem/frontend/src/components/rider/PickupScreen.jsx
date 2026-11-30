import React from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";

function PickupScreen() {
  const { order, markPickedUp, isFetchingCustomer } = useRiderOrder();

  if (!order) return null;

  const handleCallRestaurant = () => {
    window.location.href = `tel:${order.restaurant.phone}`;
  };

  const handleNavigateRestaurant = () => {
    const encoded = encodeURIComponent(`${order.restaurant.name}, ${order.restaurant.address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encoded}`, "_blank");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Restaurant Navigation Card */}
      <div className="rf-card">
        <div className="rf-card-header">
          <div className="rf-card-title">
            <span>🍳</span> Step 1: Restaurant Pickup
          </div>
          <span className="rf-badge-order-id">{order.orderId}</span>
        </div>

        <h2 className="rf-entity-name">{order.restaurant.name}</h2>
        <div className="rf-entity-address">
          <span>📍</span>
          <span>{order.restaurant.address}</span>
        </div>

        <div style={{ background: "#f8fafc", padding: "10px 12px", borderRadius: "10px", margin: "10px 0" }}>
          <div style={{ fontSize: "12px", fontWeight: "700", color: "#475569", marginBottom: "6px" }}>
            📦 Order Items ({order.restaurant.itemsCount} items)
          </div>
          <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "13px", color: "#334155" }}>
            {order.restaurant.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Action Buttons for Restaurant */}
        <div className="rf-action-buttons">
          <button className="rf-secondary-btn" onClick={handleCallRestaurant}>
            <span>📞</span> Call Restaurant
          </button>
          <button className="rf-secondary-btn" onClick={handleNavigateRestaurant}>
            <span>🗺️</span> Navigate Map
          </button>
        </div>
      </div>

      {/* Security Rule Gating Box */}
      <div className="rf-security-gated-box">
        🔒 <strong>Privacy Gating Active</strong>: Customer delivery address & details are hidden until food is picked up.
      </div>

      {/* Primary Action Button */}
      <button
        className="rf-primary-bottom-btn"
        onClick={markPickedUp}
        disabled={isFetchingCustomer}
        style={{ marginTop: "auto" }}
      >
        {isFetchingCustomer ? (
          <>⌛ Fetching Customer Info...</>
        ) : (
          <>🛍️ Mark Picked Up & View Customer</>
        )}
      </button>
    </div>
  );
}

export default PickupScreen;
