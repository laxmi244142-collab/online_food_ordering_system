import React, { createContext, useContext, useState, useEffect } from "react";

const KitchenOrderContext = createContext();

const INITIAL_MOCK_ORDERS = [
  {
    id: 101,
    orderNumber: "#K-402",
    receivedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(), // 3 mins ago
    customer: { firstName: "Aarav", lastInitial: "S." }, // Masked PII
    items: [
      { name: "Chicken Steamed MoMo", qty: 2, price: 220, instructions: "Extra spicy chutney on side" },
      { name: "Buff C-MoMo", qty: 1, price: 260, instructions: "No green peppers" },
      { name: "Himalayan Iced Tea", qty: 2, price: 110, instructions: "Less ice" }
    ],
    customerDeliveryNotes: "Please leave package at security counter on ground floor.",
    totalAmount: 920,
    paymentMode: "COD",
    status: "NEW", // NEW | PREPARING | READY | PICKED_UP | DELIVERED | CANCELLED
    prepTimeMinutes: null,
    acceptedAt: null,
    readyAt: null,
    pickedUpAt: null,
    deliveredAt: null,
    cancelReason: null,
    customCancelReason: "",
    rider: null,
    paymentBreakdown: {
      itemTotal: 920,
      packagingFee: 25,
      taxes: 45,
      platformCommission: 92, // 10%
      netPayout: 898
    }
  },
  {
    id: 102,
    orderNumber: "#K-403",
    receivedAt: new Date(Date.now() - 7 * 60 * 1000).toISOString(), // 7 mins ago (AGING ALERT > 5 min!)
    customer: { firstName: "Srijana", lastInitial: "K." },
    items: [
      { name: "Paneer Butter Masala", qty: 1, price: 380, instructions: "Mild spice level" },
      { name: "Butter Naan", qty: 3, price: 60, instructions: "Well done, crisp" }
    ],
    customerDeliveryNotes: "Call when rider reaches main gate.",
    totalAmount: 560,
    paymentMode: "PREPAID",
    status: "NEW",
    prepTimeMinutes: null,
    acceptedAt: null,
    readyAt: null,
    pickedUpAt: null,
    deliveredAt: null,
    cancelReason: null,
    customCancelReason: "",
    rider: null,
    paymentBreakdown: {
      itemTotal: 560,
      packagingFee: 20,
      taxes: 28,
      platformCommission: 56,
      netPayout: 552
    }
  },
  {
    id: 103,
    orderNumber: "#K-398",
    receivedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    acceptedAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    customer: { firstName: "Bikash", lastInitial: "R." },
    items: [
      { name: "Chicken Biryani (Family Pack)", qty: 1, price: 750, instructions: "Extra raita" },
      { name: "Gulab Jamun (2 pcs)", qty: 2, price: 120, instructions: "" }
    ],
    customerDeliveryNotes: "Please deliver before 8:30 PM.",
    totalAmount: 990,
    paymentMode: "PREPAID",
    status: "PREPARING",
    prepTimeMinutes: 20,
    readyAt: null,
    pickedUpAt: null,
    deliveredAt: null,
    cancelReason: null,
    rider: { name: "Ramesh Thapa", phone: "+977 9841-XXXXXX", status: "On the way to restaurant (2 km away)" },
    paymentBreakdown: {
      itemTotal: 990,
      packagingFee: 30,
      taxes: 50,
      platformCommission: 99,
      netPayout: 971
    }
  },
  {
    id: 104,
    orderNumber: "#K-395",
    receivedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    acceptedAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    readyAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    customer: { firstName: "Pooja", lastInitial: "M." },
    items: [
      { name: "Veg Chowmein", qty: 2, price: 180, instructions: "No MSG" },
      { name: "Spring Rolls", qty: 1, price: 210, instructions: "" }
    ],
    customerDeliveryNotes: "Ring doorbell twice.",
    totalAmount: 570,
    paymentMode: "COD",
    status: "READY",
    prepTimeMinutes: 15,
    pickedUpAt: null,
    deliveredAt: null,
    cancelReason: null,
    rider: { name: "Kiran Gurung", phone: "+977 9851-XXXXXX", status: "Arrived at restaurant counters" },
    paymentBreakdown: {
      itemTotal: 570,
      packagingFee: 20,
      taxes: 28,
      platformCommission: 57,
      netPayout: 561
    }
  },
  {
    id: 105,
    orderNumber: "#K-390",
    receivedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    acceptedAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    readyAt: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    pickedUpAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    deliveredAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    customer: { firstName: "Nabin", lastInitial: "D." },
    items: [
      { name: "Buff Sukuti Fry", qty: 1, price: 320, instructions: "" },
      { name: "Nepal Ice Beer (650ml)", qty: 2, price: 340, instructions: "Chilled" }
    ],
    customerDeliveryNotes: "",
    totalAmount: 1000,
    paymentMode: "PREPAID",
    status: "DELIVERED",
    prepTimeMinutes: 15,
    cancelReason: null,
    rider: { name: "Sunil Shrestha", phone: "+977 9818-XXXXXX", status: "Delivery Completed" },
    paymentBreakdown: {
      itemTotal: 1000,
      packagingFee: 20,
      taxes: 50,
      platformCommission: 100,
      netPayout: 970
    }
  },
  {
    id: 106,
    orderNumber: "#K-385",
    receivedAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    customer: { firstName: "Rohan", lastInitial: "T." },
    items: [{ name: "Mutton Sekuwa", qty: 2, price: 450, instructions: "" }],
    customerDeliveryNotes: "",
    totalAmount: 900,
    paymentMode: "COD",
    status: "CANCELLED",
    cancelReason: "Item out of stock",
    customCancelReason: "Mutton sekuwa stock exhausted for tonight",
    rider: null,
    paymentBreakdown: { itemTotal: 900, packagingFee: 0, taxes: 0, platformCommission: 0, netPayout: 0 }
  }
];

