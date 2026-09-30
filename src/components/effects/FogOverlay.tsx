'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { APP_EVENTS } from '@/lib/events';

export default function FogOverlay() {
  const fogRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleLanding = () => {
      // Fade out the blur and texture over the same 6 seconds as the 3D fog
      if (fogRef.current) {
        gsap.to(fogRef.current, {
          opacity: 0,
          duration: 6,
          delay: 0.5,
          ease: 'power2.inOut',
        });
      }
    };
    
    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLanding);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLanding);
  }, []);

  return (
    <div 
      ref={fogRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        zIndex: 5,
        // Thick Ivory background with opacity + blur creates a milky dense volumetric feel
        backgroundColor: 'rgba(247, 245, 240, 0.4)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        // SVG Noise texture for organic film grain feel
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='0.15' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}
