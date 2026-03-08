import React, { useId } from 'react';

/**
 * FabricPattern
 * Renders a decorative SVG pattern that mimics woven fabric texture.
 * Used as a background fill for product cards and category tiles.
 */
export default function FabricPattern({ color1, color2, style }) {
  const id = useId().replace(/:/g, '');

  return (
    <svg
      width="100%"
      height="100%"
      style={{ position: 'absolute', inset: 0, ...style }}
      aria-hidden="true"
    >
      <defs>
        {/* Woven tile pattern */}
        <pattern
          id={`pat-${id}`}
          x="0" y="0"
          width="40" height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="40" fill={color1} />
          {/* Warp threads */}
          <line x1="0"  y1="10" x2="40" y2="10" stroke={color2} strokeWidth="0.4" opacity="0.3" />
          <line x1="0"  y1="20" x2="40" y2="20" stroke={color2} strokeWidth="0.4" opacity="0.3" />
          <line x1="0"  y1="30" x2="40" y2="30" stroke={color2} strokeWidth="0.4" opacity="0.3" />
          {/* Weft threads */}
          <line x1="10" y1="0"  x2="10" y2="40" stroke={color2} strokeWidth="0.4" opacity="0.3" />
          <line x1="20" y1="0"  x2="20" y2="40" stroke={color2} strokeWidth="0.4" opacity="0.3" />
          <line x1="30" y1="0"  x2="30" y2="40" stroke={color2} strokeWidth="0.4" opacity="0.3" />
          {/* Decorative motif dots */}
          <circle cx="10" cy="10" r="2.5" fill={color2} opacity="0.4" />
          <circle cx="30" cy="30" r="2.5" fill={color2} opacity="0.4" />
          {/* Diamond motif */}
          <rect
            x="16" y="16" width="8" height="8"
            fill="none" stroke={color2}
            strokeWidth="0.5" opacity="0.5"
            transform="rotate(45 20 20)"
          />
        </pattern>

        {/* Gradient overlay */}
        <linearGradient id={`grad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={color1} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color2} stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Base pattern */}
      <rect width="100%" height="100%" fill={`url(#pat-${id})`} />
      {/* Gradient overlay for depth */}
      <rect width="100%" height="100%" fill={`url(#grad-${id})`} />
    </svg>
  );
}
