"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollProgress() {
  const circleRef = useRef<SVGCircleElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [progressText, setProgressText] = useState(0);

  useGSAP(() => {
    // 283 is the approximate circumference of a circle with r=45 (2 * pi * 45)
    const circumference = 2 * Math.PI * 20;

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "max", // This ensures it calculates exactly to the very bottom pixel
      onUpdate: (self) => {
        const offset = circumference - (self.progress * circumference);
        gsap.to(circleRef.current, { strokeDashoffset: offset, duration: 0.1, ease: 'power1.out', overwrite: 'auto' });
        setProgressText(Math.round(self.progress * 100));
        
        // Hide when at the very top to keep hero clean
        if (self.progress < 0.02) {
          gsap.to(containerRef.current, { opacity: 0, scale: 0.8, duration: 0.3 });
        } else {
          gsap.to(containerRef.current, { opacity: 1, scale: 1, duration: 0.3 });
        }
      }
    });
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: 'fixed', 
        bottom: '2rem', 
        right: '2rem', 
        width: '50px', 
        height: '50px', 
        zIndex: 1001, 
        opacity: 0,
        scale: 0.8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(10px)',
        borderRadius: '50%',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.1)',
        cursor: 'pointer'
      }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg width="50" height="50" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
        <circle 
          cx="25" cy="25" r="20" 
          fill="transparent" 
          stroke="rgba(255,255,255,0.1)" 
          strokeWidth="2" 
        />
        <circle 
          ref={circleRef}
          cx="25" cy="25" r="20" 
          fill="transparent" 
          stroke="#fff" 
          strokeWidth="2" 
          strokeDasharray={2 * Math.PI * 20}
          strokeDashoffset={2 * Math.PI * 20}
          strokeLinecap="round"
        />
      </svg>
      <span style={{ 
        position: 'absolute', 
        fontFamily: 'monospace', 
        fontSize: '0.65rem', 
        color: '#fff',
        fontWeight: 'bold' 
      }}>
        {progressText}
      </span>
    </div>
  );
}
