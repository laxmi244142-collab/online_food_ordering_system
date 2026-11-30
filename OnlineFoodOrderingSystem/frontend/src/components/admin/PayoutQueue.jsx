import React, { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import ActionReasonModal from "./ActionReasonModal";

function PayoutQueue() {
  const { restaurants, riders } = useAdmin();

  const [payoutTab, setPayoutTab] = useState("RESTAURANTS"); // RESTAURANTS | RIDERS
  const [overrideTarget, setOverrideTarget] = useState(null);

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "800", color: "#0f172a", margin: "0 0 4px 0" }}>
          👛 Payouts & Settlement Queues
        </h2>
        <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
          Manage automated weekly bank transfers and manual dispute payout overrides for partners.
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => setPayoutTab("RESTAURANTS")}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "1px solid",
            borderColor: payoutTab === "RESTAURANTS" ? "#0284c7" : "#cbd5e1",
            background: payoutTab === "RESTAURANTS" ? "#e0f2fe" : "#ffffff",
            color: payoutTab === "RESTAURANTS" ? "#0369a1" : "#475569",
            fontWeight: "800",
            cursor: "pointer"
          }}
        >
          🏨 Restaurant Settlements
        </button>

        <button
          onClick={() => setPayoutTab("RIDERS")}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "1px solid",
            borderColor: payoutTab === "RIDERS" ? "#0284c7" : "#cbd5e1",
            background: payoutTab === "RIDERS" ? "#e0f2fe" : "#ffffff",
            color: payoutTab === "RIDERS" ? "#0369a1" : "#475569",
            fontWeight: "800",
            cursor: "pointer"
          }}
        >
          🛵 Rider Fleet Payouts
        </button>
      </div>

      <div className="ap-table-card">
        <table className="ap-table">
          <thead>
            <tr>
              <th>Partner Name</th>
              <th>Bank Account / Payout Method</th>
              <th>Pending Amount</th>
              <th>Scheduled Payout Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {payoutTab === "RESTAURANTS"
              ? restaurants.map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.name}</strong></td>
                    <td><code>{r.documents.bankAccount}</code></td>
                    <td><strong>Rs. {r.payoutPending}</strong></td>
                    <td>2026-08-07 (Weekly Friday Settlement)</td>
                    <td>
                      <span className={`ap-badge ${r.payoutPending > 0 ? "ap-badge-pending" : "ap-badge-active"}`}>
                        {r.payoutPending > 0 ? "Pending Transfer" : "Settled"}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => setOverrideTarget(r.name)}
                        style={{ background: "#0284c7", color: "#ffffff", border: "none", borderRadius: "6px", padding: "4px 8px", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}
                      >
                        Manual Override Transfer
                      </button>
                    </td>
                  </tr>
                ))
              : riders.map((r) => (
                  <tr key={r.id}>
                    <td><strong>{r.name}</strong></td>
                    <td><code>eSewa / Khalti ({r.kyc.aadhaar})</code></td>
                    <td><strong>Rs. {r.earningsToday * 5}</strong></td>
                    <td>2026-08-07 (Daily Fleet Payout)</td>
                    <td>
                      <span className="ap-badge ap-badge-pending">Pending Transfer</span>
                    </td>
                    <td>
                      <button
                        onClick={() => setOverrideTarget(r.name)}
                        style={{ background: "#0284c7", color: "#ffffff", border: "none", borderRadius: "6px", padding: "4px 8px", fontSize: "11px", fontWeight: "700", cursor: "pointer" }}
                      >
                        Manual Override Transfer
                      </button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      <ActionReasonModal
        isOpen={Boolean(overrideTarget)}
        title={`Manual Payout Override: ${overrideTarget}`}
        promptText="Mandatory reason required for manual bank transfer release outside automated cycle."
        actionButtonText="Release Manual Settlement"
        onConfirm={() => setOverrideTarget(null)}
        onClose={() => setOverrideTarget(null)}
      />
    </div>
  );
}

export default PayoutQueue;
