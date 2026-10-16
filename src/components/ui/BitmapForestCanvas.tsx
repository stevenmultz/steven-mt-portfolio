'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

const BAYER_8X8 = [
  [ 0, 32,  8, 40,  2, 34, 10, 42],
  [48, 16, 56, 24, 50, 18, 58, 26],
  [12, 44,  4, 36, 14, 46,  6, 38],
  [60, 28, 52, 20, 62, 30, 54, 22],
  [ 3, 35, 11, 43,  1, 33,  9, 41],
  [51, 19, 59, 27, 49, 17, 57, 25],
  [15, 47,  7, 39, 13, 45,  5, 37],
  [63, 31, 55, 23, 61, 29, 53, 21],
];

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
  phase: number;
}

export default function BitmapForestCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Offscreen precomputed buffers
  const printCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bitmapCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);

  // Mouse, Fluid & Liquid State
  const mouseState = useRef({
    currentX: -1000,
    currentY: -1000,
    targetX: -1000,
    targetY: -1000,
    prevX: -1000,
    prevY: -1000,
    vx: 0,
    vy: 0,
    dropX: -1000,
    dropY: -1000,
    currentRadius: 0,
    targetRadius: 0,
    isHovered: false,
    lastRippleTime: 0,
  });

  const ripplesRef = useRef<Ripple[]>([]);

  // Precompute 1-bit print and 1-bit virtual bitmap once image is loaded
  useEffect(() => {
    let isCancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/forest.jpg';

    img.onload = () => {
      if (isCancelled) return;

      const bufferW = 960;
      const bufferH = 588; // 960 * (2808 / 4584)

      // Raw source buffer
      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = bufferW;
      srcCanvas.height = bufferH;
      const srcCtx = srcCanvas.getContext('2d');
      if (!srcCtx) return;

      srcCtx.drawImage(img, 0, 0, bufferW, bufferH);
      const srcImgData = srcCtx.getImageData(0, 0, bufferW, bufferH);
      const { data } = srcImgData;

      // 1. Pure 1-bit B&W Print (Threshold: strictly pure black and pure white, zero gray)
      const pCanvas = document.createElement('canvas');
      pCanvas.width = bufferW;
      pCanvas.height = bufferH;
      const pCtx = pCanvas.getContext('2d');
      if (!pCtx) return;

      const pImgData = pCtx.createImageData(bufferW, bufferH);
      const pData = pImgData.data;

      // 2. Virtual Bitmap (Bayer 8x8 pattern dither + scanline raster)
      const bCanvas = document.createElement('canvas');
      bCanvas.width = bufferW;
      bCanvas.height = bufferH;
      const bCtx = bCanvas.getContext('2d');
      if (!bCtx) return;

      const bImgData = bCtx.createImageData(bufferW, bufferH);
      const bData = bImgData.data;

      for (let y = 0; y < bufferH; y++) {
        const scanline = y % 2 === 0 ? 1.0 : 0.88;
        for (let x = 0; x < bufferW; x++) {
          const idx = (y * bufferW + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Pure B&W Print (1-bit Threshold without gray, 10 matches dark bg)
          const isPrintWhite = lum > 88;
          const printVal = isPrintWhite ? 255 : 10;
          pData[idx] = printVal;
          pData[idx + 1] = printVal;
          pData[idx + 2] = printVal;
          pData[idx + 3] = 255;

          // Virtual Bitmap (Bayer 8x8 Dither matrix + cyber phosphor)
          const bayerThresh = ((BAYER_8X8[y % 8][x % 8] + 0.5) / 64) * 255;
          const isBitmapDot = lum > bayerThresh;

          if (isBitmapDot) {
            const v = Math.round(250 * scanline);
            bData[idx] = v;
            bData[idx + 1] = v;
            bData[idx + 2] = v; // Pure monochrome white
          } else {
            bData[idx] = 10;
            bData[idx + 1] = 10;
            bData[idx + 2] = 10;
          }
          bData[idx + 3] = 255;
        }
      }

      pCtx.putImageData(pImgData, 0, 0);
      bCtx.putImageData(bImgData, 0, 0);

      printCanvasRef.current = pCanvas;
      bitmapCanvasRef.current = bCanvas;
      setIsLoaded(true);
    };

    return () => {
      isCancelled = true;
    };
  }, []);

  // Helper: Build a smooth organic liquid polygon path using quadratic curves
  const buildLiquidPath = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    baseRadius: number,
    time: number,
    vx: number,
    vy: number,
    scaleMult = 1.0
  ) => {
    const N = 48; // Smooth number of points around perimeter
    const points: { x: number; y: number }[] = [];

    const speed = Math.hypot(vx, vy);
    const velAngle = Math.atan2(vy, vx);
    const stretchMag = Math.min(speed * 0.035, 0.42);

    for (let i = 0; i < N; i++) {
      const angle = (i / N) * Math.PI * 2;

      // Multi-harmonic fluid waves (organic surface tension wobble)
      const w1 = Math.sin(angle * 3 + time * 2.4) * 0.16;
      const w2 = Math.cos(angle * 5 - time * 1.8) * 0.09;
      const w3 = Math.sin(angle * 2 + time * 3.1) * 0.06;
      const w4 = Math.cos(angle * 7 + time * 2.2) * 0.04;

      // Velocity stretching: fluid elongates along direction of motion
      const stretch = Math.cos(angle - velAngle) * stretchMag;
      // Perpendicular compression (volume preservation)
      const compression = -Math.pow(Math.sin(angle - velAngle), 2) * (stretchMag * 0.5);

      const r = baseRadius * scaleMult * (1 + w1 + w2 + w3 + w4 + stretch + compression);
      points.push({
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
      });
    }

    // Connect points using quadratic curves through midpoints for pure liquid smoothness
    const firstMidX = (points[N - 1].x + points[0].x) / 2;
    const firstMidY = (points[N - 1].y + points[0].y) / 2;
    ctx.moveTo(firstMidX, firstMidY);

    for (let i = 0; i < N; i++) {
      const nextIdx = (i + 1) % N;
      const midX = (points[i].x + points[nextIdx].x) / 2;
      const midY = (points[i].y + points[nextIdx].y) / 2;
      ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
    }
  };

  // Helper: Build a water ripple wave ring
  const buildRipplePath = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    phase: number
  ) => {
    const N = 36;
    const points: { x: number; y: number }[] = [];

    for (let i = 0; i < N; i++) {
      const angle = (i / N) * Math.PI * 2;
      const wave = Math.sin(angle * 4 + phase) * 0.08;
      const r = radius * (1 + wave);
      points.push({
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
      });
    }

    const firstMidX = (points[N - 1].x + points[0].x) / 2;
    const firstMidY = (points[N - 1].y + points[0].y) / 2;
    ctx.moveTo(firstMidX, firstMidY);

    for (let i = 0; i < N; i++) {
      const nextIdx = (i + 1) % N;
      const midX = (points[i].x + points[nextIdx].x) / 2;
      const midY = (points[i].y + points[nextIdx].y) / 2;
      ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
    }
  };

  // Main Canvas Render Loop
  useEffect(() => {
    if (!isLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      const pCanvas = printCanvasRef.current;
      const bCanvas = bitmapCanvasRef.current;

      if (!pCanvas || !bCanvas) {
        animId = requestAnimationFrame(render);
        return;
      }

      const m = mouseState.current;
      const now = performance.now();
      const time = now * 0.0015;

      // Update velocities and fluid positions
      const vx = m.targetX - m.currentX;
      const vy = m.targetY - m.currentY;
      m.vx += (vx - m.vx) * 0.2;
      m.vy += (vy - m.vy) * 0.2;

      m.currentX += vx * 0.14;
      m.currentY += vy * 0.14;
      m.currentRadius += (m.targetRadius - m.currentRadius) * 0.12;

      // Secondary water droplet lagging behind cursor
      m.dropX += (m.currentX - m.dropX) * 0.1;
      m.dropY += (m.currentY - m.dropY) * 0.1;

      // Spawn periodic ripples while moving through water
      const speed = Math.hypot(m.vx, m.vy);
      if (m.isHovered && speed > 6 && now - m.lastRippleTime > 110) {
        m.lastRippleTime = now;
        ripplesRef.current.push({
          x: m.currentX,
          y: m.currentY,
          radius: m.currentRadius * 0.35,
          maxRadius: m.currentRadius * 1.6,
          alpha: 0.75,
          speed: 3.2,
          phase: time * 4,
        });
      }

      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = false;

      // 1. Draw Base: Pure 1-bit B&W Print
      ctx.drawImage(pCanvas, 0, 0, w, h);

      // 2. Draw Liquid Mask & Virtual Bitmap Reveal
      if (m.currentRadius > 0.5) {
        ctx.save();
        ctx.beginPath();

        // Main organic liquid droplet body
        buildLiquidPath(ctx, m.currentX, m.currentY, m.currentRadius, time, m.vx, m.vy, 1.0);

        // Trailing secondary droplet (metaball liquid trail)
        const distToDrop = Math.hypot(m.currentX - m.dropX, m.currentY - m.dropY);
        if (distToDrop > 18) {
          const dropRadius = m.currentRadius * 0.42;
          buildLiquidPath(ctx, m.dropX, m.dropY, dropRadius, time + 2, m.vx * 0.5, m.vy * 0.5, 1.0);
        }

        ctx.clip();

        // Draw the virtual bitmap layer inside the liquid mask
        ctx.drawImage(bCanvas, 0, 0, w, h);

        ctx.restore();

        // 3. Draw Water Surface Tension Highlights & Meniscus (Outer Glistening Chrome/White Edge)
        ctx.save();

        // Outer glistening white liquid edge
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        buildLiquidPath(ctx, m.currentX, m.currentY, m.currentRadius, time, m.vx, m.vy, 1.0);
        ctx.stroke();

        // Inner liquid silver sheen / specular edge
        ctx.strokeStyle = 'rgba(180, 184, 197, 0.45)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        buildLiquidPath(ctx, m.currentX, m.currentY, m.currentRadius, time, m.vx, m.vy, 0.96);
        ctx.stroke();

        ctx.restore();
      }

      // 4. Draw Concentric Water Ripples (Monochrome liquid silver/white)
      if (ripplesRef.current.length > 0) {
        ctx.save();
        for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
          const r = ripplesRef.current[i];
          r.radius += r.speed;
          r.alpha *= 0.94;

          if (r.alpha < 0.015 || r.radius > r.maxRadius) {
            ripplesRef.current.splice(i, 1);
            continue;
          }

          // Liquid silver/white water wave ring
          ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha * 0.7})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          buildRipplePath(ctx, r.x, r.y, r.radius, r.phase);
          ctx.stroke();

          // Subtle silver crest highlight
          ctx.strokeStyle = `rgba(180, 184, 197, ${r.alpha * 0.35})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          buildRipplePath(ctx, r.x, r.y, r.radius * 0.98, r.phase + 1);
          ctx.stroke();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isLoaded]);

  // Handle Canvas Resize
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round((rect.width * (2808 / 4584)) * dpr);
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Mouse & Touch Interaction Handlers
  const getCoordinates = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }, []);

  const spawnTouchRipples = (x: number, y: number, baseRadius: number) => {
    // Spawn 2 initial concentric water ripples on impact (like dipping into water)
    ripplesRef.current.push(
      {
        x,
        y,
        radius: 12,
        maxRadius: baseRadius * 1.5,
        alpha: 0.85,
        speed: 3.8,
        phase: Math.random() * 10,
      },
      {
        x,
        y,
        radius: 28,
        maxRadius: baseRadius * 1.9,
        alpha: 0.55,
        speed: 4.6,
        phase: Math.random() * 10,
      }
    );
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = getCoordinates(e.clientX, e.clientY);
    const m = mouseState.current;
    m.currentX = coords.x;
    m.currentY = coords.y;
    m.targetX = coords.x;
    m.targetY = coords.y;
    m.dropX = coords.x;
    m.dropY = coords.y;
    m.isHovered = true;

    const canvas = canvasRef.current;
    const baseRadius = canvas ? Math.min(210, canvas.width * 0.18) : 180;
    m.targetRadius = baseRadius;

    spawnTouchRipples(coords.x, coords.y, baseRadius);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = getCoordinates(e.clientX, e.clientY);
    const m = mouseState.current;
    m.targetX = coords.x;
    m.targetY = coords.y;
  };

  const handleMouseLeave = () => {
    const m = mouseState.current;
    m.isHovered = false;
    m.targetRadius = 0;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const coords = getCoordinates(touch.clientX, touch.clientY);
    const m = mouseState.current;
    m.currentX = coords.x;
    m.currentY = coords.y;
    m.targetX = coords.x;
    m.targetY = coords.y;
    m.dropX = coords.x;
    m.dropY = coords.y;
    m.isHovered = true;

    const canvas = canvasRef.current;
    const baseRadius = canvas ? Math.min(160, canvas.width * 0.22) : 140;
    m.targetRadius = baseRadius;

    spawnTouchRipples(coords.x, coords.y, baseRadius);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const coords = getCoordinates(touch.clientX, touch.clientY);
    const m = mouseState.current;
    m.targetX = coords.x;
    m.targetY = coords.y;
  };

  const handleTouchEnd = () => {
    const m = mouseState.current;
    m.isHovered = false;
    m.targetRadius = 0;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none bg-[var(--color-bg)] cursor-crosshair"
      style={{ aspectRatio: '4584 / 2808' }}
    >
      <canvas
        ref={canvasRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="block w-full h-full object-cover"
        style={{ touchAction: 'none' }}
      />
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-bg)] text-[var(--color-text-light)] font-mono text-label">
          LOADING BITMAP MATRIX...
        </div>
      )}
    </div>
  );
}
