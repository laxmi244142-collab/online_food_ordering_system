import React from "react";

function StarRating({ rating = 5, maxStars = 5, size = 18, onChange = null }) {
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    const isFilled = i <= Math.floor(rating);
    const isHalf = i === Math.ceil(rating) && !Number.isInteger(rating);

    stars.push(
      <span
        key={i}
        onClick={() => onChange && onChange(i)}
        style={{
          cursor: onChange ? "pointer" : "default",
          display: "inline-flex",
          color: isFilled || isHalf ? "#f59e0b" : "#cbd5e1",
          marginRight: "2px"
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={isFilled ? "currentColor" : isHalf ? "url(#halfGrad)" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <linearGradient id="halfGrad">
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#cbd5e1" stopOpacity="1" />
            </linearGradient>
          </defs>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </span>
    );
  }

  return <div style={{ display: "inline-flex", alignItems: "center" }}>{stars}</div>;
}

export default StarRating;
