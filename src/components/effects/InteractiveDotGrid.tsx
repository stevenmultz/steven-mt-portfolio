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
    const baseSize = 1.2; // Normal dot radius
    const hoverRadius = 120; // Mouse interaction distance

    // Procedural Dragon Variables
    let time = 0;
    let dragonX = -200;
    const dragonSpeed = 3;
    const segmentsCount = 25; // Length of the dragon
    const segmentDist = 12; // Distance between segments
    const amplitude = 60; // How high/low it waves
    const frequency = 0.15; // How tight the waves are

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

      // Update dragon time and position
      time += 0.05;
      dragonX += dragonSpeed;
      if (dragonX > window.innerWidth + segmentsCount * segmentDist + 200) {
        dragonX = -200; // Reset position
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.floor(canvas.width / spacing) + 1;
      const rows = Math.floor(canvas.height / spacing) + 1;

      // ==========================================
      // 1. Draw Normal Grid & Mouse Hover
      // ==========================================
      ctx.beginPath();
      const hoverAsterisks: {x: number, y: number, scale: number}[] = [];

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          
          let isHover = false;
          let dist = hoverRadius + 1;
          
          if (mouse.x > -500 && Math.abs(mouse.x - x) < hoverRadius && Math.abs(mouse.y - y) < hoverRadius) {
            const dx = mouse.x - x;
            const dy = mouse.y - y;
            dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < hoverRadius) isHover = true;
          }

          if (isHover) {
            hoverAsterisks.push({ x, y, scale: 1 + (1 - dist / hoverRadius) * 0.5 });
          } else {
            // Normal faint dot
            ctx.moveTo(x + baseSize, y);
            ctx.arc(x, y, baseSize, 0, Math.PI * 2);
          }
        }
      }
      
      // Render Normal Dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fill();

      // Render Hover Asterisks
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const ast of hoverAsterisks) {
        ctx.font = `${Math.floor(12 * ast.scale)}px monospace`;
        ctx.fillText('*', ast.x, ast.y + 2);
      }

      // ==========================================
      // 2. Draw Procedural Dragon (Grid Snapped)
      // ==========================================
      const centerY = canvas.height * 0.3; // Fly across upper third of screen
      const dragonGridPoints = new Map<string, {x: number, y: number, brightness: number}>();

      for (let i = 0; i < segmentsCount; i++) {
        // Calculate raw position
        const rawX = dragonX - i * segmentDist;
        const rawY = centerY + Math.sin(time - i * frequency) * amplitude;
        
        // Snap to grid
        const gridX = Math.round(rawX / spacing) * spacing;
        const gridY = Math.round(rawY / spacing) * spacing;
        
        // Fade out tail (0 is head, segmentsCount is tail)
        const brightness = 1 - (i / segmentsCount); 
        
        // Main body segment
        const keyMain = `${gridX},${gridY}`;
        if (!dragonGridPoints.has(keyMain) || dragonGridPoints.get(keyMain)!.brightness < brightness) {
          dragonGridPoints.set(keyMain, { x: gridX, y: gridY, brightness });
        }

        // Add thickness (scales down towards tail)
        if (i < segmentsCount * 0.7) {
          const keyTop = `${gridX},${gridY - spacing}`;
          if (!dragonGridPoints.has(keyTop)) {
            dragonGridPoints.set(keyTop, { x: gridX, y: gridY - spacing, brightness: brightness * 0.6 });
          }
          const keyBot = `${gridX},${gridY + spacing}`;
          if (!dragonGridPoints.has(keyBot)) {
            dragonGridPoints.set(keyBot, { x: gridX, y: gridY + spacing, brightness: brightness * 0.6 });
          }
        }

        // Add "spikes" or "claws" occasionally (only front half)
        if (i % 4 === 0 && i < segmentsCount * 0.5) {
          const keySpike = `${gridX},${gridY - spacing * 2}`;
          if (!dragonGridPoints.has(keySpike)) {
            dragonGridPoints.set(keySpike, { x: gridX, y: gridY - spacing * 2, brightness: brightness * 0.4 });
          }
        }
      }

      // Render Dragon
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '14px monospace';
      
      dragonGridPoints.forEach((point) => {
        // Only draw if within screen bounds to save performance
        if (point.x >= -spacing && point.x <= canvas.width + spacing) {
          // Glow effect for head
          if (point.brightness > 0.8) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(255, 69, 0, 0.8)';
          } else {
            ctx.shadowBlur = 0;
          }
          
          // Color based on brightness
          ctx.fillStyle = `rgba(255, 69, 0, ${point.brightness})`; // Orange accent
          ctx.fillText('*', point.x, point.y + 2);
        }
      });
      
      // Reset shadow
      ctx.shadowBlur = 0;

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
        zIndex: -1, 
      }}
    />
  );
}
