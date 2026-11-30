import React from "react";

export function LineChart7Days() {
  const points = [
    { day: "Mon", val: 320 },
    { day: "Tue", val: 410 },
    { day: "Wed", val: 380 },
    { day: "Thu", val: 520 },
    { day: "Fri", val: 680 },
    { day: "Sat", val: 890 },
    { day: "Sun", val: 940 }
  ];

  const maxVal = 1000;
  const height = 140;
  const width = 360;
  const stepX = width / (points.length - 1);

  const coords = points.map((p, i) => ({
    x: i * stepX,
    y: height - (p.val / maxVal) * (height - 20)
  }));

  const pathD = coords.reduce((acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`), "");

  return (
    <div>
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <path d={pathD} fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        {coords.map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="4" fill="#0284c7" />
            <text x={pt.x} y={height - 2} fontSize="10" fill="#64748b" textAnchor="middle">
              {points[i].day}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function DonutStatusChart() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <svg width="100" height="100" viewBox="0 0 42 42">
        <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#e2e8f0" strokeWidth="6" />
        {/* Delivered 75% Green */}
        <circle
          cx="21"
          cy="21"
          r="15.91549430918954"
          fill="transparent"
          stroke="#16a34a"
          strokeWidth="6"
          strokeDasharray="75 25"
          strokeDashoffset="25"
        />
        {/* Ongoing 18% Blue */}
        <circle
          cx="21"
          cy="21"
          r="15.91549430918954"
          fill="transparent"
          stroke="#0284c7"
          strokeWidth="6"
          strokeDasharray="18 82"
          strokeDashoffset="50"
        />
        {/* Cancelled 7% Red */}
        <circle
          cx="21"
          cy="21"
          r="15.91549430918954"
          fill="transparent"
          stroke="#dc2626"
          strokeWidth="6"
          strokeDasharray="7 93"
          strokeDashoffset="32"
        />
      </svg>

      <div style={{ fontSize: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#16a34a" }} />
          <span>Delivered (75%)</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#0284c7" }} />
          <span>Ongoing (18%)</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#dc2626" }} />
          <span>Cancelled (7%)</span>
        </div>
      </div>
    </div>
  );
}
