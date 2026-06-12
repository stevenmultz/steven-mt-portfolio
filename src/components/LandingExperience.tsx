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
        const tl = gsap.timeline({
          onComplete: () => setIsComplete(true)
        });
        
        // Counter flies up and fades
        tl.to('.le-content', { y: -50, opacity: 0, duration: 0.5, ease: 'power2.in' })
          // Background slides up
          .to('.le-bg', { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, "-=0.2")
          // Cleanup
          .to(containerRef.current, { opacity: 0, duration: 0.1 });
      }
    });

  }, { scope: containerRef });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-bg"></div>
      <div className="le-content">
        <div className="le-logo-container">
          <div className="le-logo-faint le-spinning">✱</div>
          <div 
            className="le-logo-fill-container" 
            style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
          >
            <div className="le-logo-solid le-spinning">✱</div>
          </div>
        </div>
      </div>
    </div>
  );
}
