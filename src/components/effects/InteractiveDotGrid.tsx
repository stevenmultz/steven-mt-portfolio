"use client";

import React, { useEffect, useRef } from 'react';

export default function InteractiveDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let mouse = { x: -1000, y: -1000 };
    let targetMouse = { x: -1000, y: -1000 };

    const spacing = 16; // Distance between dots
    const baseSize = 1.2; // Radius of dots
    const hoverRadius = 120; // Distance of effect

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    };
    
    const handleMouseLeave = () => {
      targetMouse.x = -1000;
      targetMouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    const draw = () => {
      // Smooth mouse follow
      mouse.x += (targetMouse.x - mouse.x) * 0.1;
      mouse.y += (targetMouse.y - mouse.y) * 0.1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; // Dot color
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cols = Math.floor(canvas.width / spacing) + 1;
      const rows = Math.floor(canvas.height / spacing) + 1;

      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          
          let drawAsterisk = false;
          let dist = hoverRadius + 1;
          
          // Only calculate square root and check distance if mouse is relatively close
          if (mouse.x > -500 && Math.abs(mouse.x - x) < hoverRadius && Math.abs(mouse.y - y) < hoverRadius) {
            const dx = mouse.x - x;
            const dy = mouse.y - y;
            dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < hoverRadius) drawAsterisk = true;
          }

          if (drawAsterisk) {
            // Draw Asterisk
            const extraScale = 1 + (1 - dist / hoverRadius) * 0.5; // Slight scale up near center
            ctx.font = `${Math.floor(12 * extraScale)}px monospace`;
            ctx.fillText('*', x, y + 2); // +2 for slight vertical adjustment
          } else {
            // Add Circle to path
            ctx.moveTo(x + baseSize, y);
            ctx.arc(x, y, baseSize, 0, Math.PI * 2);
          }
        }
      }
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: -1, // Keep it in the background
      }}
    />
  );
}
