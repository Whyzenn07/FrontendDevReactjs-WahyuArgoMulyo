import React from "react";

export default function StarRating({ rating, size = 18 }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.floor(rating);
    const half = !filled && i === Math.ceil(rating) && rating % 1 !== 0;
    stars.push(
      <svg
        key={i}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={{ display: "inline-block", verticalAlign: "middle" }}
      >
        <defs>
          {half && (
            <linearGradient id={`half-${i}-${size}`}>
              <stop offset="50%" stopColor="#1b2a4a" />
              <stop offset="50%" stopColor="#d1d5db" />
            </linearGradient>
          )}
        </defs>
        <polygon
          points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
          fill={
            filled
              ? "#1b2a4a"
              : half
              ? `url(#half-${i}-${size})`
              : "#d1d5db"
          }
        />
      </svg>
    );
  }
  return <span style={{ display: "inline-flex", gap: 1 }}>{stars}</span>;
}
