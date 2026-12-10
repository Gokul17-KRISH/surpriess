import React, { useState } from 'react';
import { CherryBlossomIcon } from '../CherryBlossomIcon';

export function SecondBlossomStage({ prompt, onTrigger }) {
  const [triggered, setTriggered] = useState(false);

  const handleClick = () => {
    if (triggered) return;
    setTriggered(true);
    onTrigger();
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#fbf3e4',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Soft pink center halo */}
      <div
        style={{
          position: 'absolute',
          width: 340,
          height: 340,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(246, 178, 198, 0.45) 0%, rgba(251, 243, 228, 0) 70%)',
          pointerEvents: 'none',
          transform: triggered ? 'scale(1.8)' : 'scale(1)',
          transition: 'transform 0.9s ease',
        }}
      />

      <div
        className={triggered ? '' : 'animate-pulse-soft'}
        style={{
          zIndex: 5,
          transform: triggered ? 'scale(1.25) rotate(25deg)' : 'scale(1)',
          transition: 'transform 0.6s ease',
        }}
      >
        <CherryBlossomIcon size={82} onClick={handleClick} ariaLabel="Touch the blossom" />
      </div>

      <p
        style={{
          position: 'absolute',
          bottom: '16%',
          fontSize: 11,
          letterSpacing: '0.32em',
          fontWeight: 600,
          color: '#a3808c',
          textTransform: 'uppercase',
          opacity: triggered ? 0 : 0.85,
          transition: 'opacity 0.35s ease',
        }}
      >
        {prompt}
      </p>
    </div>
  );
}
