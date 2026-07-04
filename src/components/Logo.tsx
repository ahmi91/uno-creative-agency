/**
 * Logo.tsx
 * The Uno "reverse card" mark — brushed-metal card face with a foil
 * reverse-arrow glyph. `size` controls the rendered width in px.
 * `animated` adds the slow light-sweep (used once, big, in the hero).
 */
export default function Logo({
  size = 40,
  animated = false,
  className = "",
}: {
  size?: number;
  animated?: boolean;
  className?: string;
}) {
  const h = size * 1.5;
  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 120 180"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Uno Creative Agency"
    >
      <defs>
        <linearGradient id="metalBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3a3d42" />
          <stop offset="18%" stopColor="#8b8f96" />
          <stop offset="35%" stopColor="#e8eaed" />
          <stop offset="50%" stopColor="#adb1b8" />
          <stop offset="65%" stopColor="#f2f3f5" />
          <stop offset="82%" stopColor="#6d7076" />
          <stop offset="100%" stopColor="#26282c" />
        </linearGradient>
        <linearGradient id="metalEdge" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0e0f11" />
          <stop offset="100%" stopColor="#3f4247" />
        </linearGradient>
        <linearGradient id="foilArrow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c9a227" />
          <stop offset="45%" stopColor="#f4d873" />
          <stop offset="55%" stopColor="#d0263b" />
          <stop offset="100%" stopColor="#7a0f1e" />
        </linearGradient>
        <linearGradient id="sweep" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* card body */}
      <rect x="4" y="4" width="112" height="172" rx="14" fill="url(#metalEdge)" />
      <rect x="7" y="7" width="106" height="166" rx="12" fill="url(#metalBody)" />
      <rect
        x="7"
        y="7"
        width="106"
        height="166"
        rx="12"
        fill="none"
        stroke="#1a1b1d"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* reverse arrows (double chevron loop, foil finish) */}
      <g transform="translate(60,90)">
        <path
          d="M -30 -18 L 6 -18 L 6 -34 L 34 -8 L 6 18 L 6 2 L -30 2 Z"
          fill="url(#foilArrow)"
          transform="rotate(0)"
        />
        <path
          d="M 30 18 L -6 18 L -6 34 L -34 8 L -6 -18 L -6 -2 L 30 -2 Z"
          fill="url(#foilArrow)"
          opacity="0.85"
        />
      </g>

      {/* light sweep */}
      {animated && (
        <rect
          x="-60"
          y="0"
          width="40"
          height="180"
          fill="url(#sweep)"
          transform="skewX(-20)"
        >
          <animate
            attributeName="x"
            from="-60"
            to="140"
            dur="3.2s"
            repeatCount="indefinite"
            begin="0.5s"
          />
        </rect>
      )}

      {/* corner marks, like a real card */}
      <text x="16" y="26" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700" fill="#1a1b1d" opacity="0.55">U</text>
      <text x="104" y="164" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700" fill="#1a1b1d" opacity="0.55" transform="rotate(180 104 164)">U</text>
    </svg>
  );
}