const INITIAL_CUSTOMER_REQUESTS = [
  {
    id: 201,
    orderId: 103,
    orderNumber: "#K-398",
    type: "MODIFICATION", // CANCELLATION | MODIFICATION | STATUS_UPDATE
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    message: "Customer called to request NO green coriander/cilantro in the Biryani raita.",
    status: "PENDING", // PENDING | APPROVED | DENIED | ACKNOWLEDGED
    responseNote: ""
  },
  {
    id: 202,
    orderId: 101,
    orderNumber: "#K-402",
    type: "CANCELLATION",
    timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    message: "Customer requested order cancellation due to change of plans.",
    status: "PENDING",
    responseNote: ""
  }
];

const INITIAL_REVIEWS = [
  {
    id: 301,
    orderId: 105,
    orderNumber: "#K-390",
    rating: 5,
    customer: { firstName: "Nabin", lastInitial: "D." },
    date: "2026-08-05",
    comment: "The Buff Sukuti Fry was super crunchy and perfectly spiced! Delivery was very fast too.",
    restaurantReply: "Thank you Nabin! We take great pride in our Sukuti recipe. Hope to serve you again soon! 🍗",
    flagged: false
  },
  {
    id: 302,
    orderId: 98,
    orderNumber: "#K-372",
    rating: 2,
    customer: { firstName: "Prashant", lastInitial: "P." },
    date: "2026-08-04",
    comment: "Food arrived lukewarm and sauce spilled inside the bag. Please pack soups and gravies more securely.",
    restaurantReply: null,
    flagged: false
  },
  {
    id: 303,
    orderId: 92,
    orderNumber: "#K-360",
    rating: 4,
    customer: { firstName: "Anil", lastInitial: "G." },
    date: "2026-08-03",
    comment: "MoMo chutney was delicious! Naan was a little bit tough but overall great meal.",
    restaurantReply: "Thanks Anil for the feedback! We will check our tandoor temperature for softer Naan next time.",
    flagged: false
  },
  {
    id: 304,
    orderId: 88,
    orderNumber: "#K-350",
    rating: 1,
    customer: { firstName: "SpamUser", lastInitial: "X." },
    date: "2026-08-01",
    comment: "Fake review promotional spam text promoting external website www.example.com",
    restaurantReply: null,
    flagged: true
  }
];

