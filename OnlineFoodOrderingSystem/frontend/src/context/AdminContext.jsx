import React, { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export const ROLES = {
  SUPER_ADMIN: {
    label: "Super Admin (Full Access)",
    permissions: {
      overview: true,
      restaurants: true,
      riders: true,
      customers: true,
      disputes: true,
      pricing: true,
      zones: true,
      reviews: true,
      analytics: true,
      team: true,
      payouts: true
    }
  },
  SUPPORT_AGENT: {
    label: "Support Agent",
    permissions: {
      overview: true,
      restaurants: false,
      riders: false,
      customers: true,
      disputes: true,
      pricing: false,
      zones: false,
      reviews: true,
      analytics: false,
      team: false,
      payouts: false
    }
  },
  FINANCE_ADMIN: {
    label: "Finance Admin",
    permissions: {
      overview: true,
      restaurants: true,
      riders: false,
      customers: false,
      disputes: true,
      pricing: true,
      zones: false,
      reviews: false,
      analytics: true,
      team: false,
      payouts: true
    }
  },
  OPS_MANAGER: {
    label: "Ops & Logistics Manager",
    permissions: {
      overview: true,
      restaurants: true,
      riders: true,
      customers: false,
      disputes: false,
      pricing: false,
      zones: true,
      reviews: false,
      analytics: true,
      team: false,
      payouts: false
    }
  }
};

const INITIAL_RESTAURANTS = [
  {
    id: 1,
    name: "Kathmandu MoMo Hub",
    city: "Kathmandu",
    status: "Active", // Pending | Active | Suspended
    rating: 4.8,
    ordersToday: 42,
    commissionPct: 10,
    documents: { fssai: "FSSAI-99482103", gst: "GST-29AAAAA0000A1Z5", bankAccount: "NABIL-0012XXXX89" },
    suspendReason: null,
    menuCount: 18,
    payoutPending: 18450
  },
  {
    id: 2,
    name: "Himalayan Java Coffee",
    city: "Kathmandu",
    status: "Active",
    rating: 4.7,
    ordersToday: 28,
    commissionPct: 12,
    documents: { fssai: "FSSAI-88129034", gst: "GST-29BBBBB0000B1Z6", bankAccount: "NIC-0023XXXX90" },
    suspendReason: null,
    menuCount: 24,
    payoutPending: 12100
  },
  {
    id: 3,
    name: "Newa Lahana Tandoori",
    city: "Lalitpur",
    status: "Pending", // Onboarding queue
    rating: 0,
    ordersToday: 0,
    commissionPct: 10,
    documents: { fssai: "FSSAI-77234190", gst: "GST-29CCCCC0000C1Z7", bankAccount: "GLOBAL-0034XXXX91" },
    suspendReason: null,
    menuCount: 12,
    payoutPending: 0
  },
  {
    id: 4,
    name: "Thamel Burger Grill",
    city: "Kathmandu",
    status: "Suspended",
    rating: 3.2,
    ordersToday: 0,
    commissionPct: 15,
    documents: { fssai: "FSSAI-66341289", gst: "GST-29DDDDD0000D1Z8", bankAccount: "EBL-0045XXXX92" },
    suspendReason: "Repeated food hygiene complaints & slow order dispatch",
    menuCount: 15,
    payoutPending: 4200
  }
];

const INITIAL_RIDERS = [
  {
    id: 1,
    name: "Ramesh Thapa",
    zone: "Kathmandu Central (Durbar Marg)",
    status: "Active", // Pending KYC | Active | Suspended
    rating: 4.9,
    totalDeliveries: 420,
    earningsToday: 1850,
    kyc: { license: "DL-01-998822", rc: "BA-1-PA-9948", aadhaar: "4829-XXXX-1234" },
    suspendReason: null,
    flagsLog: [{ date: "2026-07-28", note: "Customer reported delayed order by 15 mins" }]
  },
  {
    id: 2,
    name: "Bikash Gurung",
    zone: "Lalitpur North (Jhamsikhel)",
    status: "Pending KYC",
    rating: 0,
    totalDeliveries: 0,
    earningsToday: 0,
    kyc: { license: "DL-02-112233", rc: "BA-2-PA-1234", aadhaar: "9918-XXXX-5678" },
    suspendReason: null,
    flagsLog: []
  },
  {
    id: 3,
    name: "Kiran Shrestha",
    zone: "Bhaktapur East",
    status: "Suspended",
    rating: 2.8,
    totalDeliveries: 84,
    earningsToday: 0,
    kyc: { license: "DL-03-445566", rc: "BA-3-PA-5678", aadhaar: "3344-XXXX-9900" },
    suspendReason: "Customer reported cash collection discrepancy on COD order",
    flagsLog: [{ date: "2026-08-01", note: "Cash remittance missing for Order #ORD-771" }]
  }
];

const INITIAL_CUSTOMERS = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav.s****@gmail.com", // Masked
    phone: "+977 9841****67", // Masked
    paymentMethodMasked: "UPI ****@nabilbank", // No raw credentials!
    orderCount: 14,
    totalSpent: 8900,
    refundHistory: [{ date: "2026-07-20", amount: 150, reason: "Spilled chutney item" }],
    flaggedSuspicious: false
  },
  {
    id: 2,
    name: "SpamClaimer User",
    email: "claim.user****@yahoo.com",
    phone: "+977 9818****32",
    paymentMethodMasked: "Card ending 4821",
    orderCount: 8,
    totalSpent: 4200,
    refundHistory: [
      { date: "2026-08-02", amount: 450, reason: "Claimed missing item" },
      { date: "2026-08-04", amount: 380, reason: "Claimed cold food" }
    ],
    flaggedSuspicious: true
  }
];

