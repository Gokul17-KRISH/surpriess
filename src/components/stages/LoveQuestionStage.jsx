import React, { useRef, useState } from 'react';
import { CherryBlossomIcon } from '../CherryBlossomIcon';
import { sound } from '../../utils/sound';

const TEASE_LINES = [
  'Nice try! 😜',
  'Oops, wrong button! 💕',
  "You can't say no to me! 🥺",
  'Nope, not allowed! 💖',
  'Just tap Yes already! 🫶',
];

export function LoveQuestionStage({ title = 'Do you love me?', subtitle = 'Choose wisely ♡', onYes }) {
  const containerRef = useRef(null);
  const [noAttempts, setNoAttempts] = useState(0);
  const [noPos, setNoPos] = useState(null); // { x, y } once dodging starts
  const [accepted, setAccepted] = useState(false);

  const dodgeNoButton = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if (accepted) return;

    sound.error();

    const rect = containerRef.current?.getBoundingClientRect();
    const width = rect?.width || window.innerWidth;
    const height = rect?.height || window.innerHeight;

    // Keep within comfortable screen margins (avoid top controls & bottom music pill)
    const btnW = 110;
    const btnH = 48;
    const minX = 24;
    const maxX = Math.max(minX + 20, width - btnW - 24);
    const minY = 80;
    const maxY = Math.max(minY + 20, height - btnH - 85);

    let nextX = minX + Math.random() * (maxX - minX);
    let nextY = minY + Math.random() * (maxY - minY);

    // Ensure it visibly jumps away from its previous spot
    if (noPos) {
      for (let i = 0; i < 6; i++) {
        if (Math.hypot(nextX - noPos.x, nextY - noPos.y) > 95) break;
        nextX = minX + Math.random() * (maxX - minX);
        nextY = minY + Math.random() * (maxY - minY);
      }
    }

    setNoPos({ x: nextX, y: nextY });
    setNoAttempts((prev) => prev + 1);
  };

  const handleYes = () => {
    if (accepted) return;
    setAccepted(true);
    sound.unlock();
    setTimeout(() => {
      onYes();
    }, 320);
  };

  const yesScale = Math.min(1.42, 1 + noAttempts * 0.06);
  const teaseMessage = noAttempts > 0 ? TEASE_LINES[(noAttempts - 1) % TEASE_LINES.length] : subtitle;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: accepted
          ? 'radial-gradient(circle at 50% 45%, #fff5f8 0%, #fde2ec 100%)'
          : '#fbf3e4',
        transition: 'background 0.35s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 20px',
        overflow: 'hidden',
      }}
    >
      <div
        className="animate-fade-up"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 420,
          zIndex: 10,
        }}
      >
        <div className="animate-float-bob" style={{ marginBottom: 18 }}>
          <CherryBlossomIcon size={64} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(2.35rem, 6vw, 3.1rem)',
            fontWeight: 700,
            color: '#5a2238',
            marginBottom: 8,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h2>

        <p
          key={noAttempts}
          className={noAttempts > 0 ? 'animate-pop-in' : ''}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            fontWeight: 600,
            color: noAttempts > 0 ? '#c94b75' : '#8c5c6e',
            marginBottom: 34,
            minHeight: 22,
          }}
        >
          {teaseMessage}
        </p>

        {/* Yes & Initial No Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            minHeight: 64,
          }}
        >
          <button
            type="button"
            onClick={handleYes}
            style={{
              padding: '13px 34px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #ec6090 0%, #b82e5c 100%)',
              color: '#fff',
              fontFamily: 'var(--font-sans)',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(184, 46, 92, 0.32)',
              transform: accepted ? 'scale(1.18)' : `scale(${yesScale})`,
              transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease',
            }}
          >
            Yes ❤️
          </button>

          {!noPos && (
            <button
              type="button"
              onMouseEnter={dodgeNoButton}
              onPointerDown={dodgeNoButton}
              onClick={dodgeNoButton}
              style={{
                padding: '13px 30px',
                borderRadius: 999,
                border: '1px solid rgba(125, 41, 72, 0.16)',
                background: 'rgba(255, 255, 255, 0.9)',
                color: '#6b3b4e',
                fontFamily: 'var(--font-sans)',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(125, 65, 85, 0.08)',
              }}
            >
              No
            </button>
          )}
        </div>
      </div>

      {/* Floating dodging No button once triggered */}
      {noPos && !accepted && (
        <button
          type="button"
          onMouseEnter={dodgeNoButton}
          onPointerDown={dodgeNoButton}
          onClick={dodgeNoButton}
          style={{
            position: 'absolute',
            left: noPos.x,
            top: noPos.y,
            padding: '12px 28px',
            borderRadius: 999,
            border: '1px solid rgba(125, 41, 72, 0.16)',
            background: 'rgba(255, 255, 255, 0.94)',
            color: '#6b3b4e',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.98rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(125, 65, 85, 0.14)',
            transition: 'left 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
            zIndex: 25,
          }}
        >
          No
        </button>
      )}
    </div>
  );
}
