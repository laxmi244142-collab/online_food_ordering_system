import React, { useState, useRef, useEffect } from "react";
import { useRiderOrder } from "../../context/RiderOrderContext";

function OtpModal({ isOpen, onClose }) {
  const { order, submitOTP } = useRiderOrder();
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    if (isOpen) {
      setDigits(["", "", "", ""]);
      setError("");
      setTimeout(() => {
        if (inputRefs[0].current) inputRefs[0].current.focus();
      }, 100);
    }
  }, [isOpen]);

  if (!isOpen || !order) return null;

  const handleChange = (index, value) => {
    // Only accept numeric digit
    if (value && !/^\d+$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);
    setError("");

    // Auto-advance to next input
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpCode = digits.join("");
    if (otpCode.length < 4) {
      setError("Please enter complete 4-digit OTP code.");
      return;
    }

    const res = submitOTP(otpCode);
    if (!res.success) {
      setError(res.message);
    } else {
      onClose();
    }
  };

  return (
    <div className="rf-modal-overlay" onClick={onClose}>
      <div className="rf-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="rf-modal-header">
          <h3 className="rf-modal-title">🔑 Enter Delivery OTP</h3>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
              color: "#64748b"
            }}
          >
            ✕
          </button>
        </div>

        <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 12px" }}>
          Ask customer <strong>{order.customer?.name}</strong> for the 4-digit OTP code provided on their order screen.
        </p>

        <div style={{ background: "#f8fafc", padding: "8px 12px", borderRadius: "8px", fontSize: "12px", color: "#0369a1", marginBottom: "16px" }}>
          💡 <em>Demo Hint: Correct OTP for this order is <strong>{order.otp}</strong></em>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="rf-otp-inputs">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={inputRefs[idx]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="rf-otp-box"
              />
            ))}
          </div>

          {error && <div className="rf-error-text">⚠️ {error}</div>}

          <button
            type="submit"
            className="rf-primary-bottom-btn"
            style={{ marginTop: "12px" }}
          >
            Verify OTP & Complete Delivery
          </button>
        </form>
      </div>
    </div>
  );
}

export default OtpModal;
