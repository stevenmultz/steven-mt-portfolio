'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { DURATION, EASE } from '@/lib/animation';

export default function LandingExperience() {
  const [isComplete, setIsComplete] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const barWrapperRef = useRef<HTMLDivElement>(null);
  const elementsContainerRef = useRef<HTMLDivElement>(null);

  const [isCounterDone, setIsCounterDone] = useState(false);

  // Tween target for smooth 0-100 animation
  const progressObj = useRef({ val: 0 });
  const isFadingOut = useRef(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
    
    const handleReady = () => setIsModelReady(true);
    window.addEventListener(APP_EVENTS.MODEL_LOADED, handleReady);

    // Fallback in case 3D model fails or doesn't fire event
    const fallbackTimer = setTimeout(() => {
      setIsModelReady(true);
    }, 4000);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener(APP_EVENTS.MODEL_LOADED, handleReady);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useGSAP(() => {
    // 1. Initial Entrance: smooth fade in only
    gsap.fromTo(
      elementsContainerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: DURATION.MEDIUM, ease: EASE.OUT }
    );

    // 2. Forced counter 0→100 (minimum 2.5 second aesthetic loading)
    gsap.to(progressObj.current, {
      val: 100,
      duration: DURATION.LOADING,
      ease: EASE.IN_OUT,
      onUpdate: () => {
        if (textRef.current && !isFadingOut.current) {
          textRef.current.style.clipPath = `inset(0% ${100 - progressObj.current.val}% 0% 0%)`;
        }
        if (barRef.current && !isFadingOut.current) {
          barRef.current.style.transform = `scaleX(${progressObj.current.val / 100})`;
        }
      },
      onComplete: () => {
        setIsCounterDone(true);
      },
    });
  }, []); // Must only run once — empty array is intentional

  // Trigger fade-out when all conditions are met
  useEffect(() => {
    if (isModelReady && isCounterDone && !isFadingOut.current && !isComplete) {
      isFadingOut.current = true;

      const tl = gsap.timeline();

      // 1. Sembunyikan angka terlebih dahulu
      tl.to(elementsContainerRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
      })
      // 2. Garis hitam melebar ke atas & bawah memenuhi layar
      .to(barWrapperRef.current, {
        height: '100vh',
        duration: 1.0,
        ease: 'expo.inOut',
      }, '-=0.1')
      // 3. TEPAT SAAT GARIS FULLPAGE, tembakkan sinyal agar MULA mulai membalik!
      .call(() => {
        window.dispatchEvent(new Event(APP_EVENTS.LANDING_COMPLETE));
      })
      // 4. Layar loading pudar, menyingkap teks MULA yang sedang dalam proses membalik
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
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
      {/* Progress Bar Container - We animate its height to fill the screen */}
      <div ref={barWrapperRef} className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[2px] bg-[var(--color-off-black)]/20 overflow-hidden z-10">
        <div
          ref={barRef}
          className="h-full bg-[var(--color-off-black)] w-full origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Percentage Text -> Now MULA Fill Text */}
      <div
        ref={elementsContainerRef}
        className="absolute bottom-10 left-0 w-full z-20 flex justify-center items-center"
        style={{ opacity: 0 }}
      >
        <div className="relative w-[32px] h-[32px] md:w-[48px] md:h-[48px]">
          {/* Base Logo (Unfilled) */}
          <div 
            className="absolute inset-0 bg-[var(--color-off-black)] opacity-20"
            style={{
              WebkitMaskImage: 'url(/logo.png)',
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskImage: 'url(/logo.png)',
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
            }}
          />
          {/* Filled Logo - Solid black, clipped */}
          <div 
            ref={textRef}
            className="absolute inset-0 bg-[var(--color-off-black)]"
            style={{ 
              clipPath: 'inset(0% 100% 0% 0%)',
              WebkitMaskImage: 'url(/logo.png)',
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskImage: 'url(/logo.png)',
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
            }}
          />
        </div>
      </div>
    </div>
  );
}

