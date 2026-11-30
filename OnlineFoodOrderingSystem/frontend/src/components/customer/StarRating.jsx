import React from "react";

function StarRating({ rating = 5, size = 14 }) {
  return (
    <span className="sw-rating-pill" style={{ fontSize: `${size}px` }}>
      ★ {rating}
    </span>
  );
}

export default StarRating;
