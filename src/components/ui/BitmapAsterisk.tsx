"use client";

import React, { useEffect, useRef } from 'react';

interface BitmapAsteriskProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function BitmapAsterisk({ size = 48, color = '255, 255, 255', className = '' }: BitmapAsteriskProps) {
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

    const grid = 15; // 15x15 matrix
    const spacing = size / grid;
    const dotRadius = 1.2; // Match background dot size
    const maxRadius = 6.5; // Length of asterisk arms

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      const time = performance.now() / 1500; // Speed of rotation
      
      const cx = grid / 2;
      const cy = grid / 2;

      for (let i = 0; i < grid; i++) {
        for (let j = 0; j < grid; j++) {
          const x = i + 0.5;
          const y = j + 0.5;
          
          const dx = x - cx;
          const dy = y - cy;
          const distFromCenter = Math.sqrt(dx * dx + dy * dy);

          let isOn = false;

          // Only evaluate within a circular boundary
          if (distFromCenter <= maxRadius) {
            // Check against 3 lines separated by 60 degrees (PI/3)
            for (let k = 0; k < 3; k++) {
              const angle = time + k * (Math.PI / 3);
              
              // Distance from point to line passing through center with given angle
              const normalX = -Math.sin(angle);
              const normalY = Math.cos(angle);
              const distToLine = Math.abs(dx * normalX + dy * normalY);

              // Thickness threshold for the line
              if (distToLine < 0.6) {
                isOn = true;
                break;
              }
            }
          }

          ctx.beginPath();
          ctx.arc(i * spacing + spacing/2, j * spacing + spacing/2, dotRadius, 0, Math.PI * 2);
          
          if (isOn) {
            ctx.fillStyle = `rgba(${color}, 1)`;
            ctx.shadowColor = `rgba(${color}, 0.8)`;
            ctx.shadowBlur = 4;
          } else {
            ctx.fillStyle = `rgba(${color}, 0.15)`;
            ctx.shadowBlur = 0;
          }
          
          ctx.fill();
        }
      }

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
  }, [size, color]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`bitmap-asterisk ${className}`}
      style={{ width: size, height: size, display: 'block' }} 
    />
  );
}
