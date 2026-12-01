import React from 'react';

export default function ReshefLogo({ size = 56, className = '' }) {
  const width = Math.round(size * 1.18);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={size}
      viewBox="14 10 74 63"
      fill="none"
      className={`reshef-logo-svg ${className}`}
      role="img"
      aria-label="לוגו בריסטה רשף - תותח מתנייע מיניאטורי"
    >
      <defs>
        <linearGradient id="oliveTurret" x1="24" y1="32" x2="52" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9ab072" />
          <stop offset="100%" stopColor="#5e7040" />
        </linearGradient>
        <linearGradient id="oliveHull" x1="21" y1="48" x2="65" y2="57" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#859a60" />
          <stop offset="100%" stopColor="#4c5c33" />
        </linearGradient>
        <linearGradient id="barrelGrad" x1="0" y1="-3" x2="0" y2="3" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#aec484" />
          <stop offset="50%" stopColor="#758852" />
          <stop offset="100%" stopColor="#46542f" />
        </linearGradient>
        <linearGradient id="steamGrad1" x1="75" y1="22" x2="78" y2="11" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e84118" />
          <stop offset="100%" stopColor="#f39c12" />
        </linearGradient>
        <linearGradient id="steamGrad2" x1="80" y1="24" x2="83" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff6b6b" />
          <stop offset="100%" stopColor="#f6b93b" />
        </linearGradient>
      </defs>

      {/* Soft Ground Shadow */}
      <ellipse cx="43" cy="69.5" rx="26" ry="3" fill="#2d1a0e" fillOpacity="0.22" />

      {/* Aromatic Coffee Steam & Spark Rising from Muzzle */}
      <path
        className="reshef-steam reshef-steam-1"
        d="M 75.5 21 Q 79.5 16.5 76.5 12"
        stroke="url(#steamGrad1)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        className="reshef-steam reshef-steam-2"
        d="M 80.5 23.5 Q 84.5 19.2 82 15"
        stroke="url(#steamGrad2)"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      <circle className="reshef-spark" cx="72.5" cy="15" r="1.7" fill="#e84118" />

      {/* Long Elevated Howitzer Barrel (M109 Style) */}
      <g transform="translate(49, 38.5) rotate(-29)">
        {/* Gun Mantlet */}
        <rect x="-2" y="-4" width="6" height="8" rx="1.8" fill="#58683d" stroke="#262f18" strokeWidth="1.2" />
        {/* Main Barrel Tube */}
        <rect x="3" y="-2.2" width="24" height="4.4" rx="1" fill="url(#barrelGrad)" stroke="#262f18" strokeWidth="1.15" />
        {/* Bore Evacuator (מפנה גזים) */}
        <rect x="12" y="-3.3" width="7.2" height="6.6" rx="2" fill="#82965e" stroke="#262f18" strokeWidth="1.15" />
        {/* Muzzle Brake (בלם לוע) */}
        <rect x="26" y="-3.4" width="5.2" height="6.8" rx="1.2" fill="#4b5933" stroke="#202814" strokeWidth="1.15" />
        <rect x="27.3" y="-1.8" width="1.15" height="3.6" rx="0.4" fill="#1b1008" />
        <rect x="29.2" y="-1.8" width="1.15" height="3.6" rx="0.4" fill="#1b1008" />
      </g>

      {/* Radio Antenna */}
      <line x1="25.5" y1="33.5" x2="21.5" y2="20.5" stroke="#3d4a28" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="21.5" cy="20.5" r="1.6" fill="#e84118" />

      {/* Turret (צריח) */}
      <path
        d="M 23 48.5 L 24 35.5 Q 24 33 26.5 33 L 47 33 Q 49.5 33 50.2 35.5 L 52 48.5 Z"
        fill="url(#oliveTurret)"
        stroke="#262f18"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Commander Cupola / Hatch */}
      <rect x="29.5" y="29.5" width="10" height="3.8" rx="1.5" fill="#6b7d4b" stroke="#262f18" strokeWidth="1.15" />

      {/* Coffee Bean Emblem on Turret */}
      <g transform="translate(37, 41) rotate(-22)">
        <ellipse cx="0" cy="0" rx="4.6" ry="3.2" fill="#f6b93b" stroke="#3b1f0e" strokeWidth="1.05" />
        <path d="M -3.2 0.3 Q 0 -1.1 3.2 0.3" stroke="#3b1f0e" strokeWidth="1.05" strokeLinecap="round" fill="none" />
      </g>

      {/* Hull (תובה) */}
      <path
        d="M 20.5 57.5 L 22.5 48.5 L 58 48.5 L 65.5 53.5 L 64.5 57.5 Z"
        fill="url(#oliveHull)"
        stroke="#262f18"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Hull Highlight & Headlight */}
      <line x1="23.5" y1="50.5" x2="57" y2="50.5" stroke="#c3d69b" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="62.2" cy="53" r="1.6" fill="#ffdf70" stroke="#3b1f0e" strokeWidth="0.6" />

      {/* Tracks (זחלים) */}
      <rect x="19" y="57" width="46.5" height="12.5" rx="6.25" fill="#23282b" stroke="#3c4449" strokeWidth="1.4" />
      <rect x="21.8" y="59.4" width="40.9" height="7.7" rx="3.85" fill="#131618" />

      {/* 5 Road Wheels */}
      {[26, 34, 42, 50, 58].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="63.25" r="3.1" fill="#657848" stroke="#262f18" strokeWidth="0.9" />
          <circle cx={cx} cy="63.25" r="1.3" fill="#f6b93b" />
        </g>
      ))}
    </svg>
  );
}
