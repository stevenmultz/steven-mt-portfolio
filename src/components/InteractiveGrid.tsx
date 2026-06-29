'use client';

import React, { useEffect, useRef } from 'react';

const InteractiveGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const gridSize = 20; // 20px grid (original size)

    canvas.width = width;
    canvas.height = height;

    const cells: { x: number; y: number; alpha: number }[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const cellX = Math.floor(mouseX / gridSize);
      const cellY = Math.floor(mouseY / gridSize);

      // Check if cell already exists
      const existingCell = cells.find(c => c.x === cellX && c.y === cellY);
      if (existingCell) {
        existingCell.alpha = 1; // Reset alpha to 1
      } else {
        cells.push({ x: cellX, y: cellY, alpha: 1 });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Draw active cells
      for (let i = cells.length - 1; i >= 0; i--) {
        const cell = cells[i];
        
        ctx.fillStyle = `rgba(255, 255, 255, ${cell.alpha * 0.15})`;
        ctx.fillRect(cell.x * gridSize, cell.y * gridSize, gridSize, gridSize);

        // Fade out delay effect
        cell.alpha -= 0.02; // Adjust fade speed

        if (cell.alpha <= 0) {
          cells.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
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
        zIndex: 9998, // Overlay everything without blocking clicks (but behind loading screen)
      }}
    />
  );
};

export default InteractiveGrid;
