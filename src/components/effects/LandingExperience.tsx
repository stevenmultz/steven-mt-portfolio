'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { useProgress } from '@react-three/drei';

export default function LandingExperience() {
  const { progress, active } = useProgress();
  const [isComplete, setIsComplete] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const elementsContainerRef = useRef<HTMLDivElement>(null);

  const [isCounterDone, setIsCounterDone] = useState(false);

  // Tween target for smooth 0-100 animation
  const progressObj = useRef({ val: 0 });
  const isFadingOut = useRef(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleReady = () => setIsModelReady(true);
    window.addEventListener('3d-model-loaded', handleReady);

    // Fallback in case 3D model fails or doesn't fire event
    const fallbackTimer = setTimeout(() => {
      setIsModelReady(true);
    }, 10000);

    return () => {
      window.removeEventListener('3d-model-loaded', handleReady);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useGSAP(() => {
    // 1. Initial Entrance: smooth fade in only
    gsap.fromTo(
      elementsContainerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // 2. Forced counter 0→100 (minimum 2.5 second aesthetic loading)
    gsap.to(progressObj.current, {
      val: 100,
      duration: 2.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (textRef.current && !isFadingOut.current) {
          textRef.current.innerText = String(Math.round(progressObj.current.val)).padStart(3, '0');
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
    const isProgressComplete = progress === 100 || (!active && progress === 0 && isModelReady);

    if (isProgressComplete && isModelReady && isCounterDone && !isFadingOut.current && !isComplete) {
      isFadingOut.current = true;

      const tl = gsap.timeline();

      tl.to(elementsContainerRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power3.inOut',
      })
        .to(containerRef.current, {
          opacity: 0,
          duration: 1.0,
          ease: 'power2.inOut',
          onComplete: () => {
            setIsComplete(true);
            window.dispatchEvent(new Event('landing-animation-complete'));
          },
        }, '-=0.4');
    }
  }, [progress, active, isModelReady, isCounterDone, isComplete]);

  if (isComplete) return null;

  return (
    <div
      id="landing-experience"
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full bg-[#050505] z-[9999] flex items-center justify-center cursor-none"
    >
      {/* Progress Bar */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[2px] bg-white/10 overflow-hidden">
        <div
          ref={barRef}
          className="h-full bg-white w-full origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div
        ref={elementsContainerRef}
        className="absolute bottom-8 left-0 px-[var(--layout-padding-x)] w-full"
        style={{ opacity: 0 }}
      >
        <div
          ref={textRef}
          className="font-digital text-white text-body-main tabular-nums lining-nums"
        >
          000
        </div>
      </div>
    </div>
  );
}
