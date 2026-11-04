interface NiDamIconProps {
  size?: number;
  className?: string;
}

/**
 * NiDam zellige-inspired diamond lattice logo icon.
 * Green outer diamond, white inner lattice ring, white center diamond.
 */
export default function NiDamIcon({ size = 36, className = '' }: NiDamIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer diamond — green */}
      <polygon points="20,1 39,20 20,39 1,20" fill="#09B43A" />

      {/* Four quadrant accent cells */}
      <polygon points="20,7 27,14 20,21 13,14" fill="white" fillOpacity="0.18" />
      <polygon points="27,20 33,26 20,21 27,14" fill="white" fillOpacity="0.18" />
      <polygon points="13,26 20,21 27,26 20,33" fill="white" fillOpacity="0.18" />
      <polygon points="7,20 13,14 20,21 13,26"  fill="white" fillOpacity="0.18" />

      {/* Middle diamond ring */}
      <polygon
        points="20,7 33,20 20,33 7,20"
        fill="none"
        stroke="white"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Spokes from outer diamond tip to middle ring */}
      <line x1="20" y1="1"  x2="20" y2="7"  stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="39" y1="20" x2="33" y2="20" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="20" y1="39" x2="20" y2="33" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="1"  y1="20" x2="7"  y2="20" stroke="white" strokeWidth="1.6" strokeLinecap="round" />

      {/* Center diamond — white */}
      <polygon points="20,13 27,20 20,27 13,20" fill="white" />
    </svg>
  );
}
