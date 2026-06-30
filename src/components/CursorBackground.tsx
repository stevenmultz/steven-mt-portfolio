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
      <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
        <filter id="liquid-distortion">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <style>{`
        @keyframes topo-scroll {
          0% { background-position: 0px 0px; }
          100% { background-position: 600px 600px; }
        }
        .topo-bg {
          animation: topo-scroll 45s linear infinite;
        }
      `}</style>
      
      {/* Full-screen fluid background (no dots, no masks) */}
      <div 
        ref={wrapperRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          pointerEvents: 'none',
          overflow: 'hidden',
          '--mouse-x': '50vw',
          '--mouse-y': '50vh',
        } as React.CSSProperties}
      >
        <div 
          className="topo-bg"
          style={{
            position: 'absolute',
            top: -50,
            left: -50,
            width: 'calc(100vw + 100px)',
            height: 'calc(100vh + 100px)',
            backgroundImage: `url('/topography.svg')`,
            opacity: 0.15,
            filter: 'url(#liquid-distortion)',
            transform: 'translate(calc(var(--mouse-x) * -0.05), calc(var(--mouse-y) * -0.05))',
            transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }}
        />
      </div>
    </>
  );
}
