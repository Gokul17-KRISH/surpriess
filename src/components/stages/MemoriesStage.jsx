import React, { useRef, useState } from 'react';
import { sound } from '../../utils/sound';

const BOKEH_DOTS = [
  { top: '14%', left: '16%', size: 14, color: 'rgba(255, 200, 170, 0.45)', delay: '0s' },
  { top: '26%', right: '18%', size: 18, color: 'rgba(249, 178, 204, 0.4)', delay: '1.1s' },
  { top: '68%', left: '12%', size: 12, color: 'rgba(255, 214, 170, 0.45)', delay: '0.6s' },
  { top: '76%', right: '22%', size: 16, color: 'rgba(244, 170, 195, 0.45)', delay: '1.8s' },
  { top: '42%', left: '8%', size: 10, color: 'rgba(255, 224, 194, 0.5)', delay: '2.2s' },
  { top: '52%', right: '10%', size: 12, color: 'rgba(251, 192, 212, 0.45)', delay: '0.9s' },
];

export function MemoriesStage({ title, subtitle, memories }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [leavingDir, setLeavingDir] = useState(0); // -1 left, 1 right, 0 none
  const startPtRef = useRef(null);

  const count = memories.length || 1;

  const advanceCard = (dir) => {
    if (leavingDir !== 0) return;
    sound.swipe();
    setLeavingDir(dir);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
      setLeavingDir(0);
      setDragOffset({ x: 0, y: 0 });
    }, 260);
  };

  const handlePointerDown = (e) => {
    if (leavingDir !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    startPtRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!isDragging || !startPtRef.current) return;
    setDragOffset({
      x: e.clientX - startPtRef.current.x,
      y: (e.clientY - startPtRef.current.y) * 0.35,
    });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    startPtRef.current = null;

    if (Math.abs(dragOffset.x) > 75) {
      advanceCard(dragOffset.x > 0 ? 1 : -1);
    } else if (Math.abs(dragOffset.x) < 6 && Math.abs(dragOffset.y) < 6) {
      // Gentle tap also flips forward
      advanceCard(-1);
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  // Render up to 3 stacked cards from back to front
  const visibleLayers = Math.min(3, count);
  const stacked = [];
  for (let offset = visibleLayers - 1; offset >= 0; offset--) {
    const idx = (currentIndex + offset) % count;
    stacked.push({ item: memories[idx], offset, idx });
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 45%, #fff9fa 0%, #fdeef3 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        overflow: 'hidden',
      }}
    >
      {/* Floating bokeh accents */}
      {BOKEH_DOTS.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: b.top,
            left: b.left,
            right: b.right,
            width: b.size,
            height: b.size,
            borderRadius: '50%',
            background: b.color,
            filter: 'blur(2px)',
            animation: `bokehFloat 4.8s ease-in-out ${b.delay} infinite`,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Heading */}
      <div style={{ textAlign: 'center', marginBottom: 20, zIndex: 10 }}>
        <h2
          className="animate-fade-up"
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 600,
            fontSize: 'clamp(1.6rem, 4vw, 2.3rem)',
            letterSpacing: '0.08em',
            color: '#7d2948',
            marginBottom: 6,
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontSize: 12.5,
            color: '#a37586',
            letterSpacing: '0.06em',
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Swipeable Card Stack */}
      <div
        style={{
          position: 'relative',
          width: 'min(290px, 76vw)',
          height: 'min(365px, 95vw)',
          zIndex: 10,
        }}
      >
        {stacked.map(({ item, offset, idx }) => {
          const isTop = offset === 0;
          const baseRotate = offset === 0 ? 0 : offset === 1 ? 6 : -5;
          const baseScale = 1 - offset * 0.045;
          const baseY = offset * 8;

          let tx = 0;
          let ty = baseY;
          let rot = baseRotate;
          let opacity = 1;

          if (isTop) {
            if (leavingDir !== 0) {
              tx = leavingDir * 420;
              ty = -24;
              rot = leavingDir * 18;
              opacity = 0;
            } else {
              tx = dragOffset.x;
              ty = dragOffset.y;
              rot = dragOffset.x * 0.065;
            }
          }

          return (
            <div
              key={`${idx}-${offset}`}
              onPointerDown={isTop ? handlePointerDown : undefined}
              onPointerMove={isTop ? handlePointerMove : undefined}
              onPointerUp={isTop ? handlePointerUp : undefined}
              onPointerCancel={isTop ? handlePointerUp : undefined}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 24,
                overflow: 'hidden',
                background: '#fff',
                boxShadow: isTop
                  ? '0 20px 44px rgba(92, 45, 62, 0.22)'
                  : '0 10px 24px rgba(92, 45, 62, 0.12)',
                border: '3px solid rgba(255, 255, 255, 0.92)',
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${baseScale})`,
                opacity,
                transition:
                  isTop && isDragging
                    ? 'none'
                    : 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease',
                cursor: isTop ? (isDragging ? 'grabbing' : 'grab') : 'default',
                touchAction: 'none',
                zIndex: 10 - offset,
              }}
            >
              <img
                src={item.src}
                alt={item.caption || 'Memory'}
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 22%',
                  display: 'block',
                  pointerEvents: 'none',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Caption & card dots */}
      <div
        style={{
          marginTop: 18,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 10,
          maxWidth: 'min(360px, 88vw)',
          textAlign: 'center',
        }}
      >
        {memories[currentIndex]?.caption && (
          <span
            key={currentIndex}
            className="animate-fade-up"
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: '1.28rem',
              lineHeight: 1.3,
              color: '#7d2948',
            }}
          >
            {memories[currentIndex].caption}
          </span>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap', justifyContent: 'center' }}>
          {memories.map((_, i) => (
            <span
              key={i}
              style={{
                width: i === currentIndex ? 16 : 6,
                height: 6,
                borderRadius: 999,
                background: i === currentIndex ? '#d96b90' : 'rgba(125, 41, 72, 0.2)',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
