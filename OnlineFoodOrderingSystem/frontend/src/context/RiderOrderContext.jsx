import React, { createContext, useContext, useState, useEffect, useRef } from "react";

const RiderOrderContext = createContext();

export const MOCK_ORDERS = {
  COD: {
    orderId: "#ORD-8942",
    restaurant: {
      name: "Kathmandu MoMo Hub",
      address: "Durbar Marg, Kathmandu 44600",
      phone: "+977 1-4221199",
      itemsCount: 3,
      items: ["2x Steamed Chicken MoMo", "1x Buff C-MoMo", "1x Himalayan Iced Tea"],
      distance: "1.2 km"
    },
    tripDistance: "3.8 km",
    estimatedEarnings: {
      total: 52,
      deliveryFee: 45,
      peakBonus: 7
    },
    paymentMode: "COD",
    amountToCollect: 486,
    otp: "4821",
    // Customer details will ONLY be fetched via simulated API call after pickup
    customer: null
  },
  PREPAID: {
    orderId: "#ORD-9104",
    restaurant: {
      name: "Himalayan Java Coffee",
      address: "Thamel Marg, Kathmandu 44600",
      phone: "+977 1-4422888",
      itemsCount: 2,
      items: ["1x Caramel Macchiato", "1x Blueberry Cheesecake"],
      distance: "0.8 km"
    },
    tripDistance: "2.4 km",
    estimatedEarnings: {
      total: 48,
      deliveryFee: 40,
      peakBonus: 8
    },
    paymentMode: "PREPAID",
    amountToCollect: 0,
    otp: "1234",
    // Customer details will ONLY be fetched via simulated API call after pickup
    customer: null
  }
};

const MOCK_CUSTOMER_DATA = {
  "#ORD-8942": {
    name: "Aarav Sharma",
    phone: "+977 9841234567",
    address: "House 45, Lazimpat Road, Near Indian Embassy, Kathmandu",
    dropDistance: "2.6 km"
  },
  "#ORD-9104": {
    name: "Srijana Shrestha",
    phone: "+977 9818765432",
    address: "Flat 3B, Jhamsikhel Heights, Lalitpur",
    dropDistance: "1.6 km"
  }
};

export function RiderOrderProvider({ children }) {
  // Wallet balance stored in state
  const [walletBalance, setWalletBalance] = useState(1250);
  
  // Status machine: 'IDLE' | 'PLACED_TO_RIDER' | 'ACCEPTED' | 'PICKED_UP' | 'DELIVERED'
  const [status, setStatus] = useState("IDLE");
  
  // Active order object
  const [order, setOrder] = useState(null);
  
  // 15 second countdown timer state
  const [secondsRemaining, setSecondsRemaining] = useState(15);
  const timerRef = useRef(null);
  const [isFetchingCustomer, setIsFetchingCustomer] = useState(false);
  const [lastAutoRejected, setLastAutoRejected] = useState(false);

  // Countdown timer logic for PLACED_TO_RIDER status
  useEffect(() => {
    if (status === "PLACED_TO_RIDER") {
      setSecondsRemaining(15);
      setLastAutoRejected(false);
      
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            // Auto reject order on timer expiration
            setStatus("IDLE");
            setOrder(null);
            setLastAutoRejected(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status]);

  /**
   * Trigger a new order event (simulate incoming order push notification)
   */
  const triggerNewOrder = (type = "COD") => {
    if (timerRef.current) clearInterval(timerRef.current);
    const template = MOCK_ORDERS[type] || MOCK_ORDERS.COD;
    // Deep clone template ensuring customer is strictly null
    setOrder({
      ...template,
      customer: null
    });
    setStatus("PLACED_TO_RIDER");
    setLastAutoRejected(false);
  };

  /**
   * Rider clicks Accept
   */
  const acceptOrder = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    // Move to ACCEPTED status (Pickup Screen)
    // API Call comment: updateOrderStatus(order.orderId, 'ACCEPTED')
    setStatus("ACCEPTED");
  };

  /**
   * Rider clicks Reject
   */
  const rejectOrder = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    // API Call comment: updateOrderStatus(order.orderId, 'REJECTED')
    setStatus("IDLE");
    setOrder(null);
  };

  /**
   * Rider clicks "Mark picked up"
   * CRITICAL REALISM RULE: Customer info is ONLY loaded into state here via simulated API fetch!
   */
  const markPickedUp = async () => {
    setIsFetchingCustomer(true);
    // API Call comment: fetchCustomerInfo(order.orderId)
    // Simulate real network delay for API gating
    await new Promise((resolve) => setTimeout(resolve, 600));

    const customerDetails = MOCK_CUSTOMER_DATA[order.orderId] || {
      name: "Binod Adhikari",
      phone: "+977 9851122334",
      address: "Sanepa Heights Road, Ward 2, Lalitpur",
      dropDistance: "2.1 km"
    };

    setOrder((prev) => ({
      ...prev,
      customer: customerDetails
    }));
    setIsFetchingCustomer(false);
    // Move status to PICKED_UP (Drop Screen)
    // API Call comment: updateOrderStatus(order.orderId, 'PICKED_UP')
    setStatus("PICKED_UP");
  };

  /**
   * Rider submits OTP to complete delivery
   */
  const submitOTP = (enteredOtp) => {
    if (!order) return { success: false, message: "No active order" };
    
    if (enteredOtp !== order.otp) {
      return { success: false, message: "Invalid OTP code. Please check with customer." };
    }

    // OTP Validated!
    // API Call comment: submitOTP(order.orderId, enteredOtp)
    // API Call comment: updateWallet(order.estimatedEarnings.total)
    
    // Update Wallet balance with estimated earnings
    const earnings = order.estimatedEarnings.total;
    setWalletBalance((prev) => prev + earnings);
    
    // Transition to DELIVERED (Completed Screen)
    setStatus("DELIVERED");
    return { success: true };
  };

  /**
   * Reset flow for next order
   */
  const goOnlineForNext = () => {
    setStatus("IDLE");
    setOrder(null);
    setLastAutoRejected(false);
  };

  return (
    <RiderOrderContext.Provider
      value={{
        walletBalance,
        status,
        order,
        secondsRemaining,
        isFetchingCustomer,
        lastAutoRejected,
        triggerNewOrder,
        acceptOrder,
        rejectOrder,
        markPickedUp,
        submitOTP,
        goOnlineForNext
      }}
    >
      {children}
    </RiderOrderContext.Provider>
  );
}

export function useRiderOrder() {
  const context = useContext(RiderOrderContext);
  if (!context) {
    throw new Error("useRiderOrder must be used within a RiderOrderProvider");
  }
  return context;
}
