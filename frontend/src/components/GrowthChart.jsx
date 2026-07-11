export const GrowthChart = () => (
  <svg viewBox="0 0 320 180" className="w-full max-w-md" fill="none">
    <defs>
      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#00e676" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#00e676" stopOpacity="0" />
      </linearGradient>
      <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {[40, 80, 120].map((y) => (
      <line key={y} x1="10" y1={y} x2="310" y2={y} stroke="#2b3f87" strokeOpacity="0.1" strokeDasharray="4 6" />
    ))}
    <path
      className="chart-area"
      d="M10 150 C 60 140, 90 120, 130 105 S 210 70, 250 45 S 300 22, 310 18 L310 170 L10 170 Z"
      fill="url(#areaGrad)"
    />
    <path
      className="chart-path"
      d="M10 150 C 60 140, 90 120, 130 105 S 210 70, 250 45 S 300 22, 310 18"
      stroke="#00e676"
      strokeWidth="3.5"
      strokeLinecap="round"
      filter="url(#glow)"
    />
    <circle className="chart-dot" cx="310" cy="18" r="6" fill="#00e676" filter="url(#glow)" />
    <circle className="chart-dot" cx="310" cy="18" r="2.5" fill="#0f172a" />
  </svg>
);

export const PieDonut = () => (
  <svg viewBox="0 0 120 120" className="w-28 h-28 md:w-36 md:h-36">
    <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" strokeWidth="16" />
    <circle
      className="pie-seg"
      cx="60"
      cy="60"
      r="44"
      fill="none"
      stroke="#2b3f87"
      strokeWidth="16"
      strokeDasharray="276.5"
      strokeDashoffset="276.5"
      strokeLinecap="round"
      transform="rotate(-90 60 60)"
    />
    <circle
      className="pie-seg2"
      cx="60"
      cy="60"
      r="44"
      fill="none"
      stroke="#00e676"
      strokeWidth="16"
      strokeDasharray="80 196.5"
      strokeDashoffset="-160"
      strokeLinecap="round"
      transform="rotate(-90 60 60)"
      opacity="0"
    />
    <text x="60" y="58" textAnchor="middle" className="font-mono-num" fontSize="15" fontWeight="700" fill="#0f172a">
      +24%
    </text>
    <text x="60" y="74" textAnchor="middle" fontSize="8" fill="#64748b">
      pertumbuhan
    </text>
  </svg>
);
