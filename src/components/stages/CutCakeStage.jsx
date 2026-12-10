import React, { useEffect, useRef, useState } from 'react';
import { sound } from '../../utils/sound';

function PixelBirthdayCake({ sliced }) {
  return (
    <svg
      width="240"
      height="220"
      viewBox="0 0 240 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: 'drop-shadow(0 12px 24px rgba(125, 41, 72, 0.14))',
        userSelect: 'none',
        pointerEvents: 'none',
      }}
    >
      {/* Scalloped lace doily underneath */}
      <g opacity="0.95">
        <ellipse cx="120" cy="186" rx="92" ry="20" fill="#fce4ec" stroke="#b56576" strokeWidth="2" />
        {[...Array(16)].map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const x = 120 + Math.cos(a) * 88;
          const y = 186 + Math.sin(a) * 18;
          return <circle key={i} cx={x} cy={y} r="7" fill="#fff5f7" stroke="#c98899" strokeWidth="1.5" />;
        })}
        <ellipse cx="120" cy="184" rx="82" ry="15" fill="#fff9fb" />
      </g>

      {/* Cake base (pixelated block aesthetic) */}
      <g transform={sliced ? 'translate(0, 1)' : ''}>
        {/* Bottom tier sponge & pink frosting */}
        <rect x="44" y="128" width="152" height="54" rx="10" fill="#f9a8c4" stroke="#6b2d46" strokeWidth="3.5" />
        {/* Lower sponge band */}
        <rect x="46" y="152" width="148" height="24" rx="4" fill="#ffc4d6" />
        {/* Cream drip band */}
        <path
          d="M46 130 H194 V142 C186 149, 178 149, 172 141 C166 148, 156 148, 150 140 C142 150, 132 150, 124 140 C116 149, 106 149, 98 140 C90 149, 80 149, 72 141 C64 149, 54 149, 46 142 Z"
          fill="#fff1f5"
          stroke="#6b2d46"
          strokeWidth="2.5"
        />

        {/* Top tier */}
        <rect x="64" y="84" width="112" height="46" rx="8" fill="#ffb3c9" stroke="#6b2d46" strokeWidth="3.5" />
        {/* Top frosting */}
        <path
          d="M66 86 H174 V102 C168 109, 158 109, 152 101 C146 110, 134 110, 126 101 C118 110, 108 110, 100 101 C92 109, 82 109, 76 101 C72 106, 68 106, 66 102 Z"
          fill="#fff4f7"
          stroke="#6b2d46"
          strokeWidth="2.5"
        />

        {/* Strawberries on top & middle */}
        {[82, 120, 158].map((sx, idx) => (
          <g key={idx}>
            <circle cx={sx} cy="126" r="8" fill="#ff4d6d" stroke="#6b2d46" strokeWidth="2.2" />
            <circle cx={sx - 2} cy="124" r="1.6" fill="#fff0f3" />
            <path d={`M${sx - 5} 119 L${sx} 115 L${sx + 5} 119 Z`} fill="#52b788" stroke="#6b2d46" strokeWidth="1.5" />
          </g>
        ))}

        {/* Cute sprinkles */}
        <rect x="76" y="160" width="6" height="4" rx="1" fill="#ff4d6d" />
        <rect x="102" y="164" width="6" height="4" rx="1" fill="#ffd166" />
        <rect x="134" y="159" width="6" height="4" rx="1" fill="#72efdd" />
        <rect x="160" y="165" width="6" height="4" rx="1" fill="#ff4d6d" />

        {/* 3 Candles */}
        {[86, 120, 154].map((cx, i) => (
          <g key={i}>
            <rect
              x={cx - 5}
              y={46 - (i === 1 ? 6 : 0)}
              width="10"
              height={38 + (i === 1 ? 6 : 0)}
              rx="3"
              fill={i === 1 ? '#ffd6e0' : '#fff3b0'}
              stroke="#6b2d46"
              strokeWidth="2.5"
            />
            {/* Candle stripe */}
            <line
              x1={cx - 3}
              y1={56 - (i === 1 ? 6 : 0)}
              x2={cx + 3}
              y2={62 - (i === 1 ? 6 : 0)}
              stroke="#ff758f"
              strokeWidth="2.5"
            />
            <line
              x1={cx - 3}
              y1={68 - (i === 1 ? 6 : 0)}
              x2={cx + 3}
              y2={74 - (i === 1 ? 6 : 0)}
              stroke="#ff758f"
              strokeWidth="2.5"
            />
            {/* Wick */}
            <line
              x1={cx}
              y1={46 - (i === 1 ? 6 : 0)}
              x2={cx}
              y2={40 - (i === 1 ? 6 : 0)}
              stroke="#6b2d46"
              strokeWidth="2"
            />
            {/* Flickering flame */}
            <g className="animate-flicker" style={{ animationDelay: `${i * 0.2}s` }}>
              <path
                d={`M${cx} ${22 - (i === 1 ? 6 : 0)} C${cx + 7} ${30 - (i === 1 ? 6 : 0)}, ${cx + 6} ${40 - (i === 1 ? 6 : 0)}, ${cx} ${40 - (i === 1 ? 6 : 0)} C${cx - 6} ${40 - (i === 1 ? 6 : 0)}, ${cx - 7} ${30 - (i === 1 ? 6 : 0)}, ${cx} ${22 - (i === 1 ? 6 : 0)} Z`}
                fill="#ff9f1c"
              />
              <path
                d={`M${cx} ${28 - (i === 1 ? 6 : 0)} C${cx + 3.5} ${33 - (i === 1 ? 6 : 0)}, ${cx + 3} ${39 - (i === 1 ? 6 : 0)}, ${cx} ${39 - (i === 1 ? 6 : 0)} C${cx - 3} ${39 - (i === 1 ? 6 : 0)}, ${cx - 3.5} ${33 - (i === 1 ? 6 : 0)}, ${cx} ${28 - (i === 1 ? 6 : 0)} Z`}
                fill="#fef08a"
              />
            </g>
          </g>
        ))}

        {/* Slice glow line after cut */}
        {sliced && (
          <line
            x1="56"
            y1="112"
            x2="188"
            y2="132"
            stroke="#fff0f5"
            strokeWidth="3"
            strokeDasharray="6 4"
            opacity="0.85"
          />
        )}
      </g>
    </svg>
  );
}

