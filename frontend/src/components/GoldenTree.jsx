export const GoldenTree = () => (
  <svg viewBox="0 0 200 220" className="w-36 md:w-40">
    <ellipse cx="100" cy="205" rx="60" ry="10" fill="#ffd700" opacity="0.12" />
    <g className="tree-grow" style={{ transformOrigin: "100px 205px" }}>
      <path d="M100 205 C 98 160, 96 130, 100 95 C 103 125, 102 160, 100 205 Z" fill="#8a6d3b" />
      <path d="M100 140 C 85 125, 72 118, 60 112 M100 120 C 115 105, 128 100, 142 92" stroke="#8a6d3b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="100" cy="78" r="34" fill="#00e676" opacity="0.9" />
      <circle cx="66" cy="100" r="22" fill="#00c853" opacity="0.9" />
      <circle cx="138" cy="82" r="24" fill="#69f0ae" opacity="0.9" />
    </g>
    {[
      [70, 70], [130, 55], [100, 45], [55, 115], [150, 100],
    ].map(([x, y], i) => (
      <g key={i} className="tree-coin" style={{ transformOrigin: `${x}px ${y}px` }}>
        <circle cx={x} cy={y} r="9" fill="#ffd700" stroke="#e6b800" strokeWidth="1.5" />
        <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="#8a6d3b">
          Rp
        </text>
      </g>
    ))}
  </svg>
);