const INITIAL_DISPUTES = [
  {
    id: "DSP-901",
    orderId: "#ORD-8942",
    customerName: "Aarav S.",
    restaurantName: "Kathmandu MoMo Hub",
    riderName: "Ramesh T.",
    type: "Wrong Item Delivered",
    status: "Open", // Open | Investigating | Resolved
    placedAt: "2026-08-05 19:30",
    customerClaim: "Received Veg MoMo instead of Chicken Steamed MoMo ordered.",
    restaurantResponse: "Kitchen packed order #8942 as per ticket #2.",
    riderProof: "Proof photo uploaded at doorstep.",
    amountDisputed: 260,
    resolutionNote: null
  },
  {
    id: "DSP-902",
    orderId: "#ORD-9104",
    customerName: "SpamClaimer U.",
    restaurantName: "Himalayan Java Coffee",
    riderName: "Bikram K.",
    type: "Late Delivery / Cold Food",
    status: "Investigating",
    placedAt: "2026-08-05 20:15",
    customerClaim: "Coffee arrived cold 45 minutes after estimated time.",
    restaurantResponse: "Food handed to rider within 12 minutes of receipt.",
    riderProof: "Traffic jam delay recorded at Thamel crossing.",
    amountDisputed: 480,
    resolutionNote: null
  }
];

const INITIAL_COUPONS = [
  { code: "SWIGGY50", discountType: "Percentage", discountVal: 50, maxDiscount: 100, minOrder: 200, usageLimit: 1000, timesUsed: 420, active: true },
  { code: "KATHMANDU100", discountType: "Flat", discountVal: 100, maxDiscount: 100, minOrder: 500, usageLimit: 500, timesUsed: 180, active: true },
  { code: "FREESHIP", discountType: "Delivery", discountVal: 40, maxDiscount: 40, minOrder: 150, usageLimit: 2000, timesUsed: 1950, active: false }
];

const INITIAL_ZONES = [
  { id: 1, name: "Kathmandu Central (Durbar Marg/Thamel)", activeRiders: 18, pendingOrders: 4, surgeMultiplier: 1.0, serviceable: true },
  { id: 2, name: "Lalitpur North (Jhamsikhel/Sanepa)", activeRiders: 12, pendingOrders: 9, surgeMultiplier: 1.3, serviceable: true },
  { id: 3, name: "Bhaktapur East", activeRiders: 2, pendingOrders: 8, surgeMultiplier: 1.8, serviceable: false }
];

const INITIAL_FLAGGED_REVIEWS = [
  {
    id: 401,
    restaurantName: "Kathmandu MoMo Hub",
    customerName: "SpamUser X.",
    rating: 1,
    reviewText: "Fake review promotional text promoting external spam website www.spam.com",
    flaggedBy: "Kathmandu MoMo Hub",
    status: "Pending Moderation" // Pending Moderation | Kept | Removed | Warned
  }
];

const INITIAL_AUDIT_LOGS = [
  { adminId: "ADM-01", adminName: "Super Admin", action: "SUSPEND_RESTAURANT", target: "Thamel Burger Grill", reason: "Hygiene complaints", timestamp: "2026-08-04 14:22" },
  { adminId: "ADM-01", adminName: "Super Admin", action: "ISSUE_REFUND", target: "Aarav Sharma (Rs 150)", reason: "Spilled chutney item", timestamp: "2026-08-04 16:45" }
];

