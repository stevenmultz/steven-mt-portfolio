'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { DURATION, EASE } from '@/lib/animation';

import Image from 'next/image';

export default function LandingExperience() {
  const [isComplete, setIsComplete] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isCounterDone, setIsCounterDone] = useState(false);
  const isFadingOut = useRef(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const handleReady = () => setIsModelReady(true);
    window.addEventListener(APP_EVENTS.MODEL_LOADED, handleReady);

    // Fallback in case 3D model fails or doesn't fire event
    const fallbackTimer = setTimeout(() => {
      setIsModelReady(true);
    }, 2500);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener(APP_EVENTS.MODEL_LOADED, handleReady);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useGSAP(() => {
    // Flickering animation for the logo
    gsap.to('.loading-logo', {
      keyframes: [
        { opacity: 0.8, duration: 0.05 },
        { opacity: 0.2, duration: 0.05 },
        { opacity: 1, duration: 0.05 },
        { opacity: 0.4, duration: 0.05 },
        { opacity: 1, duration: 0.2 },
      ],
      repeat: -1,
      repeatDelay: 0.5,
    });

    // Minimum loading duration
    gsap.delayedCall(DURATION.LOADING, () => {
      setIsCounterDone(true);
    });
  }, []);

  // Trigger fade-out when all conditions are met
  useEffect(() => {
    if (isModelReady && isCounterDone && !isFadingOut.current && !isComplete) {
      isFadingOut.current = true;

      const tl = gsap.timeline();

      tl.call(() => {
        window.dispatchEvent(new Event(APP_EVENTS.LANDING_COMPLETE));
      })
      // Layar loading pudar
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          document.body.style.overflow = '';
          setIsComplete(true);
        },
      });
    }
  }, [isModelReady, isCounterDone, isComplete]);

  if (isComplete) return null;

  return (
    <div
      id="landing-experience"
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full bg-[var(--color-ivory)] z-[var(--z-landing)] flex items-center justify-center cursor-none"
    >
      {/* Flickering Logo Icon */}
      <div className="loading-logo relative w-[32px] h-[32px] md:w-[48px] md:h-[48px]">
        <Image 
          src="/logo.png" 
          alt="Loading" 
          fill 
          sizes="48px" 
          className="object-contain" 
          priority 
          style={{ filter: 'brightness(0)' }}
        />
      </div>
    </div>
  );
}

