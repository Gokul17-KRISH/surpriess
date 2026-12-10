import React from 'react';

export function CherryBlossomIcon({ size = 56, className = '', style = {}, onClick, ariaLabel = 'Touch the blossom' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`blossom-btn ${className}`}
      style={{
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: onClick ? 'pointer' : 'default',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        outline: 'none',
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="petalGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fff5f8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f9b4c9" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#eb7fa3" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe5ec" />
            <stop offset="65%" stopColor="#e2527d" />
            <stop offset="100%" stopColor="#9e2a4e" stopOpacity="0" />
          </radialGradient>
          <filter id="softGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#softGlow)">
          {[0, 72, 144, 216, 288].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 60 60)`}>
              {/* Notched sakura petal */}
              <path
                d="M60 56 C46 42, 41 18, 53 10 C56 8, 59 13, 60 16 C61 13, 64 8, 67 10 C79 18, 74 42, 60 56 Z"
                fill="url(#petalGrad)"
                stroke="#f59ab7"
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />
              {/* Delicate petal veins */}
              <path
                d="M60 52 C57 39, 55 28, 54 19 M60 52 C60 39, 60 29, 60 21 M60 52 C63 39, 65 28, 66 19"
                stroke="#c94b75"
                strokeWidth="0.7"
                strokeOpacity="0.35"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Center glow & stamens */}
          <circle cx="60" cy="60" r="11" fill="url(#centerGlow)" />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = 60 + Math.cos(rad) * 12;
            const y2 = 60 + Math.sin(rad) * 12;
            return (
              <g key={deg}>
                <line
                  x1="60"
                  y1="60"
                  x2={x2}
                  y2={y2}
                  stroke="#9e2a4e"
                  strokeWidth="0.9"
                  strokeOpacity="0.7"
                />
                <circle cx={x2} cy={y2} r="1.4" fill="#ffd166" />
              </g>
            );
          })}
          <circle cx="60" cy="60" r="3.4" fill="#a83256" />
        </g>
      </svg>
    </button>
  );
}
