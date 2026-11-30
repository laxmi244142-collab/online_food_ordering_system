import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import Loader from "../components/Loader";

// Swiggy-style "What's on your mind?" categories
const MIND_CATEGORIES = [
  { name: "Momo", icon: "🥟", bg: "#fff3ed" },
  { name: "Biryani", icon: "🍲", bg: "#fef3c7" },
  { name: "Pizza", icon: "🍕", bg: "#ffe4e6" },
  { name: "Burgers", icon: "🍔", bg: "#fef9c3" },
  { name: "Nepali Thali", icon: "🍛", bg: "#ecfdf5" },
  { name: "Newari Khaja", icon: "🥣", bg: "#f5f3ff" },
  { name: "Chowmein", icon: "🍜", bg: "#eff6ff" },
  { name: "Coffee & Bakery", icon: "☕", bg: "#fff7ed" },
];

function Home() {
  const [restaurants, setRestaurants]   = useState([]);
  const [loading, setLoading]           = useState(true);
  const [search, setSearch]             = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("all");
  const [vegOnly, setVegOnly]           = useState(false);
  const [sortBy, setSortBy]             = useState("rating");

  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, [selectedCuisine, vegOnly, sortBy]);

  async function fetchRestaurants() {
    setLoading(true);
    try {
      const res = await api.get("/restaurants", {
        params: {
          search,
          cuisine: selectedCuisine,
          vegOnly,
          sortBy,
        },
      });
      setRestaurants(res.data);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    fetchRestaurants();
  }

  return (
    <div className="sw-page">

      {/* ── SWIGGY HERO SECTION ─────────────────────────────── */}
      <div className="sw-hero">
        <div className="sw-hero-container">

          {/* Location Badge */}
          <div className="sw-location-picker">
            <span className="sw-loc-icon">📍</span>
            <div className="sw-loc-text">
              <span className="sw-loc-title">Thamel, Kathmandu</span>
              <span className="sw-loc-sub">Bagmati Province, Nepal ▾</span>
            </div>
          </div>

          <h1 className="sw-hero-headline">
            Order Food & Hotel Delicacies in Kathmandu
          </h1>
          <p className="sw-hero-sub">
            Discover top hotels & restaurants across Durbar Marg, Thamel, Baneshwor & Patan
          </p>

          {/* Search bar inside hero */}
          <form onSubmit={handleSearchSubmit} className="sw-hero-search-wrap">
            <span className="sw-search-icon">🔍</span>
            <input
              type="text"
              className="sw-hero-search-input"
              placeholder="Search for Hotel Annapurna, Momo, Biryani, Pizza, Bakery..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="sw-hero-search-btn">
              Search
            </button>
          </form>

        </div>
      </div>

      {/* ── "WHAT'S ON YOUR MIND?" CAROUSEL ─────────────────── */}
      <div className="sw-mind-section">
        <h3 className="sw-sec-title">What's on your mind?</h3>
        <div className="sw-mind-row">
          {MIND_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="sw-mind-card"
              style={{ background: cat.bg }}
              onClick={() => {
                setSearch(cat.name);
                fetchRestaurants();
              }}
            >
              <span className="sw-mind-icon">{cat.icon}</span>
              <span className="sw-mind-name">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sw-divider" />

      {/* ── TOP HOTELS / RESTAURANTS SECTION ────────────────── */}
      <div className="sw-hotels-section">

        <div className="sw-section-head">
          <div>
            <h2 className="sw-main-title">Top Hotels & Restaurants in Kathmandu</h2>
            <p className="sw-main-sub">Freshly prepared & delivered hot to your doorstep</p>
          </div>
        </div>

        {/* ── SWIGGY FILTER & SORT BAR ───────────────────────── */}
        <div className="sw-controls-bar">

          <div className="sw-filter-pills">
            <button
              className={`sw-pill ${selectedCuisine === "all" ? "active" : ""}`}
              onClick={() => setSelectedCuisine("all")}
            >
              All Cuisines
            </button>
            <button
              className={`sw-pill ${selectedCuisine === "Nepali" ? "active" : ""}`}
              onClick={() => setSelectedCuisine("Nepali")}
            >
              🇳🇵 Nepali & Newari
            </button>
            <button
              className={`sw-pill ${selectedCuisine === "Indian" ? "active" : ""}`}
              onClick={() => setSelectedCuisine("Indian")}
            >
              🍛 Indian & Biryani
            </button>
            <button
              className={`sw-pill ${selectedCuisine === "Italian" ? "active" : ""}`}
              onClick={() => setSelectedCuisine("Italian")}
            >
              🍕 Pizza & Italian
            </button>

            <label className={`sw-pill veg ${vegOnly ? "active" : ""}`}>
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
              />
              🟢 Pure Veg
            </label>
          </div>

          <div className="sw-sort-wrap">
            <label htmlFor="sw-sort-select">Sort by:</label>
            <select
              id="sw-sort-select"
              className="sw-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rating">★ Highest Rating</option>
              <option value="deliveryTime">⚡ Fast Delivery</option>
              <option value="costLowHigh">💰 Cost: Low to High</option>
              <option value="costHighLow">💰 Cost: High to Low</option>
            </select>
          </div>

        </div>

        {/* ── HOTELS GRID ───────────────────────────────────── */}
        {loading ? (
          <Loader text="Finding top hotels in Kathmandu…" />
        ) : restaurants.length === 0 ? (
          <div className="sw-empty">
            <span className="sw-empty-icon">🏨</span>
            <h3>No hotels found matching your search</h3>
            <p>Try clearing filters or searching for another dish like Momo or Biryani.</p>
          </div>
        ) : (
          <div className="sw-hotels-grid">
            {restaurants.map((rest, index) => (
              <div
                key={rest.id}
                className="sw-hotel-card"
                style={{ "--i": index }}
                onClick={() => navigate(`/restaurant/${rest.id}`)}
              >
                {/* Hotel Banner / Image */}
                <div className="sw-hotel-banner">
                  <div className="sw-banner-gradient" />
                  <div className="sw-hotel-img-placeholder">
                    <span>🏨</span>
                  </div>

                  {/* Offer Tag Badge */}
                  {rest.offer_text && (
                    <div className="sw-offer-badge">
                      🏷️ {rest.offer_text}
                    </div>
                  )}

                  {/* Veg Only Tag */}
                  {Boolean(rest.is_veg_only) && (
                    <div className="sw-veg-badge">
                      🟢 100% PURE VEG
                    </div>
                  )}
                </div>

                {/* Hotel Content Details */}
                <div className="sw-hotel-body">
                  <div className="sw-hotel-title-row">
                    <h3 className="sw-hotel-name">{rest.name}</h3>
                  </div>

                  <div className="sw-hotel-meta-row">
                    <span className="sw-rating-chip">
                      ★ {Number(rest.rating).toFixed(1)}
                    </span>
                    <span className="sw-dot">•</span>
                    <span className="sw-meta-text">⏱️ {rest.delivery_time}</span>
                    <span className="sw-dot">•</span>
                    <span className="sw-meta-text">Rs. {rest.price_for_two} for two</span>
                  </div>

                  <p className="sw-hotel-cuisines">{rest.cuisines}</p>
                  <p className="sw-hotel-addr">📍 {rest.address}</p>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

export default Home;
