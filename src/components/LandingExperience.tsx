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
        {/* 5 Logo Icons Filling Progress */}
        <div style={{ position: 'relative', display: 'flex', gap: '0.8rem', fontSize: '1.2rem', color: 'rgba(255,255,255,0.15)', justifyContent: 'center' }}>
          <span>✱</span><span>✱</span><span>✱</span><span>✱</span><span>✱</span>
          
          {/* Filled overlay */}
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', display: 'flex', gap: '0.8rem', fontSize: '1.2rem', color: 'rgba(255,255,255,1)', justifyContent: 'center',
            clipPath: `polygon(0 0, ${progress}% 0, ${progress}% 100%, 0 100%)`,
            transition: 'clip-path 0.1s linear'
          }}>
            <span>✱</span><span>✱</span><span>✱</span><span>✱</span><span>✱</span>
          </div>
        </div>
      </div>
    </div>
  );
}
