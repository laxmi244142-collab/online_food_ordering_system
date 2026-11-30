import React, { useState } from "react";
import { CustomerProvider, useCustomer } from "../context/CustomerContext";
import SwiggyTopNav from "../components/customer/SwiggyTopNav";
import SwiggyCartDrawer from "../components/customer/SwiggyCartDrawer";

import SwiggyHomePage from "./customer/SwiggyHomePage";
import SwiggyMenuPage from "./customer/SwiggyMenuPage";
import SwiggyCheckoutPage from "./customer/SwiggyCheckoutPage";
import SwiggyTrackingPage from "./customer/SwiggyTrackingPage";
import SwiggyHistoryPage from "./customer/SwiggyHistoryPage";
import SwiggySupportPage from "./customer/SwiggySupportPage";
import SwiggyProfilePage from "./customer/SwiggyProfilePage";
import SwiggyWalletPage from "./customer/SwiggyWalletPage";

import "../components/customer/swiggy-desktop.css";

function SwiggyCustomerContent() {
  const [activePage, setActivePage] = useState("home"); // home | menu | checkout | track | history | support | profile | wallet
  const { restaurants } = useCustomer();
  const [selectedRest, setSelectedRest] = useState(restaurants[0]);

  const handleSelectRestaurant = (rest) => {
    setSelectedRest(rest);
    setActivePage("menu");
  };

  const renderCurrentPage = () => {
    switch (activePage) {
      case "menu":
        return (
          <SwiggyMenuPage
            restaurant={selectedRest}
            onProceedCheckout={() => setActivePage("checkout")}
          />
        );
      case "checkout":
        return (
          <SwiggyCheckoutPage
            onOrderPlaced={() => setActivePage("track")}
          />
        );
      case "track":
        return (
          <SwiggyTrackingPage
            onNavigateSupport={() => setActivePage("support")}
          />
        );
      case "history":
        return (
          <SwiggyHistoryPage
            onNavigateTrack={() => setActivePage("track")}
          />
        );
      case "support":
        return <SwiggySupportPage />;
      case "profile":
        return <SwiggyProfilePage onNavigateSection={(sec) => setActivePage(sec)} />;
      case "wallet":
        return <SwiggyWalletPage onNavigateHome={() => setActivePage("home")} />;
      case "home":
      default:
        return <SwiggyHomePage onSelectRestaurant={handleSelectRestaurant} />;
    }
  };

  return (
    <div className="sw-desktop-app">
      {/* Persistent Top Navigation Bar */}
      <SwiggyTopNav activePage={activePage} onNavigate={(pg) => setActivePage(pg)} />

      {/* Main Page Router */}
      <main>{renderCurrentPage()}</main>

      {/* Persistent Side Cart Drawer */}
      <SwiggyCartDrawer onProceedCheckout={() => setActivePage("checkout")} />
    </div>
  );
}

function SwiggyCustomerApp() {
  return (
    <CustomerProvider>
      <SwiggyCustomerContent />
    </CustomerProvider>
  );
}

export default SwiggyCustomerApp;
