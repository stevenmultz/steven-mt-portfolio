'use client';

import { useEffect, useRef } from 'react';

const MATRIX_CHARS = '0123456789ABCDEFmulaworks+-/*=#';

interface Stream {
  x: number;
  y: number;
  speed: number;
  length: number;
  chars: string[];
  nextTick: number;
  tickRate: number;
  alpha: number;
}

function randomChar() {
  return MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
}

export default function MatrixParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let streams: Stream[] = [];
    let rafId = 0;
    let inView = true;
    let lastTime = performance.now();

    const fontSize = 11;
    const lineHeight = 15;

    const buildStreams = () => {
      const isMobile = width < 768;
      const count = isMobile ? 20 : 40;
      const next: Stream[] = [];
      for (let i = 0; i < count; i++) {
        const len = 4 + Math.floor(Math.random() * 7);
        next.push({
          x: Math.random() * width,
          y: Math.random() * (height + 160) - 80,
          speed: 22 + Math.random() * 34,
          length: len,
          chars: Array.from({ length: len }, randomChar),
          nextTick: Math.random() * 140,
          tickRate: 75 + Math.random() * 85,
          alpha: 0.14 + Math.random() * 0.22,
        });
      }
      streams = next;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStreams();
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          lastTime = performance.now();
        }
      },
      { rootMargin: '0px' }
    );
    observer.observe(canvas);

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!inView || width === 0 || height === 0) return;

      const dtMs = Math.min(now - lastTime, 64);
      const dt = dtMs / 1000;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.font = `400 ${fontSize}px "Fragment Mono", ui-monospace, monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];
        s.y += s.speed * dt;
        s.nextTick -= dtMs;

        if (s.nextTick <= 0) {
          s.nextTick = s.tickRate;
          // Mutate 1-2 characters per tick for subtle live calculation feel
          const idx1 = Math.floor(Math.random() * s.length);
          s.chars[idx1] = randomChar();
          s.chars[s.length - 1] = randomChar();
        }

        const totalH = s.length * lineHeight;
        if (s.y - totalH > height + 20) {
          s.y = -20;
          s.x = Math.random() * width;
          s.speed = 22 + Math.random() * 34;
        }

        for (let j = 0; j < s.length; j++) {
          const cy = s.y - (s.length - 1 - j) * lineHeight;
          if (cy < -lineHeight || cy > height + lineHeight) continue;

          const isHead = j === s.length - 1;
          const fade = (j + 1) / s.length;
          const charAlpha = isHead ? s.alpha * 1.45 : s.alpha * fade * 0.85;

          ctx.fillStyle = `rgba(17, 17, 17, ${charAlpha.toFixed(3)})`;
          ctx.fillText(s.chars[j], s.x, cy);
        }
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
}
