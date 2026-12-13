export function BrandOrbitalSvg() {
  return (
    <svg
      className="hero-orbital-svg"
      viewBox="0 0 560 440"
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        className="orbital-ring orbital-ring-outer"
        cx="280"
        cy="220"
        rx="246"
        ry="118"
        transform="rotate(-20 280 220)"
        stroke="rgba(127, 179, 184, 0.24)"
        strokeWidth="1.2"
        strokeDasharray="6 6"
      />
      <ellipse
        className="orbital-ring orbital-ring-inner"
        cx="280"
        cy="220"
        rx="208"
        ry="92"
        transform="rotate(26 280 220)"
        stroke="rgba(127, 179, 184, 0.34)"
        strokeWidth="1.3"
      />
      <circle
        className="orbital-node"
        cx="72"
        cy="176"
        r="4"
        fill="#7FB3B8"
        fillOpacity="0.9"
      />
      <circle
        className="orbital-node"
        cx="488"
        cy="264"
        r="3.5"
        fill="#2E6F73"
        fillOpacity="0.9"
      />
    </svg>
  )
}