export function CutCakeStage({ beforeTitle, beforeSubtitle, afterTitle, sliced, onSliced }) {
  const confettiCanvasRef = useRef(null);
  const cakeZoneRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [trail, setTrail] = useState([]);
  const [slashLine, setSlashLine] = useState(null);
  const dragDistRef = useRef(0);
  const lastPointRef = useRef(null);

  // Confetti burst when sliced becomes true
  useEffect(() => {
    if (!sliced) return;

    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#ff4d6d', '#ffb703', '#8ecae6', '#a78bfa', '#f472b6', '#34d399', '#fb7185'];
    const pieces = Array.from({ length: 130 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 10;
      return {
        x: width / 2 + (Math.random() - 0.5) * 40,
        y: height * 0.45 + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
      };
    });

    let rafId = null;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rot += p.vRot;
        if (p.y > height * 0.8) p.alpha -= 0.025;
        if (p.alpha > 0.02 && p.y < height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      });
      if (alive) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [sliced]);

  const handlePointerDown = (e) => {
    if (sliced) return;
    setDragging(true);
    dragDistRef.current = 0;
    const pt = { x: e.clientX, y: e.clientY };
    lastPointRef.current = pt;
    setTrail([pt]);
  };

  const handlePointerMove = (e) => {
    if (!dragging || sliced) return;
    const pt = { x: e.clientX, y: e.clientY };
    const prev = lastPointRef.current;
    if (prev) {
      const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
      dragDistRef.current += dist;
    }
    lastPointRef.current = pt;
    setTrail((t) => [...t.slice(-16), pt]);

    if (dragDistRef.current > 68 && cakeZoneRef.current) {
      const rect = cakeZoneRef.current.getBoundingClientRect();
      // Verify the drag happened around the cake region
      if (
        pt.x >= rect.left - 70 &&
        pt.x <= rect.right + 70 &&
        pt.y >= rect.top - 70 &&
        pt.y <= rect.bottom + 70
      ) {
        setDragging(false);
        setSlashLine(trail.length >= 2 ? [trail[0], pt] : null);
        setTrail([]);
        sound.celebrate();
        onSliced();
      }
    }
  };

  const handlePointerUp = () => {
    setDragging(false);
    setTrail([]);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 45%, #fff9fb 0%, #fdeef3 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        touchAction: 'none',
        cursor: sliced ? 'default' : 'crosshair',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={confettiCanvasRef}
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 30,
        }}
      />

      {/* Glowing slice trail */}
      {(trail.length > 1 || slashLine) && (
        <svg
          style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: 35,
          }}
        >
          {trail.length > 1 && (
            <polyline
              points={trail.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#fb7185"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(244, 63, 94, 0.7))' }}
            />
          )}
          {slashLine && (
            <line
              x1={slashLine[0].x}
              y1={slashLine[0].y}
              x2={slashLine[1].x}
              y2={slashLine[1].y}
              stroke="#fb7185"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.45"
            />
          )}
        </svg>
      )}

      {/* Title & Subtitle */}
      <div style={{ textAlign: 'center', marginBottom: 24, zIndex: 10 }}>
        <h2
          key={sliced ? 'after' : 'before'}
          className="animate-pop-in"
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 700,
            fontSize: 'clamp(1.8rem, 4.5vw, 2.85rem)',
            color: '#7d2948',
            marginBottom: 8,
            lineHeight: 1.15,
          }}
        >
          {sliced ? afterTitle : beforeTitle}
        </h2>
        {!sliced && (
          <p
            style={{
              fontSize: 13,
              color: '#9c6c7d',
              fontWeight: 500,
            }}
          >
            {beforeSubtitle}
          </p>
        )}
      </div>

      {/* Cake target zone */}
      <div
        ref={cakeZoneRef}
        className="animate-fade-up"
        style={{
          position: 'relative',
          padding: 12,
          zIndex: 10,
          transform: sliced ? 'scale(1.03)' : 'scale(1)',
          transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <PixelBirthdayCake sliced={sliced} />
      </div>

      {/* Subtle tap fallback button just in case */}
      {!sliced && (
        <button
          type="button"
          onClick={() => {
            sound.celebrate();
            onSliced();
          }}
          style={{
            marginTop: 18,
            background: 'none',
            border: 'none',
            fontSize: 11,
            color: '#b58b99',
            cursor: 'pointer',
            textDecoration: 'underline',
            opacity: 0.65,
            zIndex: 10,
          }}
        >
          or tap here to cut
        </button>
      )}
    </div>
  );
}
