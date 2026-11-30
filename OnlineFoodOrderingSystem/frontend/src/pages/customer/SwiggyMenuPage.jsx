import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";
import VegNonVegIcon from "../../components/customer/VegNonVegIcon";
import StarRating from "../../components/customer/StarRating";
import CustomizationModal from "../../components/customer/CustomizationModal";

function SwiggyMenuPage({ restaurant, onProceedCheckout }) {
  const { menuCategories, cart, addToCart, updateCartQty, setCartOpen } = useCustomer();
  const [customizingItem, setCustomizingItem] = useState(null);

  if (!restaurant) return null;

  const itemTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const getItemCartQty = (id) => {
    const found = cart.find((i) => i.id === id);
    return found ? found.qty : 0;
  };

  const handleAddClick = (item) => {
    if (item.customizable) {
      setCustomizingItem(item);
    } else {
      addToCart(item);
    }
  };

  return (
    <div className="sw-page-content">
      {/* Restaurant Header Banner */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          border: "1px solid #e2e8f0",
          padding: "24px",
          marginBottom: "24px",
          boxShadow: "0 4px 14px rgba(0, 0, 0, 0.02)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: "900", color: "#0f172a", margin: "0 0 6px 0" }}>
            {restaurant.name}
          </h1>
          <div style={{ fontSize: "14px", color: "#64748b", margin: "0 0 10px 0" }}>
            {restaurant.cuisine} • 📍 {restaurant.address}
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <StarRating rating={restaurant.rating} size={16} />
            <span style={{ fontSize: "13px", fontWeight: "700", color: "#334155" }}>
              ⏱️ {restaurant.deliveryTime}
            </span>
            <span style={{ fontSize: "13px", color: "#64748b" }}>
              • {restaurant.costForTwo}
            </span>
          </div>
        </div>

        <div style={{ width: "120px", height: "90px", borderRadius: "12px", overflow: "hidden" }}>
          <img src={restaurant.image} alt={restaurant.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>

      {/* 2-Column Layout: Left Menu (70%) + Right Sticky Cart Panel (30%) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "28px", alignItems: "start" }}>
        {/* Left Menu Section */}
        <div>
          {menuCategories.map((cat, idx) => (
            <div key={idx} style={{ marginBottom: "32px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginBottom: "16px", borderBottom: "2px solid #f1f5f9", paddingBottom: "8px" }}>
                {cat.name} ({cat.items.length})
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {cat.items.map((item) => {
                  const currentQty = getItemCartQty(item.id);
                  return (
                    <div
                      key={item.id}
                      style={{
                        background: "#ffffff",
                        borderRadius: "16px",
                        border: "1px solid #e2e8f0",
                        padding: "16px 20px",
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "16px",
                        alignItems: "center",
                        transition: "box-shadow 0.2s"
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                          <VegNonVegIcon isVeg={item.veg} />
                          <strong style={{ fontSize: "16px", color: "#0f172a" }}>{item.name}</strong>
                        </div>

                        <div style={{ fontSize: "15px", fontWeight: "800", color: "#334155", marginBottom: "6px" }}>
                          Rs. {item.price}
                        </div>

                        <p style={{ fontSize: "12px", color: "#64748b", margin: 0, lineHeight: "1.4", maxWidth: "480px" }}>
                          {item.description}
                        </p>
                      </div>

                      {/* Right Item Image & Add Button */}
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                        <img src={item.image} alt={item.name} style={{ width: "100px", height: "85px", borderRadius: "12px", objectFit: "cover" }} />

                        {currentQty === 0 ? (
                          <button
                            onClick={() => handleAddClick(item)}
                            style={{
                              position: "absolute",
                              bottom: "-12px",
                              background: "#ffffff",
                              color: "#16a34a",
                              border: "1px solid #16a34a",
                              borderRadius: "8px",
                              padding: "6px 20px",
                              fontSize: "13px",
                              fontWeight: "900",
                              cursor: "pointer",
                              boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
                            }}
                          >
                            ADD {item.customizable && "+"}
                          </button>
                        ) : (
                          <div
                            style={{
                              position: "absolute",
                              bottom: "-12px",
                              background: "#16a34a",
                              color: "#ffffff",
                              borderRadius: "8px",
                              padding: "4px 8px",
                              fontSize: "13px",
                              fontWeight: "900",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              boxShadow: "0 4px 10px rgba(22, 163, 74, 0.3)"
                            }}
                          >
                            <button onClick={() => updateCartQty(item.id, -1)} style={{ background: "none", border: "none", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>-</button>
                            <span>{currentQty}</span>
                            <button onClick={() => updateCartQty(item.id, 1)} style={{ background: "none", border: "none", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>+</button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Sticky Cart Panel */}
        <div style={{ position: "sticky", top: "90px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontSize: "16px", fontWeight: "900", color: "#0f172a", margin: "0 0 12px 0", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
            🛒 Cart ({cart.reduce((sum, i) => sum + i.qty, 0)} items)
          </h3>

          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "20px 0", color: "#64748b" }}>
              <span style={{ fontSize: "32px", display: "block", marginBottom: "6px" }}>🍽️</span>
              <div style={{ fontSize: "13px", fontWeight: "700" }}>Cart is empty</div>
              <p style={{ fontSize: "11px", margin: "4px 0 0 0" }}>Add items from menu to start order.</p>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px", maxHeight: "240px", overflowY: "auto" }}>
                {cart.map((i) => (
                  <div key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <VegNonVegIcon isVeg={i.veg} />
                      <span style={{ fontWeight: "700" }}>{i.name}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "12px", color: "#64748b" }}>x{i.qty}</span>
                      <strong style={{ fontSize: "13px" }}>Rs. {i.price * i.qty}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "12px", marginBottom: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: "900", color: "#0f172a" }}>
                  <span>Subtotal</span>
                  <span>Rs. {itemTotal}</span>
                </div>
              </div>

              <button
                onClick={() => onProceedCheckout()}
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px",
                  fontSize: "14px",
                  fontWeight: "900",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(234, 88, 12, 0.3)"
                }}
              >
                Proceed to Checkout ➔
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Customization Dialog */}
      <CustomizationModal
        isOpen={Boolean(customizingItem)}
        item={customizingItem}
        onConfirm={(item, custom) => addToCart(item, custom)}
        onClose={() => setCustomizingItem(null)}
      />
    </div>
  );
}

export default SwiggyMenuPage;
