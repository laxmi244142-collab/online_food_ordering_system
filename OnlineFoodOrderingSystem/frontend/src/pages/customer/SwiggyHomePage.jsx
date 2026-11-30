import React, { useState } from "react";
import { useCustomer } from "../../context/CustomerContext";
import StarRating from "../../components/customer/StarRating";

const CUISINE_CHIPS = [
  { name: "All Dishes", icon: "🍽️" },
  { name: "MoMo", icon: "🥟" },
  { name: "Biryani", icon: "🍲" },
  { name: "Pizza", icon: "🍕" },
  { name: "Burgers", icon: "🍔" },
  { name: "Newari Khaja", icon: "🥣" },
  { name: "Desserts", icon: "🍰" }
];

function SwiggyHomePage({ onSelectRestaurant }) {
  const { restaurants } = useCustomer();

  const [selectedChip, setSelectedChip] = useState("All Dishes");
  const [pureVegOnly, setPureVegOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const filteredRestaurants = restaurants.filter((r) => {
    if (pureVegOnly && !r.vegOnly) return false;
    if (minRating > 0 && r.rating < minRating) return false;
    if (selectedChip !== "All Dishes" && !r.cuisine.toLowerCase().includes(selectedChip.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="sw-page-content">
      {/* Hero Offers Banner Carousel */}
      <div
        style={{
          background: "linear-gradient(135deg, #ea580c 0%, #c2410c 100%)",
          color: "#ffffff",
          borderRadius: "24px",
          padding: "36px 40px",
          marginBottom: "32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 8px 24px rgba(234, 88, 12, 0.2)"
        }}
      >
        <div>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "800", textTransform: "uppercase" }}>
            🔥 SPECIAL KATHMANDU PROMO
          </span>
          <h1 style={{ fontSize: "36px", fontWeight: "900", margin: "12px 0 6px 0", lineHeight: 1.1 }}>
            50% OFF up to Rs. 100
          </h1>
          <p style={{ fontSize: "15px", opacity: 0.9, margin: 0 }}>
            Use code <strong>SWIGGY50</strong> on your first order. Free delivery on orders &gt; Rs 300.
          </p>
        </div>
        <span style={{ fontSize: "72px" }}>🥟</span>
      </div>

      {/* Category / Mind Cuisine Filter Chips */}
      <div style={{ marginBottom: "28px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a", marginBottom: "14px" }}>
          What's on your mind?
        </h3>
        <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "6px" }}>
          {CUISINE_CHIPS.map((chip) => (
            <button
              key={chip.name}
              onClick={() => setSelectedChip(chip.name)}
              style={{
                padding: "10px 18px",
                borderRadius: "20px",
                border: "1px solid",
                borderColor: selectedChip === chip.name ? "#ea580c" : "#e2e8f0",
                background: selectedChip === chip.name ? "#fff7ed" : "#ffffff",
                color: selectedChip === chip.name ? "#ea580c" : "#334155",
                fontSize: "14px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                whiteSpace: "nowrap",
                transition: "all 0.2s"
              }}
            >
              <span>{chip.icon}</span>
              <span>{chip.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Sidebar Filters + Restaurant Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "28px", alignItems: "start" }}>
        {/* Left Sidebar Filters */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", sticky: "top 90px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", marginBottom: "16px" }}>
            🎛️ Filters & Sort
          </h3>

          {/* Pure Veg Toggle */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", fontSize: "14px", fontWeight: "700", color: "#334155" }}>
              <span>Pure Veg Only</span>
              <input
                type="checkbox"
                checked={pureVegOnly}
                onChange={(e) => setPureVegOnly(e.target.checked)}
                style={{ width: "18px", height: "18px" }}
              />
            </label>
          </div>

          {/* Rating Range */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: "700", color: "#475569", display: "block", marginBottom: "8px" }}>
              Minimum Rating
            </label>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {[0, 4.0, 4.5].map((val) => (
                <button
                  key={val}
                  onClick={() => setMinRating(val)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: "8px",
                    border: "1px solid",
                    borderColor: minRating === val ? "#ea580c" : "#cbd5e1",
                    background: minRating === val ? "#fff7ed" : "#ffffff",
                    color: minRating === val ? "#ea580c" : "#334155",
                    fontSize: "12px",
                    fontWeight: "700",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  {val === 0 ? "All Ratings" : `${val}+ Stars ⭐`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Restaurant Grid */}
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", marginBottom: "16px" }}>
            Top Restaurants in Kathmandu ({filteredRestaurants.length})
          </h2>

          <div className="sw-restaurant-grid">
            {filteredRestaurants.map((rest) => (
              <div
                key={rest.id}
                className="sw-rest-card"
                onClick={() => onSelectRestaurant(rest)}
                style={{ cursor: "pointer" }}
              >
                <div className="sw-rest-img-wrap">
                  <img src={rest.image} alt={rest.name} className="sw-rest-img" />
                  <span className="sw-rest-badge-disc">50% OFF up to Rs 100</span>
                </div>

                <div className="sw-rest-body">
                  <h3 className="sw-rest-name">{rest.name}</h3>

                  <div className="sw-rest-meta-row">
                    <StarRating rating={rest.rating} />
                    <span>• {rest.deliveryTime}</span>
                  </div>

                  <div style={{ fontSize: "13px", color: "#64748b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {rest.cuisine}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>
                    <span>📍 {rest.distance}</span>
                    <span>{rest.costForTwo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SwiggyHomePage;
