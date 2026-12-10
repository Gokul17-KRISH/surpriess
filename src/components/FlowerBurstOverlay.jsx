import React, { useEffect, useRef } from 'react';

const FLOWER_PALETTES = [
  { outer: '#d94826', mid: '#ea6c3c', inner: '#f7a57e', center: '#3a1a12' }, // Burnt orange poppy
  { outer: '#c92a35', mid: '#e04f5a', inner: '#f5989f', center: '#40151b' }, // Crimson peony
  { outer: '#4f7a62', mid: '#6e9c82', inner: '#a5ccb6', center: '#264232' }, // Sage green ranunculus
  { outer: '#e2e0db', mid: '#f3f1ec', inner: '#ffffff', center: '#5a5343' }, // Ivory white
  { outer: '#4b6ec7', mid: '#6c8ee0', inner: '#aec4f5', center: '#1e2c59' }, // Cornflower blue
  { outer: '#f2a2b8', mid: '#f8c3d2', inner: '#ffe7ee', center: '#8c3b55' }, // Blush sakura
  { outer: '#e8b948', mid: '#f2d074', inner: '#fae7ac', center: '#614412' }, // Butter yellow
  { outer: '#8560b8', mid: '#a382d1', inner: '#cdb8eb', center: '#352254' }, // Lavender
  { outer: '#8fa399', mid: '#b0c2b9', inner: '#dce6e1', center: '#45544d' }, // Dusty eucalyptus
  { outer: '#d96b85', mid: '#ed8fa5', inner: '#fbc7d3', center: '#5c2130' }, // Rose pink
];

function createFlowerSprite(palette, variant) {
  const size = 180;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const layers = variant % 2 === 0
    ? [
        { count: 9, radius: 58, petalW: 36, color: palette.outer, rot: 0 },
        { count: 8, radius: 44, petalW: 30, color: palette.mid, rot: 0.3 },
        { count: 7, radius: 28, petalW: 22, color: palette.inner, rot: 0.6 },
      ]
    : [
        { count: 12, radius: 60, petalW: 28, color: palette.outer, rot: 0.1 },
        { count: 10, radius: 46, petalW: 25, color: palette.mid, rot: 0.4 },
        { count: 8, radius: 30, petalW: 20, color: palette.inner, rot: 0.7 },
      ];

  layers.forEach((layer) => {
    for (let i = 0; i < layer.count; i++) {
      const angle = layer.rot + (i / layer.count) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      const grad = ctx.createRadialGradient(0, -layer.radius * 0.4, 4, 0, -layer.radius * 0.6, layer.radius);
      grad.addColorStop(0, layer.color);
      grad.addColorStop(0.85, layer.color);
      grad.addColorStop(1, 'rgba(255,255,255,0.28)');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        -layer.petalW,
        -layer.radius * 0.4,
        -layer.petalW * 0.85,
        -layer.radius * 1.15,
        0,
        -layer.radius
      );
      ctx.bezierCurveTo(
        layer.petalW * 0.85,
        -layer.radius * 1.15,
        layer.petalW,
        -layer.radius * 0.4,
        0,
        0
      );
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(40, 15, 25, 0.22)';
      ctx.shadowBlur = 7;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
    }
  });

  // Textured center with tiny golden stamens
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fillStyle = palette.center;
  ctx.fill();

  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = 10 + (i % 2) * 3;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = i % 3 === 0 ? '#ffe699' : 'rgba(255,255,255,0.7)';
    ctx.fill();
  }
  ctx.restore();

  return canvas;
}

export function FlowerBurstOverlay({ mode = 'corner-fill', active, onCovered, onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Pre-render flower sprites
    const sprites = FLOWER_PALETTES.map((pal, idx) => createFlowerSprite(pal, idx));

    const flowers = [];
    const totalFlowers = Math.max(130, Math.min(240, Math.floor((width * height) / 4800)));

    if (mode === 'corner-fill') {
      // Spawn waves expanding from bottom-left across the entire screen
      const maxDist = Math.hypot(width, height);
      for (let i = 0; i < totalFlowers; i++) {
        const tx = Math.random() * (width + 120) - 60;
        const ty = Math.random() * (height + 120) - 60;
        const distFromCorner = Math.hypot(tx, height - ty);
        const delay = (distFromCorner / maxDist) * 1150 + Math.random() * 160;
        flowers.push({
          x: tx,
          y: ty,
          sprite: sprites[i % sprites.length],
          targetScale: 0.72 + Math.random() * 0.75,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.015,
          delay,
          fadeOutDelay: 1750 + (distFromCorner / maxDist) * 250,
        });
      }
    } else {
      // Center-ring radial explosion, then parts outward from center
      const cx = width / 2;
      const cy = height / 2;
      const maxDist = Math.hypot(cx, cy);
      for (let i = 0; i < totalFlowers; i++) {
        const angle = Math.random() * Math.PI * 2;
        const ring = Math.pow(Math.random(), 0.75) * (maxDist + 90);
        const tx = cx + Math.cos(angle) * ring;
        const ty = cy + Math.sin(angle) * ring;
        const delay = (ring / maxDist) * 850 + Math.random() * 140;
        flowers.push({
          x: tx,
          y: ty,
          angle,
          ring,
          sprite: sprites[i % sprites.length],
          targetScale: 0.72 + Math.random() * 0.75,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.015,
          delay,
          fadeOutDelay: 1480 + (1 - ring / (maxDist + 100)) * 320,
        });
      }
    }

    // Sort so inner/later flowers layer naturally
    flowers.sort((a, b) => a.delay - b.delay);

    let coveredTriggered = false;
    let startTime = null;
    let rafId = null;

    const totalDuration = mode === 'corner-fill' ? 2350 : 2250;
    const coverPoint = mode === 'corner-fill' ? 1500 : 1280;

    const render = (ts) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;

      ctx.clearRect(0, 0, width, height);

      if (!coveredTriggered && elapsed >= coverPoint) {
        coveredTriggered = true;
        onCovered?.();
      }

      for (let i = 0; i < flowers.length; i++) {
        const f = flowers[i];
        if (elapsed < f.delay) continue;

        const age = elapsed - f.delay;
        const popProgress = Math.min(1, age / 280);
        // Overshoot spring curve
        const easePop =
          popProgress < 1
            ? 1 - Math.pow(1 - popProgress, 3) * Math.cos(popProgress * Math.PI * 1.4)
            : 1;

        let alpha = 1;
        let x = f.x;
        let y = f.y;

        if (elapsed > f.fadeOutDelay) {
          const outT = Math.min(1, (elapsed - f.fadeOutDelay) / 480);
          alpha = 1 - outT;
          if (mode === 'center-ring') {
            x += Math.cos(f.angle) * outT * 140;
            y += Math.sin(f.angle) * outT * 140;
          } else {
            y += outT * 30;
          }
        }

        if (alpha <= 0.01) continue;

        const drawSize = 180 * f.targetScale * Math.max(0.05, easePop);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        ctx.rotate(f.rot + age * f.rotSpeed * 0.04);
        ctx.drawImage(f.sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }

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
  }, [active, mode, onCovered, onDone]);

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
      }}
    />
  );
}
