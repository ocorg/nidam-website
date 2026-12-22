interface ZelligePatternProps {
  /** Unique per page: SVG patterns are referenced by id */
  id: string;
  color?: string;
  opacity?: number;
  className?: string;
}

/**
 * Line-only zellige lattice: eight-point stars (khatam) joined by straight lines, like the
 * emblem's strokes. Decorative. Fade it with a mask class so it never fills a whole section.
 */
export default function ZelligePattern({ id, color = 'rgb(0 173 60)', opacity = 0.2, className = '' }: ZelligePatternProps) {
  const pid = `zellige-${id}`;
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} style={{ opacity }}>
      <defs>
        <pattern id={pid} width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="1">
            <rect x="38" y="38" width="44" height="44" />
            <rect x="38" y="38" width="44" height="44" transform="rotate(45 60 60)" />
            <path d="M60 0V28.9M60 91.1V120M0 60H28.9M91.1 60H120M0 0 38 38M120 0 82 38M0 120 38 82M120 120 82 82" />
            <path d="M0 22 22 0M98 0l22 22M0 98l22 22M98 120l22-22" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pid})`} />
    </svg>
  );
}
