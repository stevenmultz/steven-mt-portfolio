'use client';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { APP_EVENTS } from '@/lib/events';

export default function InteractiveFog() {
  const fogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!fogRef.current) return;
      const { clientX, clientY } = e;
      // Smoothly animate the mask position using GSAP CSS variables (faster response)
      gsap.to(fogRef.current, {
        '--mouse-x': `${clientX}px`,
        '--mouse-y': `${clientY}px`,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    const initPos = () => {
      if (fogRef.current) {
        gsap.set(fogRef.current, {
          '--mouse-x': `${window.innerWidth / 2}px`,
          '--mouse-y': `${window.innerHeight / 2}px`,
        });
      }
    };
    initPos();

    window.addEventListener('mousemove', handleMouseMove);

    // Cinematic initial fade-out of the fog
    const handleLandingComplete = () => {
      if (fogRef.current) {
        gsap.to(fogRef.current, {
          opacity: 0, // Fade out completely so it doesn't cover the horse
          duration: 12,
          delay: 0.5, // Start fading after the horse starts running
          ease: 'power2.inOut',
        });
      }
    };
    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    };
  }, []);

  return (
    <div
      ref={fogRef}
      className="pointer-events-none absolute inset-0 w-full h-full z-[5]"
      style={{
        backgroundColor: 'var(--color-ivory)',
        // Softer mask gradient for a more natural fog dispersion
        maskImage: 'radial-gradient(circle 800px at var(--mouse-x, 50vw) var(--mouse-y, 50vh), transparent 0%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.8) 70%, black 100%)',
        WebkitMaskImage: 'radial-gradient(circle 800px at var(--mouse-x, 50vw) var(--mouse-y, 50vh), transparent 0%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.8) 70%, black 100%)',
        opacity: 1,
      }}
    />
  );
}
