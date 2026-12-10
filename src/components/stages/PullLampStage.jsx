import React, { useRef, useState } from 'react';
import { sound } from '../../utils/sound';

export function PullLampStage({ prompt, onPullComplete }) {
  const [pullY, setPullY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [glowing, setGlowing] = useState(false);
  const startYRef = useRef(0);

  const maxPull = 125;
  const triggerThreshold = 68;

  const completePull = () => {
    if (glowing) return;
    sound.click();
    setGlowing(true);
    setPullY(maxPull);
    setTimeout(() => {
      onPullComplete();
    }, 520);
  };

  const handlePointerDown = (e) => {
    if (glowing) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setDragging(true);
    startYRef.current = e.clientY - pullY;
  };

  const handlePointerMove = (e) => {
    if (!dragging || glowing) return;
    const delta = Math.max(0, Math.min(maxPull, e.clientY - startYRef.current));
    setPullY(delta);
  };

  const handlePointerUp = () => {
    if (!dragging || glowing) return;
    setDragging(false);
    if (pullY >= triggerThreshold) {
      completePull();
    } else if (pullY < 8) {
      // Gentle click fallback: animate a smooth tug and open
      setPullY(85);
      setTimeout(completePull, 180);
    } else {
      setPullY(0);
    }
  };

  const beadCount = 9;
  const stringLength = 88 + pullY;
  const glowIntensity = Math.min(1, 0.2 + (pullY / maxPull) * 0.8);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: glowing
          ? '#fff6f8'
          : 'radial-gradient(circle at 50% 25%, #fff9fa 0%, #fdeef3 100%)',
        transition: 'background 0.45s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '15vh',
        overflow: 'hidden',
      }}
    >
      {/* Fullscreen warm light bloom on trigger */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(circle at 50% 22%, rgba(255, 245, 250, 0.96), rgba(253, 232, 240, 0.98))',
          opacity: glowing ? 1 : 0,
          pointerEvents: 'none',
          transition: 'opacity 0.5s ease',
          zIndex: 25,
        }}
      />

      {/* Hanging lamp + beaded pull string */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${pullY * 0.1}px)`,
          transition: dragging ? 'none' : 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
          zIndex: 10,
        }}
      >
        {/* Top wire mount */}
        <div
          style={{
            width: 3,
            height: 46,
            background: 'linear-gradient(180deg, #b86c86 0%, #9b4b68 100%)',
          }}
        />
        <div
          style={{
            width: 24,
            height: 10,
            borderRadius: '6px 6px 2px 2px',
            background: '#a65472',
          }}
        />

        {/* Cute glowing pink sphere lamp */}
        <div
          style={{
            position: 'relative',
            width: 108,
            height: 108,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 38% 32%, #fff6f9 0%, #ffd5e3 55%, #f8aec7 100%)',
            boxShadow: `0 12px 35px rgba(242, 138, 174, ${glowIntensity * 0.55}), 0 0 ${
              30 + pullY * 0.7
            }px rgba(255, 210, 228, ${glowIntensity})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -2,
          }}
        >
          {/* Kawaii face */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginTop: 4 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4a2030' }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#4a2030' }} />
          </div>
          {/* Rosy cheeks + smile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
            <div style={{ width: 10, height: 5, borderRadius: '50%', background: 'rgba(244, 114, 150, 0.45)' }} />
            <svg width="16" height="9" viewBox="0 0 16 9" fill="none">
              <path d="M2 2 Q8 9 14 2" stroke="#4a2030" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            <div style={{ width: 10, height: 5, borderRadius: '50%', background: 'rgba(244, 114, 150, 0.45)' }} />
          </div>
        </div>

        {/* Interactive beaded pull string */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'relative',
            width: 72,
            height: stringLength + 36,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: dragging ? 'grabbing' : 'grab',
            touchAction: 'none',
            transition: dragging ? 'none' : 'height 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <div
            style={{
              height: stringLength,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '2px 0',
              transition: dragging ? 'none' : 'height 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {[...Array(beadCount)].map((_, i) => (
              <span
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#c97b96',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.6)',
                }}
              />
            ))}
          </div>

          {/* Tassel / pearl pull knob */}
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #ffe9f0, #d87093)',
              border: '2px solid #fff',
              boxShadow: '0 4px 12px rgba(155, 75, 104, 0.3)',
              transform: dragging ? 'scale(1.18)' : 'scale(1)',
              transition: 'transform 0.18s ease',
            }}
          />
        </div>
      </div>

      {/* Bottom prompt */}
      <p
        style={{
          fontSize: 11,
          letterSpacing: '0.32em',
          fontWeight: 600,
          color: '#a3808c',
          textTransform: 'uppercase',
          textAlign: 'center',
          padding: '0 24px',
          opacity: glowing ? 0 : 0.85,
          transition: 'opacity 0.3s ease',
        }}
      >
        {prompt}
      </p>
    </div>
  );
}
