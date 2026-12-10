import React, { useState } from 'react';

export function FlameStage({ onTrigger }) {
  const [pressed, setPressed] = useState(false);

  const handleClick = () => {
    if (pressed) return;
    setPressed(true);
    onTrigger();
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 50%, #fff7f4 0%, #fdeef2 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 22,
      }}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label="Light the birthday candle"
        className="animate-pop-in"
        style={{
          width: 78,
          height: 78,
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.9)',
          background: 'rgba(255, 255, 255, 0.92)',
          boxShadow: pressed
            ? '0 0 50px rgba(251, 146, 60, 0.7)'
            : '0 10px 30px rgba(225, 130, 145, 0.2), 0 0 0 8px rgba(255, 240, 242, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transform: pressed ? 'scale(1.22)' : 'scale(1)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        }}
        onMouseEnter={(e) => {
          if (!pressed) e.currentTarget.style.transform = 'scale(1.08)';
        }}
        onMouseLeave={(e) => {
          if (!pressed) e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <svg
          className="animate-flicker"
          width="34"
          height="38"
          viewBox="0 0 36 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.5 2 C21 9, 28 14, 29 23 C30 32, 24.5 39, 17.5 39 C10.5 39, 6 33, 6.5 25 C7 18, 12 14, 13 9 C14.5 12, 16.5 13, 17.5 11 C18.5 8, 18.5 5, 19.5 2 Z"
            fill="url(#flameOuter)"
          />
          <path
            d="M18 16 C20 20, 23.5 23, 23.5 28 C23.5 33, 21 36, 17.5 36 C14 36, 11.5 33, 12 28 C12.5 24, 15.5 21, 18 16 Z"
            fill="url(#flameInner)"
          />
          <defs>
            <linearGradient id="flameOuter" x1="18" y1="2" x2="18" y2="39" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#dc2626" />
            </linearGradient>
            <linearGradient id="flameInner" x1="18" y1="16" x2="18" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
          </defs>
        </svg>
      </button>

      <span
        style={{
          fontSize: 11,
          letterSpacing: '0.28em',
          color: '#b08694',
          textTransform: 'uppercase',
          fontWeight: 600,
          opacity: pressed ? 0 : 0.8,
          transition: 'opacity 0.25s ease',
        }}
      >
        Tap the flame
      </span>
    </div>
  );
}