export function AdminProvider({ children }) {
  const [currentRoleKey, setCurrentRoleKey] = useState("SUPER_ADMIN");
  const [restaurants, setRestaurants] = useState(INITIAL_RESTAURANTS);
  const [riders, setRiders] = useState(INITIAL_RIDERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [disputes, setDisputes] = useState(INITIAL_DISPUTES);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [zones, setZones] = useState(INITIAL_ZONES);
  const [flaggedReviews, setFlaggedReviews] = useState(INITIAL_FLAGGED_REVIEWS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [defaultCommission, setDefaultCommission] = useState(10);

  const currentRole = ROLES[currentRoleKey] || ROLES.SUPER_ADMIN;

  /**
   * Record immutable audit log entry
   */
  const logAudit = (action, target, reason) => {
    const newEntry = {
      adminId: "ADM-01",
      adminName: currentRole.label.split(" ")[0],
      action,
      target,
      reason,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs((prev) => [newEntry, ...prev]);
  };

  /**
   * Restaurant Actions
   */
  const approveRestaurant = (id) => {
    const rest = restaurants.find((r) => r.id === id);
    setRestaurants((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Active" } : r)));
    logAudit("APPROVE_RESTAURANT", rest?.name || `ID ${id}`, "Documentation & FSSAI verified");
  };

  const suspendRestaurant = (id, reason) => {
    const rest = restaurants.find((r) => r.id === id);
    setRestaurants((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Suspended", suspendReason: reason } : r)));
    logAudit("SUSPEND_RESTAURANT", rest?.name || `ID ${id}`, reason);
  };

  const updateCommission = (id, newCommissionPct) => {
    const rest = restaurants.find((r) => r.id === id);
    setRestaurants((prev) => prev.map((r) => (r.id === id ? { ...r, commissionPct: Number(newCommissionPct) } : r)));
    logAudit("UPDATE_COMMISSION", `${rest?.name} (${newCommissionPct}%)`, "Commission tier adjusted");
  };

  /**
   * Rider Actions
   */
  const approveRiderKYC = (id) => {
    const rdr = riders.find((r) => r.id === id);
    setRiders((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Active" } : r)));
    logAudit("APPROVE_RIDER_KYC", rdr?.name || `ID ${id}`, "KYC License & Aadhaar approved");
  };

  const suspendRider = (id, reason) => {
    const rdr = riders.find((r) => r.id === id);
    setRiders((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Suspended", suspendReason: reason } : r)));
    logAudit("SUSPEND_RIDER", rdr?.name || `ID ${id}`, reason);
  };

  /**
   * Customer Support Actions
   */
  const issueRefund = (customerId, amount, reason) => {
    const cust = customers.find((c) => c.id === customerId);
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? {
              ...c,
              refundHistory: [{ date: new Date().toLocaleDateString(), amount, reason }, ...c.refundHistory]
            }
          : c
      )
    );
    logAudit("ISSUE_REFUND", `${cust?.name} (Rs ${amount})`, reason);
  };

  const flagCustomerAccount = (customerId, reason) => {
    const cust = customers.find((c) => c.id === customerId);
    setCustomers((prev) => prev.map((c) => (c.id === customerId ? { ...c, flaggedSuspicious: true } : c)));
    logAudit("FLAG_CUSTOMER", cust?.name || `ID ${customerId}`, reason);
  };

  /**
   * Dispute Resolution Actions
   */
  const resolveDispute = (disputeId, actionType, note) => {
    const dsp = disputes.find((d) => d.id === disputeId);
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === disputeId
          ? { ...d, status: "Resolved", resolutionNote: `${actionType}: ${note}` }
          : d
      )
    );
    logAudit("RESOLVE_DISPUTE", `${disputeId} (${actionType})`, note);
  };

  /**
   * Pricing & Coupon Actions
   */
  const createCoupon = (newCoupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
    logAudit("CREATE_COUPON", `Code ${newCoupon.code}`, `Discount ${newCoupon.discountVal}`);
  };

  /**
   * Zone Management
   */
  const toggleZoneServiceability = (zoneId, reason) => {
    const zn = zones.find((z) => z.id === zoneId);
    const newServiceable = !zn.serviceable;
    setZones((prev) => prev.map((z) => (z.id === zoneId ? { ...z, serviceable: newServiceable } : z)));
    logAudit("TOGGLE_ZONE", `${zn?.name} (${newServiceable ? "Serviceable" : "Unserviceable"})`, reason);
  };

  /**
   * Moderation Actions
   */
  const moderateReview = (reviewId, decision, reason) => {
    const rev = flaggedReviews.find((r) => r.id === reviewId);
    setFlaggedReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, status: decision } : r)));
    logAudit("MODERATE_REVIEW", `${rev?.restaurantName} review`, `${decision}: ${reason}`);
  };

  return (
    <AdminContext.Provider
      value={{
        currentRoleKey,
        setCurrentRoleKey,
        currentRole,
        restaurants,
        riders,
        customers,
        disputes,
        coupons,
        zones,
        flaggedReviews,
        auditLogs,
        defaultCommission,
        setDefaultCommission,
        approveRestaurant,
        suspendRestaurant,
        updateCommission,
        approveRiderKYC,
        suspendRider,
        issueRefund,
        flagCustomerAccount,
        resolveDispute,
        createCoupon,
        toggleZoneServiceability,
        moderateReview
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
