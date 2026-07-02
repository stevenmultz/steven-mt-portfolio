"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function GlobalCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useGSAP(() => {
    const cursors = gsap.utils.toArray('.cursor-ghost-global');
    gsap.set(cursors, { xPercent: -50, yPercent: -50 });
    
    // Ghost trailing effect like in WorksSection
    const xTos = cursors.map((c: any, i) => gsap.quickTo(c, "x", { duration: 0.05 + i * 0.1, ease: "power3.out" }));
    const yTos = cursors.map((c: any, i) => gsap.quickTo(c, "y", { duration: 0.05 + i * 0.1, ease: "power3.out" }));

    let ticking = false;
    const moveCursor = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      
      if (!ticking) {
        requestAnimationFrame(() => {
          xTos.forEach(fn => fn(e.clientX));
          yTos.forEach(fn => fn(e.clientY));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => window.removeEventListener("mousemove", moveCursor);
  }, { scope: containerRef });

  return (
    <div ref={containerRef} style={{ pointerEvents: 'none', zIndex: 9998, position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', overflow: 'hidden' }}>
      {[...Array(6)].map((_, i) => (
        <div 
          key={i}
          className="cursor-ghost-global"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            opacity: isVisible ? 1 - (i * 0.15) : 0,
            pointerEvents: 'none',
            zIndex: 9998 - i,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          {/* Default Pointer Dot */}
          <div style={{
            width: '8px',
            height: '8px',
            backgroundColor: 'white',
            borderRadius: '50%',
            mixBlendMode: 'difference',
            transform: `scale(${1 - i * 0.1})`
          }} />
        </div>
      ))}
    </div>
  );
}
