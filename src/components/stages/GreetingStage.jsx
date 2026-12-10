import React from 'react';

function MiniHeartCake() {
  return (
    <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Heart candle */}
      <path
        d="M32 10 C32 6, 36 4, 37 8 C38 11, 34 14, 32 15 C30 14, 26 11, 27 8 C28 4, 32 6, 32 10 Z"
        fill="#ff8fab"
        stroke="#7d2948"
        strokeWidth="1.6"
      />
      <rect x="30.5" y="15" width="3" height="7" rx="1" fill="#ffd166" stroke="#7d2948" strokeWidth="1.4" />
      {/* Top tier */}
      <rect x="18" y="22" width="28" height="12" rx="4" fill="#ffe5ec" stroke="#7d2948" strokeWidth="1.8" />
      <path
        d="M18 27 Q23 32 27 27 Q32 32 37 27 Q41 32 46 27"
        stroke="#ff7597"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Bottom tier */}
      <rect x="12" y="34" width="40" height="16" rx="5" fill="#ffc2d1" stroke="#7d2948" strokeWidth="1.8" />
      <path
        d="M12 40 Q18 45 24 40 Q30 45 36 40 Q42 45 48 40 L52 40"
        stroke="#fff0f3"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Plate */}
      <ellipse cx="32" cy="52" rx="25" ry="3.5" fill="#f7d6e0" stroke="#7d2948" strokeWidth="1.6" />
      {/* Tiny sprinkles */}
      <circle cx="23" cy="25" r="1.2" fill="#ff4d6d" />
      <circle cx="39" cy="24" r="1.2" fill="#4cc9f0" />
      <circle cx="20" cy="45" r="1.3" fill="#ff4d6d" />
      <circle cx="32" cy="46" r="1.3" fill="#ffd166" />
      <circle cx="44" cy="45" r="1.3" fill="#72efdd" />
    </svg>
  );
}

export function GreetingStage({ lines }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, #fdf6ef 0%, #fdf0f3 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 28px',
        textAlign: 'center',
      }}
    >
      <div className="animate-fade-up" style={{ marginBottom: 22 }}>
        <MiniHeartCake />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          maxWidth: 420,
        }}
      >
        {lines.map((line, index) => (
          <p
            key={index}
            className="animate-fade-up"
            style={{
              fontFamily: 'var(--font-hand)',
              fontSize: 'clamp(1.65rem, 3.8vw, 2.2rem)',
              lineHeight: 1.35,
              color: '#5a2238',
              animationDelay: `${0.14 * (index + 1)}s`,
            }}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
