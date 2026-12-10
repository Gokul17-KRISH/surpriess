import React, { useEffect, useRef } from 'react';

export function FireBurstOverlay({ active, onCovered, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const cellSize = 18;
    const cols = Math.ceil(width / cellSize);
    const rows = Math.ceil(height / cellSize);
    const cx = width / 2;
    const cy = height / 2;
    const maxDist = Math.hypot(cx, cy);

    let start = null;
    let covered = false;
    let rafId = null;

    const totalDuration = 1450;
    const coverTime = 720;

    const render = (ts) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      ctx.clearRect(0, 0, width, height);

      if (!covered && elapsed >= coverTime) {
        covered = true;
        onCovered?.();
      }

      // Expansion then warm fade out
      const expandT = Math.min(1, elapsed / coverTime);
      const fadeOutT = elapsed > coverTime ? Math.min(1, (elapsed - coverTime) / (totalDuration - coverTime)) : 0;

      const waveRadius = expandT * (maxDist * 1.25);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = c * cellSize + cellSize / 2;
          const py = r * cellSize + cellSize / 2;
          const dist = Math.hypot(px - cx, py - cy);

          // Organic flickering noise
          const jitter = Math.sin(c * 1.7 + elapsed * 0.018) * 28 + Math.cos(r * 2.1 - elapsed * 0.015) * 28;
          const effectiveDist = dist + jitter;

          if (effectiveDist > waveRadius) continue;

          const edgeDist = waveRadius - effectiveDist;
          let color;
          let alpha = 1 - fadeOutT;

          if (elapsed > coverTime) {
            // Warm glowing ember dissolve
            const innerWave = fadeOutT * maxDist * 1.2;
            if (dist < innerWave) {
              alpha = Math.max(0, 1 - (innerWave - dist) / 140) * 0.7;
            }
          }

          if (edgeDist < 42) {
            color = '#7c2d12';
          } else if (edgeDist < 95) {
            color = '#ea580c';
          } else if (edgeDist < 170) {
            color = '#fb923c';
          } else if (edgeDist < 260) {
            color = '#fed7aa';
          } else {
            color = '#fff7ed';
          }

          if (alpha <= 0.02) continue;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillRect(c * cellSize, r * cellSize, cellSize + 1, cellSize + 1);
        }
      }
      ctx.globalAlpha = 1;

      if (elapsed < totalDuration) {
        rafId = requestAnimationFrame(render);
      } else {
        onDone?.();
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, onCovered, onDone]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 80,
        filter: 'blur(3px)',
      }}
    />
  );
}
