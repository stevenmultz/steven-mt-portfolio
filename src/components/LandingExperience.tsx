"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingExperience.css';

export default function LandingExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  useGSAP(() => {
    // Force scroll to top on reload/refresh
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Number counter animation
    gsap.to({ val: 0 }, {
      val: 100,
      duration: 2.5,
      ease: 'power3.inOut',
      onUpdate: function() {
        setProgress(Math.round(this.targets()[0].val));
      },
      onComplete: () => {
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: 1.5, // Smooth and slow fadeout
          ease: 'power2.inOut',
          onComplete: () => setIsComplete(true)
        });
      }
    });

  }, { scope: containerRef });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-bg"></div>
      <div className="le-content" style={{ width: '100vw', padding: '0 15vw' }}>
        {/* Abstract Horizontal Line Progress */}
        <div style={{ position: 'relative', width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.15)', overflow: 'hidden' }}>
          <div 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              height: '100%', 
              backgroundColor: 'rgba(255,255,255,0.9)', 
              width: `${progress}%`,
              transition: 'width 0.1s linear',
              boxShadow: '0 0 10px rgba(255,255,255,0.5)'
            }} 
          />
        </div>
      </div>
    </div>
  );
}
