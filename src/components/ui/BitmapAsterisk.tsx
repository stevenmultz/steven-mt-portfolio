"use client";

import React, { useEffect, useRef } from 'react';

interface BitmapAsteriskProps {
  size?: number;
  color?: string;
  className?: string;
  gridSize?: number;
  dotScale?: number;
  armLength?: number;
  armThickness?: number;
  enableGradient?: boolean;
}

export default function BitmapAsterisk({ size = 48, color = '255, 255, 255', className = '', gridSize = 15, dotScale, armLength = 0.433, armThickness = 0.04, enableGradient = false }: BitmapAsteriskProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // To handle high-DPI screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let animationFrameId: number;

    const grid = gridSize;
    const spacing = size / grid;
    
    // Preserve old behavior if dotScale isn't provided (for Logo component)
    // When size=18 and grid=15, old spacing is 1.2, old dotRadius was 1.2.
    // So old ratio was 1.0. For larger sizes, we want dots to scale proportionally.
    const actualDotScale = dotScale || (size <= 24 ? 1.0 : 0.35);
    const dotRadius = spacing * actualDotScale;
    const maxRadius = grid * armLength; // Scales proportional to grid size

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      const time = performance.now() / 1500; // Speed of rotation
      
      const cx = grid / 2;
      const cy = grid / 2;

      const onDots: {x: number, y: number}[] = [];
      const offDots: {x: number, y: number}[] = [];

      // OPTIMIZATION: Pre-calculate the 3 line angles and normals outside the 62,500-iteration loop
      const normals = [];
      for (let k = 0; k < 3; k++) {
        const angle = time + k * (Math.PI / 3);
        normals.push({
          x: -Math.sin(angle),
          y: Math.cos(angle)
        });
      }

      const maxRadiusSq = maxRadius * maxRadius;
      const armThick = grid * armThickness;

      for (let i = 0; i < grid; i++) {
        for (let j = 0; j < grid; j++) {
          const x = i + 0.5;
          const y = j + 0.5;
          
          const dx = x - cx;
          const dy = y - cy;
          
          // OPTIMIZATION: Use squared distance to avoid Math.sqrt() 62,500 times per frame
          const distSq = dx * dx + dy * dy;

          let isOn = false;

          // Only evaluate within a circular boundary
          if (distSq <= maxRadiusSq) {
            // Check against the 3 pre-calculated lines
            for (let k = 0; k < 3; k++) {
              const normal = normals[k];
              const distToLine = Math.abs(dx * normal.x + dy * normal.y);

              if (distToLine < armThick) {
                isOn = true;
                break;
              }
            }
          }

          const drawX = i * spacing + spacing / 2;
          const drawY = j * spacing + spacing / 2;

          if (isOn) {
            onDots.push({ x: drawX, y: drawY });
          } else {
            offDots.push({ x: drawX, y: drawY });
          }
        }
      }

      // Batch draw OFF dots
      ctx.fillStyle = `rgba(${color}, 0.15)`;
      ctx.shadowBlur = 0;
      ctx.beginPath();
      for (let i = 0; i < offDots.length; i++) {
        const dot = offDots[i];
        ctx.moveTo(dot.x + dotRadius, dot.y);
        ctx.arc(dot.x, dot.y, dotRadius, 0, Math.PI * 2);
      }
      ctx.fill();

      // Batch draw ON dots
      if (enableGradient) {
        const radGrad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
        radGrad.addColorStop(0, `rgba(${color}, 1)`);
        radGrad.addColorStop(0.5, `rgba(${color}, 0.5)`);
        radGrad.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = radGrad;
      } else {
        ctx.fillStyle = `rgba(${color}, 1)`;
      }
      ctx.shadowColor = `rgba(${color}, 0.8)`;
      ctx.shadowBlur = enableGradient ? 0 : 4; // Remove heavy shadow if gradient is used to preserve smoothness
      ctx.beginPath();
      for (let i = 0; i < onDots.length; i++) {
        const dot = onDots[i];
        ctx.moveTo(dot.x + dotRadius, dot.y);
        ctx.arc(dot.x, dot.y, dotRadius, 0, Math.PI * 2);
      }
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!animationFrameId) draw();
        } else {
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = 0;
          }
        }
      },
      { threshold: 0 }
    );

    observer.observe(canvas);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [size, color, gridSize, dotScale, armLength, armThickness, enableGradient]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`bitmap-asterisk ${className}`}
      style={{ width: size, height: size, display: 'block' }} 
    />
  );
}

