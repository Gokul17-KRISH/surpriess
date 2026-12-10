import React, { useState } from 'react';
import { CherryBlossomIcon } from '../CherryBlossomIcon';

export function IntroBlossomStage({ prompt, onTrigger }) {
  const [clicked, setClicked] = useState(false);

  const handlePress = () => {
    if (clicked) return;
    setClicked(true);
    onTrigger();
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #fff6f8 0%, #fde6ed 48%, #f8c8d8 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Ambient soft radial blush */}
      <div
        style={{
          position: 'absolute',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Centered italic prompt */}
      <h1
        className="animate-fade-up"
        style={{
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontWeight: 500,
          fontSize: 'clamp(1.65rem, 3.6vw, 2.35rem)',
          color: '#6b4754',
          letterSpacing: '0.02em',
          textAlign: 'center',
          padding: '0 24px',
          opacity: clicked ? 0 : 1,
          transition: 'opacity 0.5s ease',
        }}
      >
        {prompt}
      </h1>

      {/* Floating blossom in upper-right area */}
      <div
        style={{
          position: 'absolute',
          top: clicked ? '52%' : '13%',
          right: clicked ? '58%' : '9%',
          transform: clicked ? 'scale(0.65) rotate(-45deg)' : 'scale(1) rotate(0deg)',
          transition: 'all 0.85s cubic-bezier(0.34, 1.56, 0.64, 1)',
          zIndex: 10,
        }}
      >
        <div className={clicked ? '' : 'animate-float-bob'}>
          <CherryBlossomIcon
            size={62}
            onClick={handlePress}
            ariaLabel="Touch the blossom to begin"
          />
        </div>
      </div>
    </div>
  );
}
