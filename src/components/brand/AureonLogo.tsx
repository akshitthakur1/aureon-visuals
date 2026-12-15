import { useId } from 'react';

interface AureonLogoProps {
  className?: string;
  title?: string;
}

/**
 * Original Aureon Visuals SVG emblem preserved with exact path geometry,
 * viewBox proportions, and metallic gold gradients.
 */
export function AureonLogo({ className = 'w-9 h-9', title = 'Aureon Visuals' }: AureonLogoProps) {
  const uid = useId().replace(/:/g, '');
  const goldId = `aureonGold-${uid}`;
  const ribbonId = `ribbonShadow-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient
          id={goldId}
          x1="15"
          y1="10"
          x2="105"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FCE79C" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8F6B14" />
        </linearGradient>
        <linearGradient
          id={ribbonId}
          x1="20"
          y1="75"
          x2="95"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9C771B" />
          <stop offset="50%" stopColor="#F6E299" />
          <stop offset="100%" stopColor="#B08722" />
        </linearGradient>
      </defs>
      {/* Back filmstrip curve behind the 'A' */}
      <path
        d="M74 31 C92 31, 98 40, 91 49"
        stroke={`url(#${ribbonId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Classical Serif Gold 'A' */}
      <path
        d="M60 14 L26 98 L19 101 L19 104 L41 104 L41 101 L34 98 L45 70 L72 70 L83 98 L75 101 L75 104 L101 104 L101 101 L94 98 L60 14 Z M48 62 L58.5 34 L69 62 L48 62 Z"
        fill={`url(#${goldId})`}
      />
      {/* Front sweeping 35mm filmstrip ribbon across the 'A' */}
      <path
        d="M27 89 C23 73, 45 59, 71 53 C92 48, 97 39, 91 34 L94 42 C99 49, 90 59, 69 64 C44 70, 27 82, 30 95 Z"
        fill={`url(#${ribbonId})`}
      />
      {/* Filmstrip sprocket holes */}
      <g fill="#070709">
        <rect x="33" y="75" width="4.2" height="3.2" rx="0.6" transform="rotate(-32 33 75)" />
        <rect x="42" y="68" width="4.5" height="3.3" rx="0.6" transform="rotate(-24 42 68)" />
        <rect x="52" y="63" width="4.8" height="3.4" rx="0.6" transform="rotate(-17 52 63)" />
        <rect x="63" y="59" width="4.8" height="3.4" rx="0.6" transform="rotate(-14 63 59)" />
        <rect x="74" y="56" width="4.5" height="3.3" rx="0.6" transform="rotate(-18 74 56)" />
        <rect x="84" y="51" width="4" height="3" rx="0.6" transform="rotate(-28 84 51)" />
      </g>
    </svg>
  );
}
