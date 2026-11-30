import React, { useState } from "react";
import { useKitchenOrders } from "../../context/KitchenOrderContext";
import StarRating from "./StarRating";

function ReviewsScreen() {
  const { reviews, summaryStats, postReviewReply, flagReview } = useKitchenOrders();
  const [selectedFilter, setSelectedFilter] = useState("ALL"); // ALL | 5 | 4 | 3 | 1-2
  const [replyTextMap, setReplyTextMap] = useState({});
  const [activeReplyId, setActiveReplyId] = useState(null);

  // Calculate Rating Distribution
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    if (counts[r.rating] !== undefined) counts[r.rating]++;
  });

  const totalReviews = reviews.length;

  const filteredReviews = reviews.filter((r) => {
    if (selectedFilter === "ALL") return true;
    if (selectedFilter === "1-2") return r.rating === 1 || r.rating === 2;
    return r.rating === Number(selectedFilter);
  });

  const handlePostReply = (reviewId) => {
    const text = replyTextMap[reviewId];
    if (!text || !text.trim()) return;
    postReviewReply(reviewId, text);
    setActiveReplyId(null);
  };

  return (
    <div>
      {/* Top Ratings Overview & Distribution */}
      <div
        style={{
          background: "#ffffff",
          borderRadius: "16px",
          border: "1px solid #e2e8f0",
          padding: "24px",
          marginBottom: "24px",
          boxShadow: "0 4px 14px rgba(0, 0, 0, 0.02)"
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "24px", alignItems: "center" }}>
          {/* Left Score Box */}
          <div style={{ textAlign: "center", borderRight: "1px solid #e2e8f0", paddingRight: "20px" }}>
            <div style={{ fontSize: "48px", fontWeight: "800", color: "#0f172a", lineHeight: 1 }}>
              {summaryStats.ratingAvg}
            </div>
            <div style={{ margin: "8px 0 4px" }}>
              <StarRating rating={Number(summaryStats.ratingAvg)} size={22} />
            </div>
            <div style={{ fontSize: "13px", color: "#64748b", fontWeight: "600" }}>
              Based on {totalReviews} Customer Reviews
            </div>
          </div>

          {/* Right Distribution Chart */}
          <div>
            <div style={{ fontSize: "13px", fontWeight: "800", color: "#475569", textTransform: "uppercase", marginBottom: "10px" }}>
              Rating Breakdown
            </div>
            <div className="kd-rating-chart">
              {[5, 4, 3, 2, 1].map((starNum) => {
                const count = counts[starNum] || 0;
                const pct = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                return (
                  <div key={starNum} className="kd-chart-row">
                    <span style={{ width: "40px", color: "#64748b" }}>{starNum} ⭐</span>
                    <div className="kd-chart-bar-bg">
                      <div className="kd-chart-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span style={{ width: "30px", color: "#94a3b8", textAlign: "right" }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
          Recent Customer Reviews ({filteredReviews.length})
        </h3>

        <div style={{ display: "flex", gap: "6px" }}>
          {[
            { id: "ALL", label: "All Reviews" },
            { id: "5", label: "5 ⭐" },
            { id: "4", label: "4 ⭐" },
            { id: "1-2", label: "⚠️ 1-2 ⭐ Complaints" }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              style={{
                padding: "6px 12px",
                borderRadius: "8px",
                border: "1px solid",
                borderColor: selectedFilter === f.id ? "#0284c7" : "#cbd5e1",
                background: selectedFilter === f.id ? "#e0f2fe" : "#ffffff",
                color: selectedFilter === f.id ? "#0369a1" : "#475569",
                fontSize: "12px",
                fontWeight: "700",
                cursor: "pointer"
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {filteredReviews.length === 0 ? (
          <div style={{ background: "#ffffff", padding: "30px", textAlign: "center", borderRadius: "12px", color: "#64748b" }}>
            No reviews matching this filter.
          </div>
        ) : (
          filteredReviews.map((rev) => (
            <div
              key={rev.id}
              style={{
                background: "#ffffff",
                borderRadius: "14px",
                border: rev.flagged ? "1px solid #fca5a5" : "1px solid #e2e8f0",
                padding: "18px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.02)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <StarRating rating={rev.rating} size={16} />
                    <span style={{ fontSize: "14px", fontWeight: "800", color: "#0f172a" }}>
                      👤 {rev.customer.firstName} {rev.customer.lastInitial}
                    </span>
                    <span style={{ fontSize: "11px", color: "#94a3b8", background: "#f1f5f9", padding: "2px 6px", borderRadius: "4px" }}>
                      Order {rev.orderNumber}
                    </span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>Reviewed on {rev.date}</div>
                </div>

                {/* Flag / Moderation Button */}
                <button
                  onClick={() => flagReview(rev.id)}
                  disabled={rev.flagged}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: rev.flagged ? "#dc2626" : "#64748b",
                    cursor: rev.flagged ? "default" : "pointer"
                  }}
                >
                  {rev.flagged ? "🚩 Sent for Admin Moderation" : "🚩 Flag as Inappropriate"}
                </button>
              </div>

              {/* Review Comment */}
              <p style={{ fontSize: "13px", color: "#334155", margin: "8px 0 12px", lineHeight: "1.5" }}>
                "{rev.comment}"
              </p>

              {/* Public Restaurant Reply */}
              {rev.restaurantReply ? (
                <div
                  style={{
                    background: "#f0fdf4",
                    borderLeft: "3px solid #16a34a",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#15803d"
                  }}
                >
                  <strong>💬 Official Restaurant Reply:</strong>
                  <div style={{ marginTop: "2px" }}>{rev.restaurantReply}</div>
                </div>
              ) : (
                <div>
                  {activeReplyId === rev.id ? (
                    <div style={{ marginTop: "10px" }}>
                      <textarea
                        rows={2}
                        placeholder="Write a polite, public reply to this customer..."
                        value={replyTextMap[rev.id] || ""}
                        onChange={(e) => setReplyTextMap({ ...replyTextMap, [rev.id]: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "8px",
                          borderRadius: "8px",
                          border: "1px solid #cbd5e1",
                          fontSize: "12px",
                          marginBottom: "6px"
                        }}
                      />
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => handlePostReply(rev.id)}
                          style={{
                            background: "#16a34a",
                            color: "#ffffff",
                            border: "none",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: "700",
                            cursor: "pointer"
                          }}
                        >
                          Post Reply
                        </button>
                        <button
                          onClick={() => setActiveReplyId(null)}
                          style={{
                            background: "#f1f5f9",
                            border: "1px solid #cbd5e1",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            cursor: "pointer"
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setActiveReplyId(rev.id)}
                      style={{
                        background: "#e0f2fe",
                        color: "#0369a1",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer"
                      }}
                    >
                      💬 Post Public Reply
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ReviewsScreen;
