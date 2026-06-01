type Props = {
  showCar?: boolean;
};

export function MockMap({ showCar = false }: Props) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0e1418]">
      <svg
        viewBox="0 0 400 600"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#00d959" />
            <stop offset="100%" stopColor="#ffd60a" />
          </linearGradient>
          <radialGradient id="originGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#00d959" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00d959" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* fine grid */}
        <g stroke="#1a212a" strokeWidth="0.5" opacity="0.5">
          {Array.from({ length: 20 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 30} x2="400" y2={i * 30} />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 30} y1="0" x2={i * 30} y2="600" />
          ))}
        </g>

        {/* main streets */}
        <g stroke="#222a36" strokeWidth="8" strokeLinecap="round">
          <line x1="-10" y1="190" x2="410" y2="190" />
          <line x1="-10" y1="430" x2="410" y2="430" />
          <line x1="110" y1="-10" x2="110" y2="610" />
          <line x1="290" y1="-10" x2="290" y2="610" />
        </g>

        {/* secondary streets */}
        <g stroke="#1c232d" strokeWidth="3">
          <line x1="0" y1="100" x2="400" y2="100" />
          <line x1="0" y1="320" x2="400" y2="320" />
          <line x1="0" y1="520" x2="400" y2="520" />
          <line x1="50" y1="0" x2="50" y2="600" />
          <line x1="200" y1="0" x2="200" y2="600" />
          <line x1="360" y1="0" x2="360" y2="600" />
        </g>

        {/* origin glow */}
        <circle cx="80" cy="480" r="50" fill="url(#originGlow)" />

        {/* route */}
        <path
          d="M 80 480 Q 140 400 200 360 T 320 200"
          stroke="url(#routeGrad)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />

        {/* origin pin */}
        <circle cx="80" cy="480" r="11" fill="#0a0d12" stroke="#00d959" strokeWidth="3" />
        <circle cx="80" cy="480" r="4" fill="#00d959" />

        {/* destination pin */}
        <g transform="translate(320, 200)">
          <path
            d="M 0 0 C -10 -16 -16 -22 -16 -30 A 16 16 0 1 1 16 -30 C 16 -22 10 -16 0 0 Z"
            fill="#ffd60a"
          />
          <circle cx="0" cy="-30" r="5" fill="#0a0d12" />
        </g>

        {/* car */}
        {showCar && (
          <g transform="translate(200, 360) rotate(-30)">
            <rect
              x="-14"
              y="-7"
              width="28"
              height="14"
              rx="4"
              fill="#ffffff"
              stroke="#00d959"
              strokeWidth="1.5"
            />
            <rect x="-9" y="-4" width="18" height="8" rx="2" fill="#0a0d12" />
          </g>
        )}
      </svg>

      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(0,0,0,0.55))]" />
    </div>
  );
}
