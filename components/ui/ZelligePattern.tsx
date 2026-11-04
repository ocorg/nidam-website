interface ZelligePatternProps {
  id: string;
  opacity?: number;
  color?: string;
  className?: string;
}

/**
 * Repeating zellige-inspired diamond lattice SVG background.
 * Purely decorative — aria-hidden.
 * Pass a unique `id` per usage to avoid SVG pattern ID conflicts.
 */
export default function ZelligePattern({
  id,
  opacity = 0.06,
  color = 'rgb(0 173 60)',
  className = '',
}: ZelligePatternProps) {
  const patternId = `zellige-${id}`;

  return (
    <svg
      aria-hidden="true"
      className={`zellige-bg ${className}`}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          {/* Outer diamond — corners touch tile edges so adjacent tiles connect */}
          <polygon
            points="20,0 40,20 20,40 0,20"
            fill="none"
            stroke={color}
            strokeWidth="0.8"
          />
          {/* Inner diamond */}
          <polygon
            points="20,8 32,20 20,32 8,20"
            fill="none"
            stroke={color}
            strokeWidth="0.5"
          />
          {/* Spokes connecting outer corners to inner diamond */}
          <line x1="20" y1="0"  x2="20" y2="8"  stroke={color} strokeWidth="0.5" />
          <line x1="40" y1="20" x2="32" y2="20" stroke={color} strokeWidth="0.5" />
          <line x1="20" y1="40" x2="20" y2="32" stroke={color} strokeWidth="0.5" />
          <line x1="0"  y1="20" x2="8"  y2="20" stroke={color} strokeWidth="0.5" />
          {/* Center accent diamond */}
          <polygon
            points="20,14 26,20 20,26 14,20"
            fill={color}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} opacity={opacity} />
    </svg>
  );
}
