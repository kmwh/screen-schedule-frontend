import React, { useId } from 'react';

/**
 * Minimal geometric DeskCanvas brand emblem.
 * Combines a stylized 'D' silhouette, modular desktop canvas tiles,
 * and DeskCanvas's signature calm sage vertical bar.
 *
 * Variants:
 * - "badge": Dark studio squircle with gradient border & 3-tone sage mark (default)
 * - "mark":  3-tone sage mark without outer squircle background
 * - "mono":  CurrentColor single-tone mark for subtle watermarks
 */
export const DeskCanvasLogo = ({
  variant = 'badge',
  className = 'w-7 h-7',
  style,
  title = 'DeskCanvas',
}) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `dc-bg-${uid}`;
  const borderId = `dc-border-${uid}`;
  const accentId = `dc-accent-${uid}`;

  if (variant === 'mono') {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={className}
        style={style}
        aria-hidden="true"
      >
        <rect x="6.5" y="6.5" width="5.5" height="19" rx="2.3" fill="currentColor" />
        <path
          d="M16.5 6.5H20.5C23.2614 6.5 25.5 8.73858 25.5 11.5V12.8C25.5 13.9046 24.6046 14.8 23.5 14.8H16.5C15.3954 14.8 14.5 13.9046 14.5 12.8V8.5C14.5 7.39543 15.3954 6.5 16.5 6.5Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
        <path
          d="M16.5 17.2H23.5C24.6046 17.2 25.5 18.0954 25.5 19.2V20.5C25.5 23.2614 23.2614 25.5 20.5 25.5H16.5C15.3954 25.5 14.5 24.6046 14.5 23.5V19.2C14.5 18.0954 15.3954 17.2 16.5 17.2Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      style={style}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={bgId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#192621" />
          <stop offset="100%" stopColor="#0d1210" />
        </linearGradient>
        <linearGradient id={borderId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ae4b5" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#5ea881" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id={accentId} x1="6.5" y1="6.5" x2="12" y2="25.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ce5b7" />
          <stop offset="100%" stopColor="#529a74" />
        </linearGradient>
      </defs>

      {variant === 'badge' && (
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill={`url(#${bgId})`}
          stroke={`url(#${borderId})`}
          strokeWidth="1.2"
        />
      )}

      <rect x="6.5" y="6.5" width="5.5" height="19" rx="2.3" fill={`url(#${accentId})`} />
      <path
        d="M16.5 6.5H20.5C23.2614 6.5 25.5 8.73858 25.5 11.5V12.8C25.5 13.9046 24.6046 14.8 23.5 14.8H16.5C15.3954 14.8 14.5 13.9046 14.5 12.8V8.5C14.5 7.39543 15.3954 6.5 16.5 6.5Z"
        fill="#e6f7ee"
      />
      <path
        d="M16.5 17.2H23.5C24.6046 17.2 25.5 18.0954 25.5 19.2V20.5C25.5 23.2614 23.2614 25.5 20.5 25.5H16.5C15.3954 25.5 14.5 24.6046 14.5 23.5V19.2C14.5 18.0954 15.3954 17.2 16.5 17.2Z"
        fill="#5ea881"
        fillOpacity="0.46"
      />
    </svg>
  );
};
