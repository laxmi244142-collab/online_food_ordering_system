import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* ── Kathmandu Coordinates ────────────────────────────────────── */
// Restaurant: Durbar Marg, Kathmandu
const RESTAURANT_POS = [27.7152, 85.3120];

// Customer: New Baneshwor, Kathmandu
const CUSTOMER_POS   = [27.7000, 85.3350];

// Delivery Route coordinates across Kathmandu
const ROUTE_POINTS = [
  [27.7152, 85.3120], // Restaurant (Durbar Marg)
  [27.7120, 85.3180], // Kamal Pokhari
  [27.7080, 85.3230], // Maitighar Mandala
  [27.7040, 85.3290], // Naya Baneshwor Chowk
  [27.7000, 85.3350], // Customer Address (New Baneshwor)
];

/* Custom SVG Icons for Leaflet */
const restaurantIcon = L.divIcon({
  className: "custom-map-marker rest-marker",
  html: `<div class="marker-pin rest"><span>🏪</span></div><div class="marker-pulse"></div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const customerIcon = L.divIcon({
  className: "custom-map-marker cust-marker",
  html: `<div class="marker-pin cust"><span>📍</span></div><div class="marker-pulse"></div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const riderIcon = L.divIcon({
  className: "custom-map-marker rider-marker",
  html: `<div class="marker-pin rider"><span>🛵</span></div><div class="marker-pulse-rider"></div>`,
  iconSize: [44, 44],
  iconAnchor: [22, 44],
});

function RiderMap({ orderId, status, deliveryAddress }) {
  const mapRef        = useRef(null);
  const mapInstance   = useRef(null);
  const riderMarkerRef = useRef(null);

  const [routeIndex, setRouteIndex] = useState(1);
  const [etaMinutes, setEtaMinutes] = useState(15);
  const [riderSpeed, setRiderSpeed] = useState("24 km/h");

  /* Initialize Leaflet Map centered on Kathmandu */
  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    // Create Map
    const map = L.map(mapRef.current, {
      center: [27.7085, 85.3235], // Kathmandu center
      zoom: 14,
      zoomControl: true,
    });

    // Add OpenStreetMap Tile Layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Draw Delivery Polyline Route across Kathmandu streets
    const routeLine = L.polyline(ROUTE_POINTS, {
      color: "#8b1e1e",
      weight: 5,
      opacity: 0.8,
      dashArray: "8, 12",
      lineCap: "round",
    }).addTo(map);

    // Fit map bounds to show route
    map.fitBounds(routeLine.getBounds(), { padding: [40, 40] });

    // Restaurant Marker
    L.marker(RESTAURANT_POS, { icon: restaurantIcon })
      .addTo(map)
      .bindPopup("<b>Foodie Corner Restaurant</b><br>Durbar Marg, Kathmandu");

    // Customer Marker
    L.marker(CUSTOMER_POS, { icon: customerIcon })
      .addTo(map)
      .bindPopup(`<b>Delivery Location</b><br>${deliveryAddress || "Kathmandu, Nepal"}`);

    // Rider Marker
    const initialRiderPos = ROUTE_POINTS[1];
    const rider = L.marker(initialRiderPos, { icon: riderIcon })
      .addTo(map)
      .bindPopup("<b>Rider: Ram Shrestha 🛵</b><br>Ba 85 Pa 4321 • +977 9841234567");

    riderMarkerRef.current = rider;
    mapInstance.current    = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  /* Simulate live rider movement along Kathmandu route */
  useEffect(() => {
    if (status !== "Out for Delivery") return;

    const interval = setInterval(() => {
      setRouteIndex((prev) => {
        const next = (prev + 1) % ROUTE_POINTS.length;
        const newPos = ROUTE_POINTS[next];

        if (riderMarkerRef.current) {
          riderMarkerRef.current.setLatLng(newPos);
        }

        // recalculate ETA
        const remainingSteps = ROUTE_POINTS.length - 1 - next;
        setEtaMinutes(Math.max(3, remainingSteps * 4));

        return next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [status]);

  return (
    <div className="rm-container">

      {/* Rider Info Card Header */}
      <div className="rm-rider-card">
        <div className="rm-rider-info">
          <div className="rm-avatar">🛵</div>
          <div className="rm-details">
            <h4 className="rm-name">Ram Shrestha <span className="rm-badge">Verified Rider</span></h4>
            <p className="rm-vehicle">Honda Shine • <strong>Ba 85 Pa 4321</strong></p>
          </div>
        </div>

        <div className="rm-eta-box">
          <span className="rm-eta-label">Estimated Delivery</span>
          <span className="rm-eta-time">{etaMinutes} mins</span>
        </div>

        <a href="tel:+9779841234567" className="rm-call-btn">
          📞 Call Rider (+977 9841234567)
        </a>
      </div>

      {/* Map Header Bar */}
      <div className="rm-map-bar">
        <span>📍 Live GPS Tracking • <strong>Kathmandu, Nepal</strong></span>
        <span className="rm-live-tag">● LIVE</span>
      </div>

      {/* Leaflet Map Div */}
      <div ref={mapRef} className="rm-leaflet-map" id={`rider-map-${orderId}`} />

      {/* Route Legend */}
      <div className="rm-legend">
        <div className="rm-legend-item">
          <span className="rm-dot rest">🏪</span> Foodie Corner (Durbar Marg)
        </div>
        <div className="rm-legend-line">➔</div>
        <div className="rm-legend-item">
          <span className="rm-dot rider">🛵</span> Rider Position
        </div>
        <div className="rm-legend-line">➔</div>
        <div className="rm-legend-item">
          <span className="rm-dot cust">📍</span> {deliveryAddress || "Kathmandu Address"}
        </div>
      </div>
    </div>
  );
}

export default RiderMap;
