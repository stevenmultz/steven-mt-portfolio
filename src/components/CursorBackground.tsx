"use client";

import React, { useEffect, useRef } from 'react';

export default function CursorBackground() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (wrapperRef.current) {
        wrapperRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        wrapperRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes topo-scroll {
          0% { background-position: 0px 0px; }
          100% { background-position: 600px 600px; }
        }
        .topo-bg {
          animation: topo-scroll 45s linear infinite;
        }
        .simple-cursor {
          position: absolute;
          top: 0;
          left: 0;
          width: 20px;
          height: 20px;
          background-color: white;
          border-radius: 50%;
          pointer-events: none;
          mix-blend-mode: difference;
          z-index: 9999;
          transform: translate(calc(var(--mouse-x) - 10px), calc(var(--mouse-y) - 10px));
          transition: transform 0.1s ease-out, width 0.2s ease, height 0.2s ease;
        }
        /* Optional: hide default cursor if you want a true custom cursor feel */
        /* body { cursor: none; } */
      `}</style>
      
      {/* Base subtle scrolling texture */}
      <div 
        className="topo-bg"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          pointerEvents: 'none',
          backgroundImage: `url('/topography.svg')`,
          opacity: 0.15,
        }}
      />
      
      {/* Simple, minimalist custom cursor */}
      <div 
        ref={wrapperRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 9999,
          pointerEvents: 'none',
          overflow: 'hidden',
          '--mouse-x': '50vw',
          '--mouse-y': '50vh',
        } as React.CSSProperties}
      >
        <div className="simple-cursor" />
      </div>
    </>
  );
}
