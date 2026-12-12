interface BrandLogoProps {
  size?: number;
  className?: string;
}

export function BrandLogo({ size = 38, className = "" }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo-svg ${className}`.trim()}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="96" height="96" rx="22" fill="#06363A" />
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="22"
        stroke="#DFB995"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <text
        x="43"
        y="57"
        textAnchor="middle"
        fill="#DFB995"
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontSize="50"
        fontWeight="600"
        letterSpacing="-1"
      >
        M
      </text>
      <text
        x="63"
        y="76"
        textAnchor="middle"
        fill="#DFB995"
        stroke="#06363A"
        strokeWidth="6.5"
        strokeLinejoin="round"
        paintOrder="stroke fill"
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontSize="52"
        fontWeight="600"
      >
        S
      </text>
    </svg>
  );
}
