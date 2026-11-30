import React from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";
import RiderIdleScreen from "./RiderIdleScreen";
import NewOrderScreen from "./NewOrderScreen";
import PickupScreen from "./PickupScreen";
import DropScreen from "./DropScreen";
import CompletedScreen from "./CompletedScreen";
import "./rider-flow.css";

function RiderMobileFrame() {
  const { status, walletBalance } = useRiderOrder();

  // Render proper screen based on order status machine
  const renderCurrentScreen = () => {
    switch (status) {
      case "PLACED_TO_RIDER":
        return <NewOrderScreen />;
      case "ACCEPTED":
        return <PickupScreen />;
      case "PICKED_UP":
      case "OUT_FOR_DELIVERY":
        return <DropScreen />;
      case "DELIVERED":
        return <CompletedScreen />;
      case "IDLE":
      default:
        return <RiderIdleScreen />;
    }
  };

  return (
    <div className="rf-mobile-container">
      {/* Mobile Top Status Bar */}
      <div className="rf-status-bar">
        <span>9:41</span>
        <div className="rf-status-bar-notch"></div>
        <div style={{ display: "flex", gap: "4px" }}>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* App Header */}
      <div className="rf-header-bar">
        <h1 className="rf-header-title">
          <span>🛵</span> Delivery Partner
        </h1>
        <div className="rf-wallet-pill">
          <span>👛</span> Rs. {walletBalance}
        </div>
      </div>

      {/* Main Interactive Screen Content */}
      <div className="rf-screen-content">{renderCurrentScreen()}</div>
    </div>
  );
}

export default RiderMobileFrame;