export function KitchenOrderProvider({ children }) {
  const [orders, setOrders] = useState(INITIAL_MOCK_ORDERS);
  const [customerRequests, setCustomerRequests] = useState(INITIAL_CUSTOMER_REQUESTS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [newOrderAlert, setNewOrderAlert] = useState(false);

  // Auto-play sound / toast mock trigger on new order
  const triggerNewOrderNotification = () => {
    setNewOrderAlert(true);
    setTimeout(() => setNewOrderAlert(false), 4000);
  };

  /**
   * API Hook Simulation: acceptOrder(orderId, prepTimeMinutes)
   */
  const acceptOrder = (orderId, prepTimeMinutes = 15) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "PREPARING",
              prepTimeMinutes: Number(prepTimeMinutes),
              acceptedAt: new Date().toISOString(),
              rider: {
                name: "Rider Assigning...",
                phone: "Pending",
                status: "Searching nearest rider"
              }
            }
          : o
      )
    );
  };

  /**
   * API Hook Simulation: rejectOrder(orderId, reason, customReason)
   * Mandatory reason validation enforced!
   */
  const rejectOrder = (orderId, reason, customReason = "") => {
    if (!reason) {
      return { success: false, message: "Rejection reason is mandatory." };
    }

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "CANCELLED",
              cancelReason: reason,
              customCancelReason: customReason
            }
          : o
      )
    );

    return { success: true };
  };

  /**
   * API Hook Simulation: markReadyForPickup(orderId)
   */
  const markReadyForPickup = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "READY",
              readyAt: new Date().toISOString(),
              rider: o.rider
                ? { ...o.rider, status: "Arrived at kitchen pickup bay" }
                : { name: "Bikram Karki", phone: "+977 9841-998877", status: "Arrived at kitchen pickup bay" }
            }
          : o
      )
    );
  };

  /**
   * API Hook Simulation: simulateRiderPickup(orderId)
   */
  const simulateRiderPickup = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "DELIVERED",
              pickedUpAt: new Date().toISOString(),
              deliveredAt: new Date(Date.now() + 15 * 60 * 1000).toISOString()
            }
          : o
      )
    );
  };

  /**
   * API Hook Simulation: handleCustomerRequest(requestId, action, responseNote)
   */
  const handleCustomerRequest = (requestId, action, responseNote = "") => {
    setCustomerRequests((prev) =>
      prev.map((req) => {
        if (req.id === requestId) {
          // If approving cancellation, automatically mark associated order CANCELLED
          if (req.type === "CANCELLATION" && action === "APPROVED") {
            setOrders((oList) =>
              oList.map((o) =>
                o.id === req.orderId
                  ? { ...o, status: "CANCELLED", cancelReason: "Customer requested cancellation (Approved by Kitchen)" }
                  : o
              )
            );
          }
          return {
            ...req,
            status: action,
            responseNote
          };
        }
        return req;
      })
    );
  };

  /**
   * API Hook Simulation: postReviewReply(reviewId, replyText)
   */
  const postReviewReply = (reviewId, replyText) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, restaurantReply: replyText } : r))
    );
  };

  /**
   * API Hook Simulation: flagReview(reviewId)
   */
  const flagReview = (reviewId) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, flagged: true } : r))
    );
  };

  /**
   * Simulate incoming live order
   */
  const simulateNewOrder = () => {
    const newId = 100 + orders.length + 1;
    const mockNewOrder = {
      id: newId,
      orderNumber: `#K-${400 + orders.length + 1}`,
      receivedAt: new Date().toISOString(),
      customer: { firstName: "Dipendra", lastInitial: "M." },
      items: [
        { name: "Special Chicken Thali", qty: 2, price: 420, instructions: "Extra ghee on rice" },
        { name: "Lassi (Sweet)", qty: 2, price: 120, instructions: "" }
      ],
      customerDeliveryNotes: "Ring doorbell upon arrival.",
      totalAmount: 1080,
      paymentMode: "PREPAID",
      status: "NEW",
      prepTimeMinutes: null,
      acceptedAt: null,
      readyAt: null,
      pickedUpAt: null,
      deliveredAt: null,
      cancelReason: null,
      customCancelReason: "",
      rider: null,
      paymentBreakdown: {
        itemTotal: 1080,
        packagingFee: 30,
        taxes: 54,
        platformCommission: 108,
        netPayout: 1056
      }
    };

    setOrders((prev) => [mockNewOrder, ...prev]);
    triggerNewOrderNotification();
  };

  // Derived Daily Metrics
  const ordersTodayCount = orders.length;
  const rejectedCount = orders.filter((o) => o.status === "CANCELLED").length;
  const rejectionRate = ordersTodayCount > 0 ? ((rejectedCount / ordersTodayCount) * 100).toFixed(1) : "0.0";
  const avgPrepTime = "16 min";
  const ratingAvg = (
    reviews.reduce((acc, r) => acc + r.rating, 0) / (reviews.length || 1)
  ).toFixed(1);

  return (
    <KitchenOrderContext.Provider
      value={{
        orders,
        customerRequests,
        reviews,
        newOrderAlert,
        summaryStats: {
          ordersTodayCount,
          rejectedCount,
          rejectionRate,
          avgPrepTime,
          ratingAvg
        },
        acceptOrder,
        rejectOrder,
        markReadyForPickup,
        simulateRiderPickup,
        handleCustomerRequest,
        postReviewReply,
        flagReview,
        simulateNewOrder
      }}
    >
      {children}
    </KitchenOrderContext.Provider>
  );
}

export function useKitchenOrders() {
  const context = useContext(KitchenOrderContext);
  if (!context) {
    throw new Error("useKitchenOrders must be used within a KitchenOrderProvider");
  }
  return context;
}
